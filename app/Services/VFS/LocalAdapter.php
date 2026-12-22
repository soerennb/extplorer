<?php

namespace App\Services\VFS;

use App\Services\AccountFilePolicy;
use App\Services\FileNamePolicy;
use App\Services\ResourcePolicy;
use Exception;

class LocalAdapter implements IFileSystem, StreamWritableFileSystem, LocalPathFileSystem
{
    private string $rootPath;
    private ResourcePolicy $resourcePolicy;

    public function __construct(string $rootPath, ?ResourcePolicy $resourcePolicy = null)
    {
        $this->resourcePolicy = $resourcePolicy ?? new ResourcePolicy();
        // Normalize WSL paths on Windows
        if (DIRECTORY_SEPARATOR === '\\' && preg_match('|^/mnt/([a-z])/(.*)|i', $rootPath, $matches)) {
            $rootPath = strtoupper($matches[1]) . ':/' . $matches[2];
        }

        $realRoot = realpath($rootPath);
        $this->rootPath = $realRoot === false ? '' : rtrim($realRoot, DIRECTORY_SEPARATOR);
        if ($this->rootPath === '' || !is_dir($this->rootPath)) {
            throw new Exception("Invalid root path: $rootPath");
        }
    }

    public function resolvePath(string $path): string
    {
        return PathPolicy::resolve($this->rootPath, $path);
    }

    public function resolveLocalPath(string $path): ?string
    {
        return $this->resolvePath($path);
    }

    public function writeStream(string $path, $source): bool
    {
        $this->assertWritableTarget($path);
        return $this->stage($this->resolvePath($path), function ($output) use ($source): void {
            $this->resourcePolicy->copyStream($source, $output);
        });
    }

    /**
     * Write beside the target and activate the finished file with a rename.
     *
     * @param callable(resource): void $write
     */
    private function stage(string $target, callable $write, int $mode = 0600): bool
    {
        $directory = dirname($target);
        $name = $this->nameIn($target);
        $temporary = '.extplorer-write-' . bin2hex(random_bytes(16));
        // Create the file inside the anchored folder; opening by path alone could create it elsewhere.
        $created = DirectoryAnchor::within($directory, static fn(): bool => @touch('./' . $temporary) && chmod('./' . $temporary, $mode | 0600));
        if (!$created) throw new Exception('Unable to create write staging file.');
        $output = null;
        $activated = false;
        try {
            $output = $this->openVerified($directory . DIRECTORY_SEPARATOR . $temporary, $name, 'r+b');
            $write($output);
            fclose($output);
            $output = null;
            return $activated = DirectoryAnchor::within($directory, static fn(): bool => rename('./' . $temporary, './' . $name));
        } finally {
            if (is_resource($output)) fclose($output);
            if (!$activated) {
                try { DirectoryAnchor::within($directory, static fn(): bool => @unlink('./' . $temporary)); } catch (\Throwable) {}
            }
        }
    }

    /** @return resource */
    private function openVerified(string $fullPath, string $path, string $mode = 'rb')
    {
        $directory = dirname($fullPath);
        $name = $this->nameIn($fullPath);
        // A concurrent save may replace the file between both steps, so try again.
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $stream = @fopen($fullPath, $mode);
            if ($stream === false) break;
            try {
                if (DirectoryAnchor::within($directory, static fn(): bool => DirectoryAnchor::holds($name, $stream))) return $stream;
            } catch (\Throwable $error) {
                fclose($stream);
                throw $error;
            }
            fclose($stream);
        }
        throw new Exception("Unable to open file: {$path}");
    }

    public function listDirectory(string $path, bool $showHidden = true): array
    {
        $fullPath = $this->resolvePath($path);
        if (!is_dir($fullPath)) {
            throw new Exception("Directory not found: $path");
        }

        $names = DirectoryAnchor::within($fullPath, function () use ($path, $showHidden): array {
            $handle = opendir('.');
            if ($handle === false) {
                throw new Exception("Unable to read directory: $path");
            }
            $names = [];
            try {
                while (($item = readdir($handle)) !== false) {
                    if ($item === '.' || $item === '..' || (!$showHidden && str_starts_with($item, '.'))) {
                        continue;
                    }
                    if (count($names) >= $this->resourcePolicy->maxDirectoryEntries()) {
                        throw new Exception('Directory listing exceeds the configured resource limit.');
                    }
                    if (!is_link('./' . $item)) $names[] = $item;
                }
            } finally {
                closedir($handle);
            }
            return $names;
        });

        $result = [];
        foreach ($names as $item) {
            $itemPath = $fullPath . DIRECTORY_SEPARATOR . $item;
            // The entry may have disappeared or been replaced since the folder was read.
            if (is_link($itemPath) || !file_exists($itemPath)) continue;
            $relativePath = $path === '/' || $path === '' ? $item : $path . '/' . $item;
            $result[] = $this->getMetadataInternal($itemPath, $relativePath);
        }

        return $result;
    }

    public function readFile(string $path): string
    {
        $fullPath = $this->resolvePath($path);
        if (!is_file($fullPath)) {
            throw new Exception("File not found: $path");
        }
        $stream = $this->openVerified($fullPath, $path);
        try {
            return $this->resourcePolicy->readStream($stream);
        } finally {
            fclose($stream);
        }
    }

    public function openReadStream(string $path)
    {
        return $this->openVerified($this->resolvePath($path), $path);
    }

    public function writeFile(string $path, string $content): bool
    {
        $this->assertWritableTarget($path);
        $fullPath = $this->resolvePath($path);
        if (!is_dir(dirname($fullPath)) || !is_writable(dirname($fullPath))) {
            return false;
        }

        return $this->stage($fullPath, static function ($output) use ($content): void {
            if (fwrite($output, $content) !== strlen($content)) throw new Exception('Unable to write file.');
        });
    }

    public function delete(string $path): bool
    {
        $fullPath = $this->resolvePath($path);
        if (is_link($fullPath)) {
            return false;
        }
        if (is_dir($fullPath)) {
            return $this->deleteDirectory($fullPath);
        } elseif (is_file($fullPath)) {
            $name = $this->nameIn($fullPath);
            return DirectoryAnchor::within(dirname($fullPath), static fn(): bool => unlink('./' . $name));
        }
        return false;
    }

    private function deleteDirectory(string $dir): bool
    {
        $folders = DirectoryAnchor::within($dir, static function (): array {
            $folders = [];
            foreach (scandir('.') ?: [] as $item) {
                if ($item === '.' || $item === '..') continue;
                if (is_dir('./' . $item) && !is_link('./' . $item)) $folders[] = $item;
                else unlink('./' . $item);
            }
            return $folders;
        });
        foreach ($folders as $folder) {
            $this->deleteDirectory($dir . DIRECTORY_SEPARATOR . $folder);
        }
        $name = $this->nameIn($dir);
        return DirectoryAnchor::within(dirname($dir), static fn(): bool => rmdir('./' . $name));
    }

    private function nameIn(string $fullPath): string
    {
        return substr($fullPath, strlen(rtrim(dirname($fullPath), DIRECTORY_SEPARATOR)) + 1);
    }

    public function createDirectory(string $path): bool
    {
        $this->assertWritableTarget($path);
        $fullPath = $this->resolvePath($path);
        if (file_exists($fullPath)) {
            return false;
        }
        return $this->makeDirectory($fullPath);
    }

    private function makeDirectory(string $fullPath): bool
    {
        $parent = dirname($fullPath);
        if (!is_dir($parent) && !$this->makeDirectory($parent)) return false;
        $name = $this->nameIn($fullPath);
        return DirectoryAnchor::within($parent, static fn(): bool => mkdir('./' . $name, 0755) || is_dir('./' . $name));
    }

    public function rename(string $from, string $to): bool
    {
        $this->assertWritableTarget($to);
        $fullFrom = $this->resolvePath($from);
        $fullTo = $this->resolvePath($to);
        $source = $this->nameIn($fullFrom);
        $target = $this->nameIn($fullTo);
        if (dirname($fullFrom) === dirname($fullTo)) {
            return DirectoryAnchor::within(dirname($fullTo), static fn(): bool => rename('./' . $source, './' . $target));
        }
        // Only one folder can be anchored. Protect the one that receives data.
        return DirectoryAnchor::within(dirname($fullTo), static fn(): bool => rename($fullFrom, './' . $target));
    }

    public function move(string $from, string $to): bool
    {
        return $this->rename($from, $to);
    }

    public function copy(string $from, string $to): bool
    {
        $this->assertWritableTarget($to);
        $fullFrom = $this->resolvePath($from);
        $fullTo = $this->resolvePath($to);

        if (is_dir($fullFrom)) {
            $this->assertValidCopyTarget($fullFrom, $fullTo);
            return $this->recurseCopy($fullFrom, $fullTo);
        } else {
            return $this->copyFile($fullFrom, $fullTo);
        }
    }

    private function copyFile(string $from, string $to): bool
    {
        $source = $this->openVerified($from, basename($from));
        try {
            $permissions = is_file($to) ? fileperms($to) : false;
            return $this->stage($to, static function ($output) use ($source): void {
                if (stream_copy_to_stream($source, $output) === false) throw new Exception('Unable to copy file.');
            }, $permissions === false ? 0666 & ~umask() : $permissions & 0777);
        } finally {
            fclose($source);
        }
    }

    private function assertValidCopyTarget(string $src, string $dst): void
    {
        $source = $this->normalizePathForComparison($src);
        $target = $this->normalizePathForComparison($dst);

        if ($source === $target) {
            throw new Exception('Cannot copy a directory onto itself.');
        }

        if (str_starts_with($target, $source . '/')) {
            throw new Exception('Cannot copy a directory into one of its descendants.');
        }
    }

    private function normalizePathForComparison(string $path): string
    {
        $normalized = rtrim(str_replace('\\', '/', $path), '/');

        if (DIRECTORY_SEPARATOR === '\\') {
            $normalized = strtolower($normalized);
        }

        return $normalized;
    }

    private function recurseCopy(string $src, string $dst): bool
    {
        if (!is_dir($dst) && !$this->makeDirectory($dst)) {
            return false;
        }
        $names = DirectoryAnchor::within($src, static fn(): array => scandir('.') ?: []);
        foreach ($names as $file) {
            if ($file === '.' || $file === '..') continue;
            (new FileNamePolicy())->assertSafe($file);
            $srcPath = $src . DIRECTORY_SEPARATOR . $file;
            $dstPath = $dst . DIRECTORY_SEPARATOR . $file;
            if (is_link($srcPath)) {
                throw new Exception('Refusing to copy symbolic links.');
            }
            if (is_dir($srcPath) ? !$this->recurseCopy($srcPath, $dstPath) : !$this->copyFile($srcPath, $dstPath)) return false;
        }
        return true;
    }

    private function assertWritableTarget(string $path): void
    {
        $normalized = trim(str_replace('\\', '/', $path), '/');
        if ($normalized === '') {
            throw new Exception('A target filename is required.');
        }

        (new FileNamePolicy())->assertSafePath($normalized);
    }

    public function archive(array $sources, string $destination): bool
    {
        return (new LocalArchiveService($this, $this->resourcePolicy))->archive($sources, $destination);
    }

    public function extract(string $archive, string $destination, ?AccountFilePolicy $policy = null): bool
    {
        return (new LocalArchiveService($this, $this->resourcePolicy))->extract($archive, $destination, $policy);
    }

    public function getMetadata(string $path): ?array
    {
        $fullPath = $this->resolvePath($path);
        if (!file_exists($fullPath)) {
            return null;
        }
        return $this->getMetadataInternal($fullPath, $path);
    }

    public function chmod(string $path, int $mode, bool $recursive = false): bool
    {
        $fullPath = $this->resolvePath($path);
        if (!file_exists($fullPath)) {
            throw new Exception("File not found: $path");
        }

        if ($recursive && is_dir($fullPath)) {
            $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($fullPath, \RecursiveDirectoryIterator::SKIP_DOTS), \RecursiveIteratorIterator::SELF_FIRST);
            foreach ($iterator as $item) {
                if ($item->isLink()) {
                    continue;
                }
                chmod($item->getPathname(), $mode);
            }
        }

        return chmod($fullPath, $mode);
    }

    public function chown(string $path, $user, $group, bool $recursive = false): bool
    {
        $fullPath = $this->resolvePath($path);
        if (!file_exists($fullPath)) {
            throw new Exception("File not found: $path");
        }

        $apply = function($p) use ($user, $group) {
            $res = true;
            if ($user) $res = chown($p, $user);
            if ($group) $res = $res && chgrp($p, $group);
            return $res;
        };

        if ($recursive && is_dir($fullPath)) {
            $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($fullPath, \RecursiveDirectoryIterator::SKIP_DOTS), \RecursiveIteratorIterator::SELF_FIRST);
            foreach ($iterator as $item) {
                if ($item->isLink()) {
                    continue;
                }
                $apply($item->getPathname());
            }
        }

        return $apply($fullPath);
    }

    public function search(string $query): array
    {
        $budget = $this->resourcePolicy->startOperation();
        $results = [];
        $dir = new \RecursiveDirectoryIterator($this->rootPath, \RecursiveDirectoryIterator::SKIP_DOTS);
        $iterator = new \RecursiveIteratorIterator($dir, \RecursiveIteratorIterator::SELF_FIRST);

        $visited = 0;
        foreach ($iterator as $file) {
            $budget->tick();
            if (++$visited > $this->resourcePolicy->maxDirectoryEntries()) {
                throw new Exception('Search exceeds the configured resource limit.');
            }
            if ($file->isLink()) {
                continue;
            }
            if (stripos($file->getFilename(), $query) !== false) {
                // Calculate relative path
                $fullPath = $file->getPathname();
                // Ensure it's within root (redundant given Iterator start, but good practice)
                if (str_starts_with($fullPath, $this->rootPath)) {
                    $relativePath = substr($fullPath, strlen($this->rootPath) + 1);
                    // Fix windows slashes
                    $relativePath = str_replace('\\', '/', $relativePath);

                    $results[] = $this->getMetadataInternal($fullPath, $relativePath);
                    $this->resourcePolicy->assertSearchResults(count($results));
                }
            }
        }
        return $results;
    }

    public function getDirectorySize(string $path): int
    {
        $budget = $this->resourcePolicy->startOperation();
        $fullPath = $this->resolvePath($path);
        if (!is_dir($fullPath)) return 0;

        $size = 0;
        $visited = 0;
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($fullPath, \RecursiveDirectoryIterator::SKIP_DOTS)) as $file) {
            $budget->tick();
            if (++$visited > $this->resourcePolicy->maxDirectoryEntries()) {
                throw new Exception('Directory size exceeds the configured resource limit.');
            }
            if ($file->isLink()) {
                continue;
            }
            $size += $file->getSize();
        }
        return $size;
    }

    private function getMetadataInternal(string $fullPath, string $relativePath): array
    {
        if (is_link($fullPath)) {
            throw new Exception('Symbolic links are not supported.');
        }

        $isDir = is_dir($fullPath);
        $owner = 'unknown';
        $group = 'unknown';

        if (function_exists('posix_getpwuid')) {
            $ownerData = posix_getpwuid(fileowner($fullPath));
            $owner = $ownerData['name'] ?? $ownerData['uid'];
            $groupData = posix_getgrgid(filegroup($fullPath));
            $group = $groupData['name'] ?? $groupData['gid'];
        }

        $name = basename($fullPath);
        // Ensure valid UTF-8 for JSON compatibility
        if (!mb_check_encoding($name, 'UTF-8')) {
            $name = mb_convert_encoding($name, 'UTF-8', 'ISO-8859-1');
        }

        return [
            'name' => $name,
            'path' => $relativePath,
            'type' => $isDir ? 'dir' : 'file',
            'size' => $isDir ? 0 : filesize($fullPath),
            'mtime' => filemtime($fullPath),
            'perms' => substr(sprintf('%o', fileperms($fullPath)), -4),
            'owner' => $owner,
            'group' => $group,
            'extension' => $isDir ? null : pathinfo($fullPath, PATHINFO_EXTENSION),
            'mime' => $isDir ? 'directory' : mime_content_type($fullPath),
        ];
    }
}
