<?php

declare(strict_types=1);

namespace App\Services\VFS;

/** Wire operations on absolute, already normalized remote paths. */
interface FtpTransport
{
    /** @return list<string>|null Raw LIST lines, or null when the server refuses the listing. */
    public function listLines(string $path): ?array;

    /** @param resource $target */
    public function download(string $path, $target, int $limit): void;

    /** @param resource $source Seekable stream, read from its beginning. */
    public function upload(string $path, $source): bool;

    public function rename(string $from, string $to): bool;

    public function delete(string $path): bool;

    public function createDirectory(string $path): bool;

    public function removeDirectory(string $path): bool;

    public function chmod(string $path, int $mode): bool;
}
