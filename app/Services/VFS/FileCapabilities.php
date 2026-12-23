<?php

namespace App\Services\VFS;

final class FileCapabilities
{
    public static function localPath(IFileSystem $fs, string $path): ?string
    {
        return $fs instanceof LocalPathFileSystem ? $fs->resolveLocalPath($path) : null;
    }

    public static function forPath(IFileSystem $fs, string $path): array
    {
        $target = $fs;
        if ($fs instanceof VirtualAdapter) {
            if (trim($path, '/\\') === '') return ['upload' => false, 'edit' => false, 'trash' => false, 'versions' => false, 'share' => false, 'thumbnail' => false, 'write' => false, 'chmod' => false];
            [$target] = $fs->resolveTarget($path);
        }
        if ($target instanceof SharedFolderAdapter) {
            $write = $target->writable;
            return ['upload' => $write, 'edit' => $write, 'trash' => $write, 'versions' => true, 'share' => false, 'thumbnail' => true, 'write' => $write, 'chmod' => false];
        }
        $local = $target instanceof LocalPathFileSystem;
        $write = $target instanceof StreamWritableFileSystem;
        return ['upload' => $write, 'edit' => !($target instanceof DeniedFileSystem), 'trash' => $local, 'versions' => $local, 'share' => $local, 'thumbnail' => $local,
            'write' => !($target instanceof DeniedFileSystem), 'chmod' => !($target instanceof DeniedFileSystem)];
    }
}
