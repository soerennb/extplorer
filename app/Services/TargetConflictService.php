<?php

declare(strict_types=1);

namespace App\Services;

use App\Services\VFS\FileCapabilities;
use App\Services\VFS\IFileSystem;
use InvalidArgumentException;
use RuntimeException;
use Throwable;

/** Decides what happens when a rename, move, copy or new archive meets an existing entry. */
final class TargetConflictService
{
    public const FAIL = 'fail';
    public const REPLACE = 'replace';
    public const KEEP_BOTH = 'keep_both';

    public function __construct(private readonly IFileSystem $fs, private readonly string $owner) {}

    public static function mode(mixed $value): string
    {
        $value ??= self::FAIL;
        if (!in_array($value, [self::FAIL, self::REPLACE, self::KEEP_BOTH], true)) throw new InvalidArgumentException('Unknown conflict mode.');
        return $value;
    }

    /** @param array<string, mixed>|null $existing Metadata of the entry that is in the way */
    public static function exists(string $path, ?array $existing = null): PublicException
    {
        return new PublicException(lang('Files.target_exists', [basename($path)]), 'target_exists', null, 409,
            array_intersect_key($existing ?? [], ['type' => true, 'size' => true, 'mtime' => true]));
    }

    /**
     * Run an operation that creates $path. A replaced entry goes to the recycle
     * bin where the storage has one, and comes back if the operation fails.
     *
     * @param callable(string): bool $write Receives the path to create
     * @param string|null $source Entry that is copied or moved to $path
     * @return array{path: string, replaced_trash_id?: string, replaced_trash_owner?: string}
     */
    public function run(string $path, string $mode, callable $write, ?string $source = null, bool $move = false): array
    {
        return OperationLock::run($this->lock($path), function () use ($path, $mode, $write, $source, $move): array {
            if ($source !== null && str_starts_with($this->identity($path) . '/', $this->identity($source) . '/') && !$this->sameEntry($source, $path)) {
                throw new PublicException(lang('Files.into_itself'), 'target_inside_source', null, 409);
            }
            // Renaming an entry to itself includes a changed case on file systems that ignore case.
            $same = $source !== null && $this->sameEntry($source, $path);
            $existing = $same && $move ? null : $this->fs->getMetadata($path);
            if ($existing === null) return $this->write($path, $write);
            if ($mode === self::KEEP_BOTH) return $this->write(self::unusedPath($this->fs, $path, ($existing['type'] ?? '') === 'dir'), $write);
            if ($mode !== self::REPLACE) throw self::exists($path, $existing);
            if ($same || !empty($existing['is_mount']) || ($source !== null && $this->nested($source, $path))) {
                throw new PublicException(lang('Files.target_not_replaceable', [basename($path)]), 'target_not_replaceable', null, 409);
            }
            return $this->replace($path, $write);
        });
    }

    /** First free name of the form "name (1).txt". */
    public static function unusedPath(IFileSystem $fs, string $path, bool $directory = false): string
    {
        $separator = strrpos($path, '/');
        $parent = $separator === false ? '' : substr($path, 0, $separator + 1);
        $name = $separator === false ? $path : substr($path, $separator + 1);
        // Folder names and names such as ".env" have no extension.
        $extension = !$directory && preg_match('/.(\.tar\.gz|\.[^.]+)\z/i', $name, $match) === 1 ? $match[1] : '';
        $stem = $extension === '' ? $name : substr($name, 0, -strlen($extension));
        for ($number = 1; $number < 1000; $number++) {
            $candidate = $parent . $stem . ' (' . $number . ')' . $extension;
            if ($fs->getMetadata($candidate) === null) return $candidate;
        }
        throw new RuntimeException('Unable to create a non-conflicting filename.');
    }

    /** @return array{path: string} */
    private function write(string $path, callable $write): array
    {
        if (!$write($path)) throw new RuntimeException('Unable to write the target.');
        return ['path' => $path];
    }

    /** @return array{path: string, replaced_trash_id?: string, replaced_trash_owner?: string} */
    private function replace(string $path, callable $write): array
    {
        $local = FileCapabilities::localPath($this->fs, $path);
        if ($local !== null) {
            $owner = FileOwner::forChange($this->fs, $this->owner, $path);
            $trash = $owner->trash();
            $id = $trash->moveToTrash($local, $owner->path);
            $result = $this->writeOrRestore($path, $write, fn() => $trash->restore($id, $owner->fileSystem()));
            // Only the owner can bring something back from the own recycle bin.
            return $result + ($owner->isActor() ? ['replaced_trash_id' => $id] : ['replaced_trash_owner' => $owner->username]);
        }

        $parent = dirname($path);
        $aside = ($parent === '.' ? '' : $parent . '/') . '.extplorer-replaced-' . bin2hex(random_bytes(16));
        if (!$this->fs->move($path, $aside)) throw new RuntimeException('Unable to replace the existing entry.');
        $result = $this->writeOrRestore($path, $write, fn() => $this->fs->move($aside, $path));
        try {
            $this->fs->delete($aside);
        } catch (Throwable $exception) {
            log_message('error', 'A replaced remote entry could not be removed: {message}', ['message' => $exception->getMessage()]);
        }
        return $result;
    }

    /** @return array{path: string} */
    private function writeOrRestore(string $path, callable $write, callable $restore): array
    {
        try {
            return $this->write($path, $write);
        } catch (Throwable $exception) {
            try {
                $restore();
            } catch (Throwable $failure) {
                log_message('error', 'A replaced entry could not be restored: {message}', ['message' => $failure->getMessage()]);
            }
            throw $exception;
        }
    }

    private function nested(string $source, string $target): bool
    {
        $source = $this->identity($source) . '/';
        $target = $this->identity($target) . '/';
        return str_starts_with($source, $target) || str_starts_with($target, $source);
    }

    private function sameEntry(string $first, string $second): bool
    {
        return $this->identity($first) === $this->identity($second);
    }

    /** Two virtual paths can lead to the same local entry. */
    private function identity(string $path): string
    {
        $local = FileCapabilities::localPath($this->fs, $path);
        if ($local === null) return trim(str_replace('\\', '/', $path), '/');
        return str_replace('\\', '/', realpath($local) ?: $local);
    }

    private function lock(string $path): string
    {
        $local = FileCapabilities::localPath($this->fs, $path);
        $scope = $local !== null ? dirname($local) : $this->owner . '|' . dirname($path);
        return config('Storage')->runtime . '/.upload-target-entry-' . hash('sha256', $scope) . '.lock';
    }
}
