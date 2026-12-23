<?php

namespace App\Controllers;

use App\Services\AccountFilePolicy;
use App\Services\FileOwner;
use App\Services\LogService;
use App\Services\ResourcePolicy;
use App\Services\FileNamePolicy;
use App\Services\TargetConflictService;
use Exception;

final class ApiFileController extends ApiBaseController
{
    /** Whether a local folder contains folders. Null when that is unknown or would take too long to find out. */
    private function hasFolders(string $path, bool $showHidden): ?bool
    {
        $local = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path);
        $handle = $local === null ? false : @opendir($local);
        if ($handle === false) return null;
        try {
            for ($seen = 0; ($name = readdir($handle)) !== false; $seen++) {
                if ($seen > 500) return null;
                if ($name === '.' || $name === '..' || (!$showHidden && str_starts_with($name, '.'))) continue;
                if (is_dir($local . '/' . $name) && !is_link($local . '/' . $name)) return true;
            }
            return false;
        } finally {
            closedir($handle);
        }
    }

    public function ls()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path') ?? '';
        $showHidden = $this->request->getGet('showHidden') === 'true';
        $limit = (int) ($this->request->getGet('limit') ?? 0);
        $offset = (int) ($this->request->getGet('offset') ?? 0);
        $sortBy = $this->request->getGet('sortBy') ?? 'name';
        $sortDesc = $this->request->getGet('sortDesc') === 'true';
        $locate = $this->request->getGet('locate');
        $foldersOnly = $this->request->getGet('type') === 'dir';
        $allowedSorts = ['name', 'type', 'size', 'mtime'];
        if (!in_array($sortBy, $allowedSorts, true)) {
            $sortBy = 'name';
        }

        try {
            $data = $this->fs->listDirectory($path, $showHidden);
            if ($foldersOnly) $data = array_values(array_filter($data, static fn(array $entry): bool => ($entry['type'] ?? '') === 'dir'));
            $capabilities = \App\Services\VFS\FileCapabilities::forPath($this->fs, $path);
            foreach ($data as &$entry) $entry['capabilities'] = \App\Services\VFS\FileCapabilities::forPath($this->fs, (string)$entry['path']);
            unset($entry);
            if ($foldersOnly) {
                foreach ($data as &$entry) {
                    $inside = $this->hasFolders((string)$entry['path'], $showHidden);
                    if ($inside !== null) $entry['has_folders'] = $inside;
                }
                unset($entry);
            }
            $maxEntries = (new ResourcePolicy())->maxDirectoryEntries();
            if (count($data) > $maxEntries) {
                return $this->fail('Directory exceeds the configured entry limit.', 413);
            }
            usort($data, function ($a, $b) use ($sortBy, $sortDesc) {
                if (($a['type'] ?? '') !== ($b['type'] ?? '')) {
                    return ($a['type'] ?? '') === 'dir' ? -1 : 1;
                }
                $valA = $a[$sortBy] ?? 0;
                $valB = $b[$sortBy] ?? 0;
                if ($sortBy === 'name') {
                    $cmp = strnatcasecmp((string) ($a['display_name'] ?? $valA), (string) ($b['display_name'] ?? $valB));
                } elseif ($sortBy === 'type') {
                    // Folders and files are already apart; files are grouped by their extension.
                    $extension = static fn(array $entry): string => ($entry['type'] ?? '') === 'dir' ? '' : pathinfo((string)($entry['name'] ?? ''), PATHINFO_EXTENSION);
                    $cmp = strcasecmp($extension($a), $extension($b)) ?: strnatcasecmp((string)($a['name'] ?? ''), (string)($b['name'] ?? ''));
                } else {
                    $cmp = ($valA <=> $valB);
                }
                return $sortDesc ? -$cmp : $cmp;
            });
            $total = count($data);

            // The page that holds a named entry, such as a search result to show in its folder.
            if ($limit > 0 && is_string($locate) && ($index = array_search($locate, array_column($data, 'name'), true)) !== false) {
                $offset = intdiv($index, $limit) * $limit;
            }
            if ($limit > 0) {
                $data = array_slice($data, $offset, $limit);
            }

            // Inject Share Status
            try {
                $username = \App\Services\SessionAccount::localUsername();
                $shareService = new \App\Services\ShareService();
                $shares = $username === null ? [] : $shareService->listUserShares($username);
                $shareMap = [];
                foreach ($shares as $s) {
                    if (!\App\Services\ShareService::isExpired($s)) $shareMap[$s['path']] = true;
                }
                foreach ($username === null ? [] : (new \App\Services\FolderShareService())->ownedBy($username) as $s) $shareMap[$s['path']] = true;

                foreach ($data as &$item) {
                    if (isset($shareMap[$item['path']])) $item['is_shared'] = true;
                }
                unset($item);
                $others = $username === null ? [] : $shareService->pathsSharedByOthers($username);
                if ($others !== []) foreach ($data as &$item) {
                    $physical = \App\Services\VFS\FileCapabilities::localPath($this->fs, (string)$item['path']);
                    if ($physical !== null && isset($others[$physical])) $item['is_shared_by_others'] = true;
                }
                unset($item);
            } catch (\Exception $e) {
                // Ignore share service errors to not break ls
            }

            return $this->respond([
                'items' => $data,
                'total' => $total,
                'offset' => $offset,
                'capabilities' => $capabilities,
            ]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function content()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        if (!$path) return $this->fail('Path required');
        try {
            $metadata = $this->fs->getMetadata($path);
            if (is_array($metadata) && ($metadata['type'] ?? '') === 'file'
                && (int)($metadata['size'] ?? 0) > (new ResourcePolicy())->maxContentBytes()) {
                return $this->fail('File exceeds the configured content limit.', 413);
            }
            $stream = $this->fs->openReadStream($path);
            try {
                $content = (new ResourcePolicy())->readStream($stream);
            } finally {
                if (is_resource($stream)) {
                    fclose($stream);
                }
            }
            // Only for clients that send the encoding back when they save
            if ($this->request->getGet('encoding') === 'auto') {
                return $this->respond(\App\Services\TextEncoding::decode($content) + ['revision' => self::revision($content)]);
            }
            return $this->respondText($content);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** Identifies the content that the editor loaded. */
    private static function revision(string $content): string
    {
        return hash('sha256', $content);
    }

    /** The current revision, or an empty string when there is no file. Larger files than the editor loads have none. */
    private function currentRevision(string $path): ?string
    {
        $metadata = $this->fs->getMetadata($path);
        if ($metadata === null) return '';
        if (($metadata['type'] ?? '') !== 'file' || (int)($metadata['size'] ?? 0) > (new ResourcePolicy())->maxContentBytes()) return null;
        $stream = $this->fs->openReadStream($path);
        try {
            return self::revision((new ResourcePolicy())->readStream($stream));
        } finally {
            if (is_resource($stream)) fclose($stream);
        }
    }

    /** Binary data cannot round-trip through JSON or the text editor. */
    private function respondText(string $content)
    {
        if (!\App\Services\TextEncoding::isPlainText($content)) {
            return $this->fail(lang('Files.not_a_text_file'), 415, 'not_a_text_file');
        }
        return $this->respond(['content' => $content, 'revision' => self::revision($content)]);
    }

    public function save()
    {
        if (!can('write')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path', 'content', 'revision', 'encoding'])) !== null) return $invalid;
        $path = $json->path ?? null;
        $content = $json->content ?? null;
        $encoding = $json->encoding ?? 'UTF-8';

        if (!$path) return $this->fail('Path required');

        try {
            if (!in_array($encoding, \App\Services\TextEncoding::EDITABLE, true)) return $this->fail('Invalid value for: encoding', 422);
            $content = \App\Services\TextEncoding::encode((string)($content ?? ''), $encoding);
            if ($content === null) return $this->fail('The encoding of the file lacks a character of the text.', 422, 'encoding_lacks_character');
            $this->assertWritableTargetName((string)$path);
            AccountFilePolicy::forCurrentSession()->assertFile((string)$path);
            if (strlen($content) > (new ResourcePolicy())->maxContentBytes()) {
                return $this->fail('File exceeds the configured content limit.', 413);
            }
            // The editor sends what it loaded, so that it does not silently replace the work of someone else.
            if (isset($json->revision) && $this->currentRevision((string)$path) !== (string)$json->revision) {
                return $this->fail('The file was changed after it was opened.', 409, 'content_changed');
            }
            // Versioning: Backup existing file before saving
            $owner = FileOwner::forChange($this->fs, (string)session('username'), (string)$path);
            $fullPath = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path);
            if ($fullPath !== null) {
                $owner->versions()->createVersion($fullPath, $owner->path);
            }

            if (!$this->fs->writeFile($path, $content)) {
                throw new Exception('Unable to save file.');
            }
            LogService::log('Save File', $path);
            return $this->respond(['status' => 'success', 'revision' => self::revision($content)]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function versionList()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        if (!$path) return $this->fail('Path required');

        try {
            if (\App\Services\VFS\FileCapabilities::localPath($this->fs, $path) === null) return $this->fail('Version history is unavailable for this storage.', 422, 'unsupported_operation');
            $owner = FileOwner::of($this->fs, (string)session('username'), $path);
            return $this->respond(['versions' => $owner->versions()->listVersions($owner->path)]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function versionContent()
    {
        if (!can('read')) return $this->failForbidden();
        $path = $this->request->getGet('path');
        $versionId = $this->request->getGet('version_id');
        if (!is_string($path) || $path === '' || !is_string($versionId) || $versionId === '') return $this->fail('Path and Version ID required');

        try {
            if (\App\Services\VFS\FileCapabilities::localPath($this->fs, $path) === null) return $this->fail('Version history is unavailable for this storage.', 422, 'unsupported_operation');
            $owner = FileOwner::of($this->fs, (string)session('username'), $path);
            return $this->respondText($owner->versions()->readVersion($owner->path, $versionId));
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function versionRestore()
    {
        if (!can('write')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path', 'version_id'])) !== null) return $invalid;
        $path = $json->path ?? null;
        $versionId = $json->version_id ?? null;

        if (!$path || !$versionId) return $this->fail('Path and Version ID required');

        try {
            AccountFilePolicy::forCurrentSession()->assertFile((string)$path);
            if (\App\Services\VFS\FileCapabilities::localPath($this->fs, $path) === null) return $this->fail('Version history is unavailable for this storage.', 422, 'unsupported_operation');
            $owner = FileOwner::forChange($this->fs, (string)session('username'), (string)$path);
            $owner->versions()->restoreVersion($owner->path, $versionId, $owner->fileSystem());
            LogService::log('Restore Version', $path, 'Version: ' . $versionId);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function rm()
    {
        if (!can('delete')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path'])) !== null) return $invalid;
        $path = $json->path ?? null;

        if (!$path) return $this->fail('Path required');

        try {
            $path = (string)$path;
            $normalizedPath = trim(str_replace('\\', '/', $path), '/');
            if ($normalizedPath === '') {
                throw new Exception('Cannot delete a mount point directly.');
            }
            $metadata = $this->fs->getMetadata($path);
            if (is_array($metadata) && !empty($metadata['is_mount'])) {
                throw new Exception('Cannot delete a mount point directly.');
            }

            // Resolve full path to verify existence and for the move operation
            $fullPath = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path);
            if ($fullPath === null) return $this->fail('Recycle bin is unavailable for this storage.', 422, 'unsupported_operation');

            $owner = FileOwner::forChange($this->fs, (string)session('username'), $path);
            $trashId = $owner->trash()->moveToTrash($fullPath, $owner->path);

            LogService::log('Move to Trash', $path);
            // Only the owner can bring something back from the own recycle bin.
            return $this->respond(['status' => 'success'] + ($owner->isActor() ? ['trash_id' => $trashId] : ['trash_owner' => $owner->username]));
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function trashList()
    {
        if (!can('read')) return $this->failForbidden();
        try {
            $username = session('username');
            $trashService = new \App\Services\TrashService($username);
            return $this->respond(['items' => $trashService->listItems()]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function trashRestore()
    {
        if (!can('delete')) return $this->failForbidden(); // Restore implies write/delete permission
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['id'])) !== null) return $invalid;
        $id = $json->id ?? null;

        if (!$id) return $this->fail('ID required');

        try {
            $username = session('username');
            $trashService = new \App\Services\TrashService($username);
            $restoredPath = $trashService->restore($id, $this->fs);
            LogService::log('Restore from Trash', $restoredPath);
            return $this->respond(['status' => 'success', 'path' => $restoredPath]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function trashDelete()
    {
        if (!can('delete')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['id'])) !== null) return $invalid;
        $id = $json->id ?? null;

        if (!$id) return $this->fail('ID required');

        try {
            $username = session('username');
            $trashService = new \App\Services\TrashService($username);
            LogService::log('Permanent Delete', $trashService->deletePermanently($id) ?? $id);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function trashEmpty()
    {
        if (!can('delete')) return $this->failForbidden();
        try {
            $username = session('username');
            $trashService = new \App\Services\TrashService($username);
            $trashService->emptyTrash();
            LogService::log('Empty Trash', 'All items');
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function mkdir()
    {
        if (!can('write')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path'])) !== null) return $invalid;
        $path = $json->path ?? null;

        if (!$path) return $this->fail('Path required');

        try {
            if ($this->fs->getMetadata((string)$path) !== null) throw TargetConflictService::exists((string)$path);
            if (!$this->fs->createDirectory($path)) {
                throw new Exception('Unable to create directory.');
            }
            LogService::log('Create Directory', $path);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function mv()
    {
        if (!can('write') || !can('rename')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['from', 'to', 'conflict'])) !== null) return $invalid;
        $from = $json->from ?? null;
        $to = $json->to ?? null;

        if (!$from || !$to) return $this->fail('From and To required');

        try {
            $this->assertWritableTargetName((string)$to);
            $this->assertAccountFileTarget((string)$from, (string)$to, false);
            $follower = $this->moveFollower((string)$from);
            $result = $this->targetConflicts()->run((string)$to, $this->conflictMode($json),
                fn(string $target): bool => $this->fs->move((string)$from, $target), (string)$from, true);
            $to = $result['path'];
            LogService::log('Move', $from, 'To: ' . $to);
            $this->moveFolderLabels((string)$from, $to);
            $this->followMove($follower, $to);
            return $this->respond(['status' => 'success'] + $result);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function cp()
    {
        if (!can('write')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['from', 'to', 'conflict'])) !== null) return $invalid;
        $from = $json->from ?? null;
        $to = $json->to ?? null;

        if (!$from || !$to) return $this->fail('From and To required');

        try {
            $this->assertWritableTargetName((string)$to);
            $this->assertAccountFileTarget((string)$from, (string)$to, true);
            $result = $this->targetConflicts()->run((string)$to, $this->conflictMode($json),
                fn(string $target): bool => $this->fs->copy((string)$from, $target), (string)$from);
            LogService::log('Copy', $from, 'To: ' . $result['path']);
            return $this->respond(['status' => 'success'] + $result);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /**
     * A file must not be renamed or copied into a type the account may not
     * create. Folder copies and moves into another storage bring every file
     * of the tree, so each of them must be allowed as well.
     */
    private function assertAccountFileTarget(string $from, string $to, bool $copy): void
    {
        $policy = AccountFilePolicy::forCurrentSession();
        $source = $this->fs->getMetadata($from);
        if (($source['type'] ?? 'file') !== 'dir') {
            $policy->assertFile($to);
            return;
        }
        if (!$policy->isRestrictive() || (!$copy && $this->storageAlias($from) === $this->storageAlias($to))) {
            return;
        }

        $resources = new ResourcePolicy();
        $budget = $resources->startOperation();
        $pending = [$from];
        $visited = 0;
        while ($pending !== []) {
            foreach ($this->fs->listDirectory((string)array_pop($pending), true) as $item) {
                $budget->tick();
                if (++$visited > $resources->maxDirectoryEntries()) {
                    throw new Exception('Folder exceeds the configured entry limit.');
                }
                if (($item['type'] ?? '') === 'dir') {
                    $pending[] = (string)$item['path'];
                } else {
                    $policy->assertFile((string)$item['name']);
                }
            }
        }
    }

    /** The move already succeeded, so a label problem must not report it as failed. */
    private function moveFolderLabels(string $from, string $to): void
    {
        $username = \App\Services\SessionAccount::localUsername();
        if ($username === null) return;
        try {
            (new \App\Services\FolderLabelService())->move($username, $from, $to);
            (new \App\Services\BookmarkService())->move($username, $from, $to);
        } catch (\Throwable $exception) {
            log_message('error', 'Folder labels could not follow a move: {message}', ['message' => $exception->getMessage()]);
        }
    }

    private function moveFollower(string $from): ?\App\Services\MoveFollower
    {
        $username = \App\Services\SessionAccount::localUsername();
        return $username === null ? null : new \App\Services\MoveFollower($username, $this->fs, $from);
    }

    /** The move already succeeded, so links and versions that cannot follow must not report it as failed. */
    private function followMove(?\App\Services\MoveFollower $follower, string $to): void
    {
        try {
            $follower?->follow($to);
        } catch (\Throwable $exception) {
            log_message('error', 'Links or versions could not follow a move: {message}', ['message' => $exception->getMessage()]);
        }
    }

    private function storageAlias(string $path): string
    {
        return explode('/', trim(str_replace('\\', '/', $path), '/'), 2)[0];
    }

    private function assertWritableTargetName(string $path): void
    {
        $path = trim(str_replace('\\', '/', $path), '/');
        if ($path === '') {
            throw new Exception('A target filename is required.');
        }

        (new FileNamePolicy())->assertSafePath($path);
    }

    public function chown()
    {
        if (!can('admin_users')) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path', 'user', 'group'], ['paths'])) !== null) return $invalid;
        $paths = $json->paths ?? [$json->path ?? null];
        $user = $json->user ?? null;
        $group = $json->group ?? null;
        $recursive = (bool)($json->recursive ?? false);

        if (empty(array_filter($paths))) return $this->fail('Paths required');

        try {
            foreach ($paths as $path) {
                if ($path && !$this->fs->chown($path, $user, $group, $recursive)) {
                    throw new Exception('Unable to change ownership.');
                }
            }
            LogService::log('Chown' . ($recursive ? ' (Recursive)' : ''), implode(', ', $paths), 'User: ' . $user . ', Group: ' . $group);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    // --- Share API ---


}
