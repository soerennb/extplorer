<?php

namespace App\Services;

use Exception;

class VersionService
{
    private string $versionRoot;
    private int $maxVersions = 10;

    public function __construct(string $username)
    {
        $this->versionRoot = config('Storage')->versions . DIRECTORY_SEPARATOR . md5($username);

        if (!is_dir($this->versionRoot)) {
            mkdir($this->versionRoot, 0755, true);
        }
    }

    private function getPathHash(string $relativePath): string
    {
        return md5($relativePath);
    }

    private function getVersionDir(string $relativePath): string
    {
        $dir = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($relativePath);
        if (!is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        return $dir;
    }

    public static function hasVersions(string $username): bool
    {
        $root = config('Storage')->versions . DIRECTORY_SEPARATOR . md5($username);
        return is_dir($root) && count(scandir($root) ?: []) > 2;
    }

    /** Keep the history of a file that was moved or renamed. */
    public function move(string $from, string $to): void
    {
        $source = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($from);
        $target = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($to);
        if ($source === $target || !is_dir($source) || is_link($source)) return;
        if (!is_dir($target)) {
            if (!rename($source, $target)) throw new Exception('Unable to move the version history.');
            return;
        }
        // The new name was in use before; both histories belong to it now.
        foreach ($this->listVersions($from) as $version) {
            rename($source . DIRECTORY_SEPARATOR . $version['id'], $target . DIRECTORY_SEPARATOR . $version['id']);
        }
        @rmdir($source);
        $this->cleanup($to);
    }

    /**
     * Creates a backup of the file if it exists.
     */
    public function createVersion(string $fullPath, string $relativePath): void
    {
        $this->assertRestorableName($relativePath);
        if (!file_exists($fullPath) || is_dir($fullPath)) {
            return;
        }

        $versionDir = $this->getVersionDir($relativePath);
        $timestamp = time();
        $backupPath = $versionDir . DIRECTORY_SEPARATOR . $timestamp . '_' . bin2hex(random_bytes(6)) . '.bak';

        $source = \App\Services\VFS\DirectoryAnchor::open($fullPath, $relativePath);
        try {
            if (file_put_contents($backupPath, $source) !== fstat($source)['size']) {
                @unlink($backupPath);
                throw new Exception('Failed to create file version.');
            }
        } finally {
            fclose($source);
        }
        $this->cleanup($relativePath);
    }

    /**
     * Lists all available versions for a file.
     */
    public function listVersions(string $relativePath): array
    {
        $versionDir = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($relativePath);
        if (!is_dir($versionDir)) {
            return [];
        }

        $files = array_diff(scandir($versionDir), ['.', '..']);
        $versions = [];

        foreach ($files as $file) {
            if (!$this->isSafeVersionId($file)) {
                continue;
            }
            $path = $versionDir . DIRECTORY_SEPARATOR . $file;
            if (!is_file($path) || is_link($path)) {
                continue;
            }
            $timestamp = (int)pathinfo($file, PATHINFO_FILENAME);
            $versions[] = [
                'id' => $file,
                'timestamp' => $timestamp,
                'date' => date('Y-m-d H:i:s', $timestamp),
                'size' => filesize($path)
            ];
        }

        // Sort newest first
        usort($versions, fn($a, $b) => $b['timestamp'] <=> $a['timestamp']);

        return $versions;
    }

    /** The text of a version, for comparison with the current file. */
    public function readVersion(string $relativePath, string $versionId): string
    {
        $stream = fopen($this->versionPath($relativePath, $versionId), 'rb');
        if ($stream === false) throw new Exception('Version not found.');
        try {
            return (new ResourcePolicy())->readStream($stream);
        } finally {
            fclose($stream);
        }
    }

    /** The real path of a stored version; anything outside the version folder of this file is refused. */
    private function versionPath(string $relativePath, string $versionId): string
    {
        if (!$this->isSafeVersionId($versionId)) throw new Exception('Version not found.');
        $versionDir = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($relativePath);
        $backupPath = $versionDir . DIRECTORY_SEPARATOR . $versionId;
        $versionRoot = realpath($versionDir);
        $backupRealPath = realpath($backupPath);
        if ($versionRoot === false || $backupRealPath === false || !is_file($backupRealPath) || is_link($backupPath)
            || !$this->isWithinDirectory($versionRoot, $backupRealPath)) {
            throw new Exception('Version not found.');
        }
        return $backupRealPath;
    }

    /**
     * Restores a specific version.
     */
    public function restoreVersion(string $relativePath, string $versionId, \App\Services\VFS\IFileSystem $fs): void
    {
        $this->assertRestorableName($relativePath);
        $backupRealPath = $this->versionPath($relativePath, $versionId);

        $targetPath = \App\Services\VFS\FileCapabilities::localPath($fs, $relativePath) ?? throw new Exception('Version history is unavailable for this storage.');
        
        // Before restoring, create a version of the CURRENT state so we can undo the restore
        $this->createVersion($targetPath, $relativePath);

        $backup = fopen($backupRealPath, 'rb');
        if ($backup === false) throw new Exception('Failed to restore file.');
        try {
            $restored = \App\Services\VFS\DirectoryAnchor::replace($targetPath, static function ($output) use ($backup): void {
                if (stream_copy_to_stream($backup, $output) !== fstat($backup)['size']) throw new Exception('Failed to restore file.');
            });
            if (!$restored) throw new Exception('Failed to restore file.');
        } finally {
            fclose($backup);
        }
    }

    private function isSafeVersionId(string $versionId): bool
    {
        return preg_match('/\A\d{10,}(?:_[a-f0-9]{12})?\.bak\z/i', $versionId) === 1
            && basename($versionId) === $versionId;
    }

    private function assertRestorableName(string $relativePath): void
    {
        $normalized = trim(str_replace('\\', '/', $relativePath), '/');
        (new FileNamePolicy())->assertSafe(basename($normalized));
    }

    private function isWithinDirectory(string $directory, string $path): bool
    {
        $directory = rtrim($directory, DIRECTORY_SEPARATOR);
        return $path === $directory || str_starts_with($path, $directory . DIRECTORY_SEPARATOR);
    }

    /**
     * Keeps only the last X versions.
     */
    private function cleanup(string $relativePath): void
    {
        $versions = $this->listVersions($relativePath);
        if (count($versions) > $this->maxVersions) {
            $toDelete = array_slice($versions, $this->maxVersions);
            $versionDir = $this->versionRoot . DIRECTORY_SEPARATOR . $this->getPathHash($relativePath);
            foreach ($toDelete as $v) {
                @unlink($versionDir . DIRECTORY_SEPARATOR . $v['id']);
            }
        }
    }
}
