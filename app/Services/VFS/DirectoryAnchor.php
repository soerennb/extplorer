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

    public static function name(string $fullPath): string
    {
        return substr($fullPath, strlen(rtrim(dirname($fullPath), DIRECTORY_SEPARATOR)) + 1);
    }

    /**
     * Open a regular file and confirm that it belongs to its folder.
     *
     * @param string $fullPath Canonical path from PathPolicy::resolve()
     * @param string $label Path to show in error messages
     * @return resource
     */
    public static function open(string $fullPath, string $label, string $mode = 'rb')
    {
        $name = self::name($fullPath);
        // A concurrent save may replace the file between both steps, so try again.
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $stream = @fopen($fullPath, $mode);
            if ($stream === false) break;
            try {
                if (self::within(dirname($fullPath), static fn(): bool => self::holds($name, $stream))) return $stream;
            } catch (\Throwable $error) {
                fclose($stream);
                throw $error;
            }
            fclose($stream);
        }
        clearstatcache();
        throw new RuntimeException((file_exists($fullPath) ? 'Unable to open file: ' : 'File not found: ') . $label);
    }

    /**
     * Write beside the target and activate the finished file with a rename.
     *
     * @param string $target Canonical path from PathPolicy::resolve()
     * @param callable(resource): void $write
     */
    public static function replace(string $target, callable $write, int $mode = 0600, ?callable $activate = null): bool
    {
        $directory = dirname($target);
        $name = self::name($target);
        $temporary = '.extplorer-write-' . bin2hex(random_bytes(16));
        // Create the file inside the anchored folder; opening by path alone could create it elsewhere.
        $created = self::within($directory, static fn(): bool => @touch('./' . $temporary) && chmod('./' . $temporary, $mode | 0600));
        if (!$created) throw new RuntimeException('Unable to create write staging file.');
        $output = null;
        $activated = false;
        try {
            $output = self::open($directory . DIRECTORY_SEPARATOR . $temporary, $name, 'r+b');
            $write($output);
            $size = ftell($output);
            fclose($output);
            $output = null;
            $publish = static fn(): bool => self::within($directory, static fn(): bool => rename('./' . $temporary, './' . $name));
            if ($activate === null) return $activated = $publish();
            if ($size === false) throw new RuntimeException('Unable to verify write size.');
            return $activated = $activate($size, $publish);
        } finally {
            if (is_resource($output)) fclose($output);
            if (!$activated) {
                try { self::within($directory, static fn(): bool => @unlink('./' . $temporary)); } catch (\Throwable) {}
            }
        }
    }

    /** Permissions for a replacement: those of the current file, or the default for new files. */
    public static function modeFor(string $target): int
    {
        $permissions = is_file($target) ? fileperms($target) : false;
        return $permissions === false ? 0666 & ~umask() : $permissions & 0777;
    }

    /** Create a folder and its missing parents. */
    public static function makeDirectory(string $fullPath): bool
    {
        $parent = dirname($fullPath);
        if (!is_dir($parent) && !self::makeDirectory($parent)) return false;
        $name = self::name($fullPath);
        return self::within($parent, static fn(): bool => mkdir('./' . $name, 0755) || is_dir('./' . $name));
    }
}
