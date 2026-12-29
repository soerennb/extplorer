<?php

namespace App\Services;

use App\Services\VFS\DirectoryAnchor;
use Exception;

class TrashService
{
    private string $trashRoot;
    private object $storage;

    public function __construct(string $username)
    {
        if (preg_match('/\A[a-zA-Z0-9][a-zA-Z0-9._-]{2,63}\z/', trim($username)) !== 1) {
            throw new Exception('Invalid trash owner.');
        }
        $this->storage = config('Storage');
        // Trash root per user: writable/trash/{username}
        $this->trashRoot = $this->storage->trash . DIRECTORY_SEPARATOR . $username;

        PrivateFileTree::assertNoSymlinks($this->trashRoot, 'Trash storage uses a symbolic link.');
        if (!is_dir($this->trashRoot)) {
            mkdir($this->trashRoot, 0755, true);
        }
        if (is_link($this->trashRoot) || !is_dir($this->trashRoot)) {
            throw new Exception('Trash storage is not safe.');
        }
        if (is_link($this->getIndexFile())) {
            throw new Exception('Trash index is not safe.');
        }

    }

    private function getIndexFile(): string
    {
        return $this->trashRoot . DIRECTORY_SEPARATOR . 'index.php';
    }

    private function getIndex(): array
    {
        return AtomicFileStore::read($this->getIndexFile());
    }

    /**
     * Moves a file or directory to the trash.
     * 
     * @param string $fullPath The absolute path to the file/dir to delete.
     * @param string $relativePath The relative path (for display/restore).
     */
    public function moveToTrash(string $fullPath, string $relativePath): string
    {
        if (!file_exists($fullPath) || is_link($fullPath)) {
            throw new Exception("File not found: $fullPath");
        }

        $realPath = realpath($fullPath);
        if ($realPath === false) {
            throw new Exception('Trash source is not a valid filesystem path.');
        }
        foreach ([$this->storage->root, $this->storage->fileManagerRoot, $this->storage->shared] as $protectedRoot) {
            $protected = realpath((string)$protectedRoot);
            if ($protected !== false && $realPath === $protected) {
                throw new Exception('Cannot move a managed root to trash.');
            }
        }

        $id = uniqid();
        $trashPath = $this->trashRoot . DIRECTORY_SEPARATOR . $id;
        if (is_link($trashPath)) {
            throw new Exception('Trash destination is not safe.');
        }
        
        // Move the actual file/folder
        $name = DirectoryAnchor::name($realPath);
        $moved = DirectoryAnchor::within(dirname($realPath), static fn(): bool => !is_link('./' . $name) && rename('./' . $name, $trashPath));
        if (!$moved) {
            throw new Exception("Failed to move item to trash.");
        }

        try {
            AtomicFileStore::transaction($this->getIndexFile(), function (array &$index) use ($id, $relativePath, $trashPath): void {
                $index[$id] = [
                    'id' => $id,
                    'originalPath' => $relativePath,
                    'name' => basename($relativePath),
                    'deletedAt' => time(),
                    'type' => is_dir($trashPath) ? 'dir' : 'file',
                    'size' => is_dir($trashPath) ? 0 : filesize($trashPath),
                ];
            });
        } catch (\Throwable $exception) {
            DirectoryAnchor::within(dirname($realPath), static fn(): bool => rename($trashPath, './' . $name));
            throw $exception;
        }

        return $id;
    }

    /**
     * Restores an item from the trash to its original location, or next to it under a free name. Returns its path.
     */
    public function restore(string $id, \App\Services\VFS\IFileSystem $fs): string
    {
        $this->assertId($id);
        return AtomicFileStore::transaction($this->getIndexFile(), function (array &$index) use ($id, $fs): string {
            if (!isset($index[$id])) {
                throw new Exception("Item not found in trash index.");
            }

            $item = $index[$id];
            $trashPath = $this->trashRoot . DIRECTORY_SEPARATOR . $id;
            if (is_link($trashPath)) {
                throw new Exception('Trash item is not a regular file or directory.');
            }
            $originalPath = (string)($item['originalPath'] ?? '');
            (new FileNamePolicy())->assertSafe(basename(str_replace('\\', '/', $originalPath)));
            $targetPath = \App\Services\VFS\FileCapabilities::localPath($fs, $originalPath) ?? throw new Exception('Recycle bin is unavailable for this storage.');

            if (file_exists($targetPath)) {
                $originalPath = TargetConflictService::unusedPath($fs, str_replace('\\', '/', $originalPath), is_dir($trashPath));
                $targetPath = \App\Services\VFS\FileCapabilities::localPath($fs, $originalPath) ?? throw new Exception('Recycle bin is unavailable for this storage.');
            }

            $parentDir = dirname($targetPath);
            PrivateFileTree::assertNoSymlinks($parentDir, 'Trash storage uses a symbolic link.');
            if (!is_dir($parentDir) && !DirectoryAnchor::makeDirectory($parentDir)) {
                throw new Exception("Failed to create restore directory.");
            }
            PrivateFileTree::assertNoSymlinks($parentDir, 'Trash storage uses a symbolic link.');

            $name = DirectoryAnchor::name($targetPath);
            if (!DirectoryAnchor::within($parentDir, static fn(): bool => rename($trashPath, './' . $name))) {
                throw new Exception("Failed to restore item.");
            }

            unset($index[$id]);
            $folder = dirname(str_replace('\\', '/', $originalPath));
            return ($folder === '.' ? '' : rtrim($folder, '/') . '/') . basename($targetPath);
        });
    }

    /**
     * Permanently deletes an item from the trash. Returns the path it had, if known.
     */
    public function deletePermanently(string $id): ?string
    {
        $this->assertId($id);
        return AtomicFileStore::transaction($this->getIndexFile(), function (array &$index) use ($id): ?string {
            $path = $index[$id]['originalPath'] ?? null;
            $trashPath = $this->trashRoot . DIRECTORY_SEPARATOR . $id;
            if (file_exists($trashPath)) {
                $this->recursiveDelete($trashPath);
            }
            unset($index[$id]);
            return $path;
        });
    }

    /**
     * Empties the user's trash.
     */
    public function emptyTrash(): void
    {
        AtomicFileStore::transaction($this->getIndexFile(), function (array &$index): void {
            foreach ($index as $id => $item) {
                $this->assertId((string)$id);
                $trashPath = $this->trashRoot . DIRECTORY_SEPARATOR . $id;
                if (file_exists($trashPath)) {
                    $this->recursiveDelete($trashPath);
                }
            }
            $index = [];
        });
    }

    /**
     * Lists all items in the trash.
     */
    public function listItems(): array
    {
        return array_values($this->getIndex());
    }

    private function recursiveDelete(string $path): void
    {
        if (is_link($path)) {
            unlink($path);
            return;
        }
        if (is_dir($path)) {
            $files = array_diff(scandir($path), ['.', '..']);
            foreach ($files as $file) {
                $this->recursiveDelete($path . DIRECTORY_SEPARATOR . $file);
            }
            (new FolderShareService())->forgetDirectory($path);
            rmdir($path);
        } else {
            unlink($path);
        }
    }

    private function assertId(string $id): void
    {
        if (preg_match('/\A[a-f0-9]{13,64}\z/i', $id) !== 1) {
            throw new Exception('Invalid trash item ID.');
        }
    }
}
