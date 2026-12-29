<?php

namespace App\Services\VFS;

use App\Services\AccountFilePolicy;
use App\Services\PublicException;

/**
 * A folder that another account shares. Everything that changes files asks assertWritable() first.
 * resolveLocalPath() also serves reading: whoever writes to that path directly must go through FileOwner.
 */
final class SharedFolderAdapter implements IFileSystem, StreamWritableFileSystem, LocalPathFileSystem
{
    private LocalAdapter $files;

    /** @param string $folder Path of the shared folder as its owner sees it */
    public function __construct(string $root, public readonly string $owner, private readonly string $folder, public readonly bool $writable)
    {
        $this->files = new LocalAdapter($root, quotaOwner: $owner);
    }

    public function ownerPath(string $path): string
    {
        $path = PathPolicy::normalizeRelative($path);
        return $this->folder . ($path === '' ? '' : '/' . $path);
    }

    public function assertWritable(): void
    {
        if (!$this->writable) throw new PublicException(lang('Files.share_read_only'), 'share_read_only', null, 403);
    }

    public function resolveLocalPath(string $path): ?string { return $this->files->resolveLocalPath($path); }
    public function listDirectory(string $path, bool $showHidden = true): array { return $this->files->listDirectory($path, $showHidden); }
    public function readFile(string $path): string { return $this->files->readFile($path); }
    public function openReadStream(string $path) { return $this->files->openReadStream($path); }
    public function getMetadata(string $path): ?array { return $this->files->getMetadata($path); }
    public function getDirectorySize(string $path): int { return $this->files->getDirectorySize($path); }
    public function search(string $query, string $path = ''): array { return $this->files->search($query, $path); }

    /** @return list<string> */
    public function unsearched(): array { return $this->files->unsearched(); }

    public function writeStream(string $path, $source): bool
    {
        $this->assertChangeable($path);
        return $this->files->writeStream($path, $source);
    }

    public function writeFile(string $path, string $content): bool
    {
        $this->assertChangeable($path);
        return $this->files->writeFile($path, $content);
    }

    public function delete(string $path): bool
    {
        $this->assertChangeable($path);
        return $this->files->delete($path);
    }

    public function createDirectory(string $path): bool
    {
        $this->assertChangeable($path);
        return $this->files->createDirectory($path);
    }

    public function rename(string $from, string $to): bool
    {
        return $this->move($from, $to);
    }

    public function move(string $from, string $to): bool
    {
        $this->assertChangeable($from);
        $this->assertChangeable($to);
        return $this->files->move($from, $to);
    }

    public function copy(string $from, string $to): bool
    {
        $this->assertChangeable($to);
        return $this->files->copy($from, $to);
    }

    public function archive(array $sources, string $destination): bool
    {
        $this->assertChangeable($destination);
        return $this->files->archive($sources, $destination);
    }

    public function extract(string $archive, string $destination, ?AccountFilePolicy $policy = null, bool $overwrite = true, ?\Closure $setAside = null): bool
    {
        $this->assertWritable();
        return $this->files->extract($archive, $destination, $policy, $overwrite, $setAside);
    }

    /** File permissions and ownership on the server stay with the owner. */
    public function chmod(string $path, int $mode, bool $recursive = false): bool
    {
        throw new PublicException(lang('Files.share_owner_only'), 'share_owner_only', null, 403);
    }

    public function chown(string $path, $user, $group, bool $recursive = false): bool
    {
        throw new PublicException(lang('Files.share_owner_only'), 'share_owner_only', null, 403);
    }

    /** The folder itself belongs to its owner, also when its contents may be changed. */
    private function assertChangeable(string $path): void
    {
        $this->assertWritable();
        if (PathPolicy::normalizeRelative($path) === '') throw new PublicException(lang('Files.share_owner_only'), 'share_owner_only', null, 403);
    }
}
