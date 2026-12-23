<?php

namespace App\Services;

use App\Services\VFS\IFileSystem;
use App\Services\VFS\SharedFolderAdapter;
use App\Services\VFS\VfsFactory;
use App\Services\VFS\VirtualAdapter;

/**
 * Whose recycle bin and version history an entry belongs to. In a shared folder that is the
 * owner of the folder, under the path the owner sees; everywhere else the acting account.
 */
final class FileOwner
{
    private function __construct(
        public readonly string $username,
        public readonly string $path,
        private readonly IFileSystem $view,
        private readonly ?SharedFolderAdapter $shared = null,
    ) {}

    public static function of(IFileSystem $fs, string $actor, string $path): self
    {
        if ($fs instanceof VirtualAdapter && trim($path, '/\\') !== '') {
            [$adapter, $relative] = $fs->resolveTarget($path);
            if ($adapter instanceof SharedFolderAdapter) return new self($adapter->owner, $adapter->ownerPath($relative), $fs, $adapter);
        }
        return new self($actor, $path, $fs);
    }

    /** The same, for a change. Refuses folders that are shared for reading only. */
    public static function forChange(IFileSystem $fs, string $actor, string $path): self
    {
        $owner = self::of($fs, $actor, $path);
        $owner->shared?->assertWritable();
        return $owner;
    }

    public function isActor(): bool
    {
        return $this->shared === null;
    }

    public function trash(): TrashService
    {
        return new TrashService($this->username);
    }

    public function versions(): VersionService
    {
        return new VersionService($this->username);
    }

    /** The files as the owner sees them, for bringing something back to $path. */
    public function fileSystem(): IFileSystem
    {
        return $this->shared === null ? $this->view : VfsFactory::createFileSystem($this->username, ['mode' => 'local']);
    }
}
