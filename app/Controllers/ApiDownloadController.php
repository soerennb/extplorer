<?php

namespace App\Controllers;

use App\Services\AccountFilePolicy;
use App\Services\DownloadHeaders;
use App\Services\LogService;
use App\Services\ResourcePolicy;
use App\Services\StreamDownloadResponse;
use App\Services\TargetConflictService;
use App\Services\VFS\FileCapabilities;
use App\Services\VFS\LocalAdapter;
use App\Services\VFS\PrivateStaging;
use App\Services\VFS\VirtualAdapter;
use Exception;

final class ApiDownloadController extends ApiBaseController
{
    /** Prepared selections a session keeps; older ones are forgotten. */
    private const KEPT_SELECTIONS = 5;

    /** Remember several entries so that a plain download request can fetch them as one ZIP. */
    public function prepareSelection()
    {
        if (!can('read')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, [], ['paths'])) !== null) return $invalid;
        $paths = array_values(array_unique($json->paths ?? []));
        if ($paths === []) return $this->fail('No files selected');
        if (count($paths) > (new ResourcePolicy())->maxDirectoryEntries()) return $this->fail('Too many files selected.', 413);

        try {
            foreach ($paths as $path) {
                if (!is_array($this->fs->getMetadata($path))) return $this->failNotFound('File not found');
            }
            $id = bin2hex(random_bytes(16));
            $selections = [$id => $paths] + (session('download_selections') ?? []);
            session()->set('download_selections', array_slice($selections, 0, self::KEPT_SELECTIONS, true));
            return $this->respond(['id' => $id]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** @param list<string> $paths */
    private function zipDownload(array $paths, string $name)
    {
        $zipName = $name . '.zip';
        $tempZip = config('Storage')->cache . '/dl_' . bin2hex(random_bytes(16)) . '.zip';
        (new \App\Services\VfsArchiveService())->createZip($this->fs, $paths, $tempZip);
        register_shutdown_function(static function () use ($tempZip): void {
            @unlink($tempZip);
        });
        return $this->response
            ->download($tempZip, null)
            ->setFileName(DownloadHeaders::filename($zipName))
            ->setHeader('Content-Type', 'application/zip')
            ->setHeader('Content-Disposition', DownloadHeaders::contentDisposition('attachment', $zipName))
            ->setHeader('X-Content-Type-Options', 'nosniff');
    }

    public function download()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        $inline = $this->request->getGet('inline');
        $selection = $this->request->getGet('selection');
        if (is_string($selection) && $selection !== '') {
            $paths = session('download_selections')[$selection] ?? null;
            if (!is_array($paths)) return $this->failNotFound('File not found');
            $folder = basename(dirname('/' . trim(str_replace('\\', '/', $paths[0]), '/')));
            try {
                return $this->zipDownload($paths, $folder ?: 'files');
            } catch (\Throwable $e) {
                return $this->failWith($e);
            }
        }

        if (!$path) return $this->fail('Path required');

        try {
            $policy = new ResourcePolicy();
            $fullPath = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path);

            $metadata = $this->fs->getMetadata($path);
            $isDirectory = ($metadata['type'] ?? null) === 'dir' || ($fullPath !== null && is_dir($fullPath));
            if ($isDirectory) {
                // Folder Download -> Zip
                $folderName = basename(trim(str_replace('\\', '/', $path), '/')) ?: 'files';
                return $this->zipDownload([$path], $folderName);
            }

            if (!is_array($metadata)) {
                return $this->failNotFound('File not found');
            }
            if ((int)($metadata['size'] ?? 0) > $policy->maxDownloadBytes()) {
                return $this->fail('File exceeds the configured download size limit.', 413);
            }

            $filename = (string)($metadata['name'] ?? basename(trim(str_replace('\\', '/', $path), '/')));
            if ($fullPath !== null) {
                $stream = $this->fs->openReadStream($path);
                $mime = mime_content_type($stream) ?: 'application/octet-stream';
                $download = new StreamDownloadResponse(DownloadHeaders::filename($filename), $stream);
            } else {
                $mime = (string)($metadata['mime'] ?? 'application/octet-stream');
                $download = $this->response
                    ->download($this->stageStream($path, (int)($metadata['size'] ?? 0)), null)
                    ->setFileName(DownloadHeaders::filename($filename));
            }

            $disposition = $inline && DownloadHeaders::isSafeInline($filename, $mime) ? 'inline' : 'attachment';
            return $download
                ->setHeader('Content-Type', $mime)
                ->setHeader('X-Content-Type-Options', 'nosniff')
                ->setHeader('Content-Disposition', DownloadHeaders::contentDisposition($disposition, $filename));
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function thumb()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        if (!$path) return $this->fail('Path required');

        try {
            $fullPath = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path);
            if ($fullPath === null) return $this->fail('Thumbnails are unavailable for this storage.', 422, 'unsupported_operation');
            if (!is_file($fullPath)) return $this->failNotFound();

            $sourceSize = filesize($fullPath);
            $policy = new ResourcePolicy();
            if ($sourceSize === false || $sourceSize > $policy->maxImageBytes()) {
                return $this->fail('Image is too large to generate a thumbnail.', 413);
            }
            // The image library opens files by name, so it gets a private copy.
            $staging = new PrivateStaging($policy);
            $image = $staging->add($this->fs, $path, null, $policy->maxImageBytes());
            $dimensions = @getimagesize($image);
            if (!is_array($dimensions)) return $this->fail('Not an image', 422);
            if (($dimensions[0] * $dimensions[1]) > $policy->maxImagePixels()) {
                return $this->fail('Image dimensions exceed the configured safety limit.', 413);
            }

            // Cache file path (hash of full path + mtime to invalidate on change)
            $mtime = filemtime($image);
            if ($mtime === false) {
                return $this->fail('Unable to inspect image.', 500);
            }
            $cacheName = md5($fullPath . $mtime) . '.jpg';
            $cacheDir = config('Storage')->cache . '/thumbs';
            if (!is_dir($cacheDir) && !mkdir($cacheDir, 0750, true) && !is_dir($cacheDir)) {
                return $this->fail('Unable to create thumbnail cache.', 500);
            }
            $cachePath = $cacheDir . DIRECTORY_SEPARATOR . $cacheName;

            // Generate if not exists
            if (!file_exists($cachePath)) {
                $editor = \Config\Services::image();
                try {
                    if (!$editor->withFile($image)
                        ->fit(100, 100, 'center')
                        ->save($cachePath, 80)) {
                        return $this->fail('Unable to generate thumbnail.', 500);
                    }
                } catch (\CodeIgniter\Images\Exceptions\ImageException $e) {
                    // If not an image or processing fails, return a default placeholder or 404
                    // For simplicity, let's just fail, frontend will handle broken img
                    return $this->fail('Not an image');
                }
            }

            // Serve
            $this->response->setHeader('Content-Type', 'image/jpeg');
            $thumbnail = file_get_contents($cachePath);
            if ($thumbnail === false) {
                return $this->fail('Unable to read thumbnail.', 500);
            }
            $this->response->setBody($thumbnail);
            return $this->response;

        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function search()
    {
        if (!can('read')) return $this->failForbidden();
        $query = $this->request->getGet('q');
        if (!$query) return $this->fail('Query required');
        if (!is_string($query) || mb_strlen($query) > 128) return $this->fail('Query is too long.');
        $path = $this->request->getGet('path') ?? '';
        if (!is_string($path)) return $this->fail('Invalid value for: path', 422);

        try {
            $results = $this->fs->search($query, $path);
            return $this->respond([
                'items' => $results,
                'total' => count($results),
                'skipped' => $this->fs instanceof VirtualAdapter || $this->fs instanceof LocalAdapter ? $this->fs->unsearched() : []
            ]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function dirsize()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        if (!$path) return $this->fail('Path required');

        try {
            $size = $this->fs->getDirectorySize($path);
            return $this->respond(['size' => $size]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function archive()
    {
        if (!can('archive')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['name', 'cwd', 'conflict'], ['paths'])) !== null) return $invalid;
        $paths = $json->paths ?? [];
        $name = $json->name ?? 'archive.zip';
        $cwd = $json->cwd ?? '';

        if (empty($paths)) return $this->fail('No files selected');
        if (!is_array($paths) || count($paths) > (new \App\Services\ResourcePolicy())->maxDirectoryEntries()) {
            return $this->fail('Too many files selected.', 413);
        }

        try {
            // Prepend CWD to paths if necessary, assuming paths are relative to CWD
            // Actually, let's assume the frontend sends full relative paths from root,
            // OR relative to CWD. Let's enforce relative to root for clarity in API,
            // but store.js currently handles CWD.
            // Let's assume `paths` are full relative paths (e.g. "folder/file.txt")

            $destination = ($cwd ? $cwd . '/' : '') . $name;
            AccountFilePolicy::forCurrentSession()->assertFile($destination);
            $result = $this->targetConflicts()->run($destination, $this->conflictMode($json),
                fn(string $target): bool => $this->fs->archive($paths, $target));
            LogService::log('Archive', $result['path'], 'Sources: ' . count($paths));
            return $this->respond(['status' => 'success'] + $result);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** What an archive contains, to look at before extracting it */
    public function archiveContents()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        if (!is_string($path) || $path === '') return $this->fail('Path required');

        try {
            $file = FileCapabilities::localPath($this->fs, $path);
            if ($file === null) throw new \App\Services\PublicException('Archives are only available on local storage.', 'unsupported_operation');
            if (!is_file($file)) return $this->failNotFound('File not found');
            return $this->respond((new \App\Services\ArchiveContents())->read($file, $path));
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function extract()
    {
        if (!can('extract')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path', 'cwd', 'conflict'])) !== null) return $invalid;
        $path = $json->path ?? null;
        $cwd = $json->cwd ?? '';

        if (!$path) return $this->fail('Path required');

        try {
            $mode = $this->conflictMode($json);
            $replaced = [];
            $setAside = function (string $file) use (&$replaced): void {
                $owner = \App\Services\FileOwner::forChange($this->fs, (string)session('username'), $file);
                $replaced[] = [$owner, $owner->trash()->moveToTrash((string)FileCapabilities::localPath($this->fs, $file), $owner->path)];
            };
            $extract = fn(string $target): bool => $this->fs->extract((string)$path, $target,
                AccountFilePolicy::forCurrentSession(), $mode === TargetConflictService::REPLACE, $setAside);
            if ($mode === TargetConflictService::KEEP_BOTH) {
                $folder = preg_replace('/(?<=.)(\.tar\.gz|\.[^.]+)\z/i', '', basename(str_replace('\\', '/', (string)$path)));
                $target = $this->targetConflicts()->run(($cwd ? $cwd . '/' : '') . $folder, $mode, $extract)['path'];
            } else {
                $target = $cwd ?: '/';
                try {
                    if (!$extract($target)) throw new Exception('Unable to extract archive.');
                } catch (\Throwable $exception) {
                    foreach (array_reverse($replaced) as [$owner, $id]) $owner->trash()->restore($id, $owner->fileSystem());
                    throw $exception;
                }
            }
            LogService::log('Extract', $path, 'To: ' . $target);
            return $this->respond(['status' => 'success', 'path' => $target]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

        public function chmod()

        {

            if (!can('chmod')) return $this->failForbidden();

            $json = $this->request->getJSON();
            if (($invalid = $this->invalidJsonInput($json, ['path', 'mode'], ['paths'])) !== null) return $invalid;

            $paths = $json->paths ?? [$json->path ?? null];

            $mode = $json->mode ?? null;

            $recursive = (bool)($json->recursive ?? false);



            if (empty(array_filter($paths)) || !$mode) return $this->fail('Paths and Mode required');



            try {

                $modeString = trim((string)$mode);
                if (!preg_match('/\A[0-7]{3,4}\z/', $modeString)) {
                    return $this->fail('Mode must be an octal value between 000 and 0777.');
                }
                $octalMode = intval($modeString, 8);
                if ($octalMode > 0777) {
                    return $this->fail('Mode must be an octal value between 000 and 0777.');
                }

                foreach ($paths as $path) {

                    if ($path && !$this->fs->chmod($path, $octalMode, $recursive)) {
                        throw new Exception('Unable to change permissions.');
                    }

                }

                LogService::log('Chmod' . ($recursive ? ' (Recursive)' : ''), implode(', ', $paths), 'Mode: ' . $mode);

                return $this->respond(['status' => 'success']);

            } catch (\Throwable $e) {

                return $this->failWith($e);

            }

        }

    private function stageStream(string $path, int $declaredSize = 0): string
    {
        $policy = new ResourcePolicy();
        if ($declaredSize > $policy->maxDownloadBytes()) {
            throw new Exception('Download exceeds the configured size limit.');
        }

        $directory = config('Storage')->runtime;
        if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
            throw new Exception('Unable to create download staging directory.');
        }
        $temporary = tempnam($directory, '.extplorer-download-');
        if ($temporary === false) {
            throw new Exception('Unable to create download staging file.');
        }

        $source = null;
        $target = null;
        try {
            $source = $this->fs->openReadStream($path);
            $target = fopen($temporary, 'wb');
            if ($target === false) {
                throw new Exception('Unable to open download staging file.');
            }
            $copied = $policy->copyStream($source, $target);
            if ($declaredSize > 0 && $copied !== $declaredSize) {
                throw new Exception('File changed while it was being downloaded.');
            }
        } catch (\Throwable $exception) {
            @unlink($temporary);
            throw $exception;
        } finally {
            if (is_resource($source)) fclose($source);
            if (is_resource($target)) fclose($target);
        }

        register_shutdown_function(static function () use ($temporary): void {
            @unlink($temporary);
        });
        return $temporary;
    }
}
