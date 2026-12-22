<?php

namespace App\Services\VFS;

use Normalizer;

/** Finds text in file names regardless of case. macOS stores "ü" as two characters, so both forms are compared as one. */
final class NameMatcher
{
    private string $needle;

    public function __construct(string $query)
    {
        $this->needle = self::fold($query);
    }

    public function matches(string $name): bool
    {
        return str_contains(self::fold($name), $this->needle);
    }

    private static function fold(string $text): string
    {
        // Names in another encoding are compared byte by byte.
        if (!mb_check_encoding($text, 'UTF-8')) return strtolower($text);
        return mb_strtolower(Normalizer::normalize($text) ?: $text, 'UTF-8');
    }
}
