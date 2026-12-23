<?php

namespace App\Services;

use Exception;
use ZipArchive;

/** Reads what an archive contains without unpacking it. */
final class ArchiveContents
{
    /** Enough to recognize an archive; the numbers cover all of it. */
    public const SHOWN = 500;

    private const BLOCK = 512;
    /** Names and attributes in a tar are short; more would only fill the memory. */
    private const MAX_NAME_RECORD = 65536;

    private OperationBudget $budget;

    public function __construct(private ResourcePolicy $policy = new ResourcePolicy())
    {
        $this->budget = $policy->startOperation();
    }

    /**
     * @param string $file Absolute path
     * @param string $name Path to name in messages
     * @return array{files: int, bytes: int, items: list<array{name: string, size: int|null}>} Folders have no size and are only listed when they are empty
     */
    public function read(string $file, string $name): array
    {
        $entries = match (true) {
            str_ends_with(strtolower($file), '.zip') => $this->zip($file, $name),
            str_ends_with(strtolower($file), '.tar') => $this->tar($file, $name),
            str_ends_with(strtolower($file), '.tar.gz') => $this->tar('compress.zlib://' . $file, $name),
            default => throw new Exception("Failed to open or unsupported archive: $name"),
        };

        $sizes = [];
        $parents = [];
        $count = $bytes = 0;
        foreach ($entries as [$path, $size]) {
            $this->budget->tick();
            $bytes += $size ?? 0;
            if (++$count > $this->policy->maxArchiveEntries() || $bytes > $this->policy->maxArchiveBytes()) {
                throw new Exception('Archive exceeds the configured safety limits.');
            }
            $path = trim(preg_replace('#\A(?:\./)+#', '', str_replace('\\', '/', mb_scrub($path))), '/');
            if ($path === '' || $path === '.') continue;
            $sizes[$path] = $size;
            $parent = strrpos($path, '/');
            if ($parent !== false) $parents[substr($path, 0, $parent)] = true;
        }
        $sizes = array_filter($sizes, static fn(?int $size, string|int $path): bool => $size !== null || !isset($parents[$path]), ARRAY_FILTER_USE_BOTH);
        uksort($sizes, static fn(string|int $a, string|int $b): int => strnatcasecmp((string)$a, (string)$b));

        $items = [];
        foreach (array_slice($sizes, 0, self::SHOWN, true) as $path => $size) $items[] = ['name' => $path . ($size === null ? '/' : ''), 'size' => $size];
        return ['files' => count(array_filter($sizes, 'is_int')), 'bytes' => $bytes, 'items' => $items];
    }

    /** @return iterable<array{string, int|null}> */
    private function zip(string $file, string $name): iterable
    {
        $zip = new ZipArchive();
        if ($zip->open($file, ZipArchive::RDONLY) !== true) throw new Exception("Failed to open archive: $name");
        try {
            for ($index = 0; $index < $zip->numFiles; $index++) {
                $entry = $zip->statIndex($index);
                if ($entry === false) throw new Exception('Archive contains an invalid entry.');
                yield [$entry['name'], str_ends_with(str_replace('\\', '/', $entry['name']), '/') ? null : max(0, (int)$entry['size'])];
            }
        } finally {
            $zip->close();
        }
    }

    /**
     * Reads only the headers, because PharData would unpack a compressed tar to disk first.
     *
     * @return iterable<array{string, int|null}>
     */
    private function tar(string $file, string $name): iterable
    {
        $stream = @fopen($file, 'rb');
        if ($stream === false) throw new Exception("Failed to open archive: $name");
        try {
            $longName = null;
            while (($header = (string)@stream_get_contents($stream, self::BLOCK)) !== '' && trim($header, "\0") !== '') {
                $this->budget->tick();
                $size = self::isHeader($header) ? self::number(substr($header, 124, 12)) : -1;
                if ($size < 0) throw new Exception("Failed to open archive: $name");
                if ($size > $this->policy->maxArchiveBytes()) throw new Exception('Archive exceeds the configured safety limits.');
                $type = $header[156];
                $padded = intdiv($size + self::BLOCK - 1, self::BLOCK) * self::BLOCK;

                if (in_array($type, ['L', 'x'], true) && $size <= self::MAX_NAME_RECORD) {
                    $record = substr((string)@stream_get_contents($stream, $padded), 0, $size);
                    $longName = $type === 'L' ? rtrim($record, "\0") : (self::paxPath($record) ?? $longName);
                    continue;
                }
                if (!in_array($type, ['L', 'K', 'x', 'g'], true)) {
                    $prefix = str_starts_with(substr($header, 257, 6), "ustar\0") ? rtrim(substr($header, 345, 155), "\0") : '';
                    $path = $longName ?? ($prefix === '' ? '' : $prefix . '/') . strstr(substr($header, 0, 100) . "\0", "\0", true);
                    $longName = null;
                    yield [$path, $type === '5' || str_ends_with($path, '/') ? null : $size];
                }
                $this->skip($stream, $padded);
            }
        } finally {
            fclose($stream);
        }
    }

    /** @param resource $stream */
    private function skip($stream, int $bytes): void
    {
        while ($bytes > 0) {
            $this->budget->tick();
            $step = min($bytes, 8 * 1024 * 1024);
            if (@fseek($stream, $step, SEEK_CUR) !== 0) return;
            $bytes -= $step;
        }
    }

    private static function isHeader(string $header): bool
    {
        if (strlen($header) !== self::BLOCK) return false;
        $sum = array_sum(unpack('C*', substr_replace($header, '        ', 148, 8)) ?: []);
        return $sum === self::number(substr($header, 148, 8));
    }

    /** Octal digits, or a binary number for files from 8 GB on */
    private static function number(string $field): int
    {
        if (ord($field[0]) === 0x80) return unpack('J', substr($field, -8))[1];
        $digits = trim($field, " \0");
        return preg_match('/\A[0-7]*\z/', $digits) === 1 ? (int)octdec($digits) : -1;
    }

    private static function paxPath(string $record): ?string
    {
        for ($offset = 0; preg_match('/\G(\d{1,6}) /', $record, $match, 0, $offset) === 1 && (int)$match[1] > 0; $offset += (int)$match[1]) {
            $line = substr($record, $offset + strlen($match[0]), (int)$match[1] - strlen($match[0]) - 1);
            if (str_starts_with($line, 'path=')) return substr($line, 5);
        }
        return null;
    }
}
