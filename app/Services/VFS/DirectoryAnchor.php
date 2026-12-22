<?php

declare(strict_types=1);

namespace App\Services\VFS;

use RuntimeException;

/**
 * Closes the gap between checking a path and using it.
 *
 * Another process with access to the storage can replace a checked folder with
 * a symbolic link. The working directory refers to the folder itself instead of
 * its name, so once the operating system confirms where it is, `./name`
 * operations that do not follow a final link stay inside that folder.
 */
final class DirectoryAnchor
{
    /**
     * @template T
     * @param string $directory Canonical path from PathPolicy::resolve()
     * @param callable(): T $operation Must only use `./name` paths and must not call application code
     * @return T
     */
    public static function within(string $directory, callable $operation): mixed
    {
        $previous = getcwd();
        try {
            if (!@chdir($directory) || getcwd() !== $directory) {
                throw new RuntimeException('Folder is unavailable or changed during the operation.');
            }
            clearstatcache();
            return $operation();
        } finally {
            if ($previous === false || !@chdir($previous)) chdir(ROOTPATH);
        }
    }

    /**
     * Whether an open stream is the regular file `./name` of the anchored folder.
     *
     * @param resource $stream
     */
    public static function holds(string $name, $stream): bool
    {
        $entry = @lstat('./' . $name);
        $opened = fstat($stream);
        return $entry !== false && $opened !== false
            && ($entry['mode'] & 0170000) === 0100000
            && $entry['ino'] === $opened['ino'] && $entry['dev'] === $opened['dev'];
    }
}
