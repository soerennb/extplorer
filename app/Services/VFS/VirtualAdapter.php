<?php

namespace App\Services\VFS;

use App\Services\AccountFilePolicy;
use App\Services\ResourcePolicy;
use Exception;

class VirtualAdapter implements IFileSystem, StreamWritableFileSystem, LocalPathFileSystem
{
    /** @var array<string, IFileSystem> */
    private array $mounts = [];
    /** @var array<string, array> */
    private array $mountMetadata = [];
    /** @var list<string> */
    private array $unsearched = [];

    public function mount(string $alias, IFileSystem $adapter, array $metadata = []): void
    {
        $alias = PathPolicy::normalizeMountAlias($alias);
        foreach (array_keys($this->mounts) as $existingAlias) {
            if (strcasecmp($existingAlias, $alias) === 0) {
                throw new \RuntimeException("Mount alias already exists: {$alias}");
            }
        }

        $this->mounts[$alias] = $adapter;
        $this->mountMetadata[$alias] = $metadata;
    }

    private function resolveMount(string $path): array
    {
        $path = trim(str_replace('\\', '/', $path), '/');
        $parts = explode('/', $path, 2);
        $alias = $parts[0];
        $remaining = $parts[1] ?? '';

        if (isset($this->mounts[$alias])) {
            $remaining = PathPolicy::normalizeRelative($remaining);
            return [$this->mounts[$alias], $remaining];
        }

        return [null, $path];
    }

    /** @return array{0: IFileSystem, 1: string} */
    public function resolveTarget(string $path): array
    {
        [$adapter, $relative] = $this->resolveMount($path);
        if ($adapter === null) throw new Exception("Path not found: {$path}");
        return [$adapter, $relative];
    }

    public function writeStream(string $path, $source): bool
    {
        [$adapter, $relative] = $this->resolveTarget($path);
        if (!$adapter instanceof StreamWritableFileSystem) throw new Exception('Stream writing is unavailable for this storage.');
        return $adapter->writeStream($relative, $source);
    }

    public function resolveLocalPath(string $path): ?string
    {
        [$adapter, $relative] = $this->resolveTarget($path);
        return $adapter instanceof LocalPathFileSystem ? $adapter->resolveLocalPath($relative) : null;
    }

    public function listDirectory(string $path, bool $showHidden = true): array
    {
        $budget = (new ResourcePolicy())->startOperation();
        $path = trim($path, '/\\');

        if ($path === '') {
            // Root: List mounts
            $result = [];
            foreach ($this->mounts as $alias => $adapter) {
                $budget->tick();
                $result[] = $this->mountEntry($alias, $adapter);
            }
            return $result;
        }

        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: $path");

        $items = $adapter->listDirectory($relPath, $showHidden);
        (new ResourcePolicy())->assertDirectoryEntries(count($items));

        // Fix up paths to include the mount alias
        // $path here is full virtual path e.g. "Personal/subdir"
        // Adapter returns items relative to its root, but usually it echoes the input path in 'path' key.
        // e.g. LocalAdapter('subdir') -> returns 'subdir/file.txt'
        // We want 'Personal/subdir/file.txt'

        // Actually, if we passed $relPath ('subdir') to adapter, it returns 'subdir/file.txt'.
        // We need to prepend the mount alias.

        $alias = explode('/', $path, 2)[0];

        foreach ($items as &$item) {
            $budget->tick();
            // If adapter returns paths starting with slash, trim it
            $p = ltrim($item['path'], '/');
            $item['path'] = $alias . '/' . $p;
        }

        return $items;
    }

    private function mountEntry(string $alias, IFileSystem $adapter): array
    {
        return array_merge([
            'name' => $alias,
            'path' => $alias,
            'type' => 'dir',
            'is_mount' => true,
            'mount_type' => $adapter instanceof RemoteFileSystem ? $adapter->protocol() : 'local',
            'size' => 0, // Could sum up, but expensive
            'mtime' => time(),
            'perms' => '0755',
            'owner' => 'root',
            'group' => 'root',
            'mime' => 'directory',
            'extension' => null,
        ], $this->mountMetadata[$alias] ?? []);
    }

    public function readFile(string $path): string
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: $path");
        return $adapter->readFile($relPath);
    }

    public function openReadStream(string $path)
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: {$path}");
        return $adapter->openReadStream($relPath);
    }

    public function writeFile(string $path, string $content): bool
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) {
             if (trim($path, '/\\') === '') throw new Exception("Cannot write to Virtual Root. Please select a folder.");
             throw new Exception("Path not found: $path");
        }
        return $adapter->writeFile($relPath, $content);
    }

    public function delete(string $path): bool
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: $path");

        if ($relPath === '') {
            throw new Exception("Cannot delete a mount point directly");
        }

        return $adapter->delete($relPath);
    }

    public function createDirectory(string $path): bool
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) {
             if (trim($path, '/\\') === '') throw new Exception("Cannot create directory in Virtual Root.");
             throw new Exception("Path not found: $path");
        }
        return $adapter->createDirectory($relPath);
    }

    public function rename(string $from, string $to): bool
    {
        return $this->move($from, $to);
    }

    public function move(string $from, string $to): bool
    {
        [$adapterFrom, $pathFrom] = $this->resolveMount($from);
        [$adapterTo, $pathTo] = $this->resolveMount($to);

        if (!$adapterFrom) throw new Exception("Source path not found: $from");
        if (!$adapterTo) {
             if (trim($to, '/\\') === '') throw new Exception("Cannot move to Virtual Root.");
             throw new Exception("Destination path not found: $to");
        }

        if ($adapterFrom === $adapterTo) {
            return $adapterFrom->move($pathFrom, $pathTo);
        }

        // The source is removed after copying. Find out before that whether this is allowed.
        if ($adapterFrom instanceof SharedFolderAdapter) $adapterFrom->assertWritable();

        // Cross-mount move
        // Check if directory to support recursive move
        $meta = $adapterFrom->getMetadata($pathFrom);
        if (!$meta) throw new Exception("Source not found");

        if ($meta['type'] === 'dir') {
            throw new Exception("Cross-mount directory move not implemented yet");
        }

        if ($this->copyAcrossAdapters($adapterFrom, $pathFrom, $adapterTo, $pathTo)) {
            return $adapterFrom->delete($pathFrom);
        }
        return false;
    }

    public function copy(string $from, string $to): bool
    {
        $budget = (new ResourcePolicy())->startOperation();
        [$adapterFrom, $pathFrom] = $this->resolveMount($from);
        [$adapterTo, $pathTo] = $this->resolveMount($to);

        if (!$adapterFrom) throw new Exception("Source path not found: $from");
        if (!$adapterTo) {
             if (trim($to, '/\\') === '') throw new Exception("Cannot copy to Virtual Root.");
             throw new Exception("Destination path not found: $to");
        }

        if ($adapterFrom === $adapterTo) {
            return $adapterFrom->copy($pathFrom, $pathTo);
        }

        return $this->copyAcrossAdapters($adapterFrom, $pathFrom, $adapterTo, $pathTo, $budget);
    }

    private function copyAcrossAdapters(IFileSystem $adapterFrom, string $pathFrom, IFileSystem $adapterTo, string $pathTo, ?\App\Services\OperationBudget $budget = null): bool
    {
        $budget?->tick();
        $meta = $adapterFrom->getMetadata($pathFrom);
        if (!$meta) {
            throw new Exception("Source not found");
        }

        if ($meta['type'] === 'dir') {
            if (!$adapterTo->createDirectory($pathTo)) {
                $existing = $adapterTo->getMetadata($pathTo);
                if (!$existing || $existing['type'] !== 'dir') {
                    throw new Exception("Could not create destination directory: $pathTo");
                }
            }

            foreach ($adapterFrom->listDirectory($pathFrom) as $item) {
                $budget?->tick();
                $childTarget = $this->joinRelativePath($pathTo, $item['name']);
                if (!$this->copyAcrossAdapters($adapterFrom, $item['path'], $adapterTo, $childTarget, $budget)) return false;
            }

            return true;
        }

        if (!$adapterTo instanceof StreamWritableFileSystem) throw new Exception('Stream writing is unavailable for this storage.');
        $source = $adapterFrom->openReadStream($pathFrom);
        try { return $adapterTo->writeStream($pathTo, $source); }
        finally { fclose($source); }
    }

    private function joinRelativePath(string $base, string $name): string
    {
        $base = trim($base, '/');
        return $base === '' ? $name : $base . '/' . $name;
    }

    public function getMetadata(string $path): ?array
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) return null;

        if ($relPath === '') {
            return ['path' => $path] + $this->mountEntry(basename($path), $adapter);
        }

        $meta = $adapter->getMetadata($relPath);
        if ($meta) {
            $alias = explode('/', $path, 2)[0];
            $meta['path'] = $alias . '/' . ltrim($meta['path'], '/');
        }
        return $meta;
    }

    public function chmod(string $path, int $mode, bool $recursive = false): bool
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: $path");
        return $adapter->chmod($relPath, $mode, $recursive);
    }

    public function chown(string $path, $user, $group, bool $recursive = false): bool
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) throw new Exception("Path not found: $path");
        return $adapter->chown($relPath, $user, $group, $recursive);
    }

    public function getDirectorySize(string $path): int
    {
        [$adapter, $relPath] = $this->resolveMount($path);
        if (!$adapter) return 0;
        return $adapter->getDirectorySize($relPath);
    }

    public function archive(array $sources, string $destination): bool
    {
        // Check if all sources are on the same mount as destination
        [$destAdapter, $destPath] = $this->resolveMount($destination);
        if (!$destAdapter) throw new Exception("Destination not found");

        $relSources = [];
        foreach ($sources as $src) {
            [$srcAdapter, $srcPath] = $this->resolveMount($src);
            if ($srcAdapter !== $destAdapter) {
                throw new Exception("Cross-mount archiving not supported");
            }
            $relSources[] = $srcPath;
        }

        return $destAdapter->archive($relSources, $destPath);
    }

    public function extract(string $archive, string $destination, ?AccountFilePolicy $policy = null, bool $overwrite = true, ?\Closure $setAside = null): bool
    {
        [$archAdapter, $archPath] = $this->resolveMount($archive);
        [$destAdapter, $destPath] = $this->resolveMount($destination);

        if ($archAdapter !== $destAdapter) {
            throw new Exception("Cross-mount extraction not supported");
        }

        $alias = explode('/', trim(str_replace('\\', '/', $destination), '/'), 2)[0];
        return $archAdapter->extract($archPath, $destPath, $policy, $overwrite,
            $setAside === null ? null : static fn(string $path) => $setAside($alias . '/' . $path));
    }

    /** @return list<string> Folders and storages the last search could not look into */
    public function unsearched(): array
    {
        return array_slice($this->unsearched, 0, 20);
    }

    /** @return list<string> */
    private static function skippedBy(string $alias, IFileSystem $adapter): array
    {
        return $adapter instanceof LocalAdapter || $adapter instanceof SharedFolderAdapter
            ? array_map(static fn(string $path): string => $alias . '/' . $path, $adapter->unsearched()) : [];
    }

    public function search(string $query, string $path = ''): array
    {
        $this->unsearched = [];
        $path = trim($path, '/\\');
        if ($path !== '') {
            [$adapter, $relative] = $this->resolveMount($path);
            if (!$adapter) throw new Exception("Path not found: $path");
            $alias = explode('/', $path, 2)[0];
            $found = $adapter->search($query, $relative);
            $this->unsearched = self::skippedBy($alias, $adapter);
            return array_map(static fn(array $item): array => ['path' => $alias . '/' . ltrim($item['path'], '/')] + $item, $found);
        }

        $budget = (new ResourcePolicy())->startOperation();
        $allResults = [];
        foreach ($this->mounts as $alias => $adapter) {
            try {
                $budget->tick();
                $results = $adapter->search($query);
                foreach ($results as $item) {
                    $budget->tick();
                    $item['path'] = $alias . '/' . ltrim($item['path'], '/');
                    $allResults[] = $item;
                    (new ResourcePolicy())->assertSearchResults(count($allResults));
                }
                array_push($this->unsearched, ...self::skippedBy((string)$alias, $adapter));
            } catch (Exception $e) {
                // The other storages still have results. The client names the ones that are missing, such as FTP.
                $this->unsearched[] = (string)$alias;
            }
        }
        return $allResults;
    }

    /** Legacy callers can still request a required local path. */
    public function resolvePath(string $path): string
    {
        return $this->resolveLocalPath($path) ?? throw new Exception("Cannot resolve physical path for: {$path}");
    }
}
