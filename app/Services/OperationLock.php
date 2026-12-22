<?php

namespace App\Services;

use RuntimeException;

/**
 * Sidecar locks shared by operations and their cleanup paths.
 *
 * Lock files may be removed while others wait for them: whoever acquires a
 * lock checks that it still belongs to the file at the path and otherwise
 * starts over. Files used here must therefore never be locked in another way.
 */
final class OperationLock
{
    public static function run(string $path, callable $callback): mixed
    {
        $lock = self::acquire($path);
        try {
            return $callback();
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }
    }

    /** Remove lock files that no process holds. Returns their number. */
    public static function removeUnused(string $pattern, int $minimumAge = 86400): int
    {
        $removed = 0;
        foreach (glob($pattern) ?: [] as $path) {
            if (is_link($path) || !is_file($path) || (int)@filemtime($path) > time() - $minimumAge) continue;
            $lock = @fopen($path, 'r+');
            if ($lock === false) continue;
            if (flock($lock, LOCK_EX | LOCK_NB)) {
                if (self::isCurrent($lock, $path) && @unlink($path)) $removed++;
                flock($lock, LOCK_UN);
            }
            fclose($lock);
        }
        return $removed;
    }

    /** @return resource */
    private static function acquire(string $path)
    {
        PrivateFileTree::assertNoSymlinks($path);
        $directory = dirname($path);
        if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) throw new RuntimeException('Unable to create operation lock storage.');
        while (true) {
            PrivateFileTree::assertNoSymlinks($path);
            $lock = fopen($path, 'c');
            if ($lock === false) throw new RuntimeException('Unable to open operation lock.');
            if (!flock($lock, LOCK_EX)) {
                fclose($lock);
                throw new RuntimeException('Unable to acquire operation lock.');
            }
            if (self::isCurrent($lock, $path)) return $lock;
            fclose($lock);
        }
    }

    /** @param resource $lock */
    private static function isCurrent($lock, string $path): bool
    {
        clearstatcache(true, $path);
        $current = @stat($path);
        $held = fstat($lock);
        return $current !== false && $held !== false && $current['ino'] === $held['ino'] && $current['dev'] === $held['dev'];
    }
}
