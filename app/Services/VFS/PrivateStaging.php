<?php

declare(strict_types=1);

namespace App\Services\VFS;

use App\Services\ResourcePolicy;
use RuntimeException;

/**
 * Private copies of managed files for libraries that accept only file names.
 *
 * Such libraries open the name again later, when another process may have
 * replaced its folder with a symbolic link. Copies in the runtime directory are
 * out of reach of anyone who can only change the managed storage.
 */
final class PrivateStaging
{
    public readonly string $directory;

    public function __construct(private readonly ResourcePolicy $policy = new ResourcePolicy())
    {
        $runtime = config('Storage')->runtime;
        if (!is_dir($runtime) && !mkdir($runtime, 0700, true) && !is_dir($runtime)) {
            throw new RuntimeException('Unable to create the staging directory.');
        }
        $this->directory = $runtime . '/.extplorer-staging-' . bin2hex(random_bytes(16));
        if (!mkdir($this->directory, 0700)) throw new RuntimeException('Unable to create the staging directory.');
        // Destructors do not run after a fatal error or an exceeded time limit.
        $directory = $this->directory;
        register_shutdown_function(static function () use ($directory): void { self::remove($directory); });
    }

    public function __destruct()
    {
        self::remove($this->directory);
    }

    /** @param string|null $name Path below the staging directory; its folder must exist */
    public function add(IFileSystem $fs, string $path, ?string $name = null, ?int $maxBytes = null): string
    {
        $copy = $this->directory . '/' . ($name ?? bin2hex(random_bytes(16)));
        $source = $fs->openReadStream($path);
        $target = null;
        try {
            $target = fopen($copy, 'xb');
            if ($target === false) throw new RuntimeException('Unable to create a staging file.');
            $this->policy->copyStream($source, $target, $maxBytes);
        } finally {
            if (is_resource($target)) fclose($target);
            // Archives record the modification time and permissions of the file they are given.
            $status = is_resource($source) ? fstat($source) : false;
            if (is_resource($source)) fclose($source);
        }
        if ($status !== false && ($status['mode'] & 0170000) === 0100000) {
            chmod($copy, ($status['mode'] & 0777) | 0600);
            touch($copy, $status['mtime']);
        }
        return $copy;
    }

    private static function remove(string $path): void
    {
        if (!is_dir($path) || is_link($path)) return;
        foreach (scandir($path) ?: [] as $entry) {
            if ($entry === '.' || $entry === '..') continue;
            $child = $path . '/' . $entry;
            if (is_dir($child) && !is_link($child)) self::remove($child);
            else @unlink($child);
        }
        @rmdir($path);
    }
}
