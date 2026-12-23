<?php

namespace App\Services\VFS;

use Normalizer;

/**
 * Finds text in file names regardless of case and accents. Every word of the query must occur, in any order.
 * A query with * or ? describes the whole name, such as *.pdf.
 */
final class NameMatcher
{
    /** @var list<string> */
    private array $words;
    private ?string $pattern = null;

    public function __construct(string $query)
    {
        $query = self::fold(trim($query));
        $this->words = preg_split('/\s+/', $query, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        if (strpbrk($query, '*?') !== false) {
            $this->pattern = '/\A' . strtr(preg_quote($query, '/'), ['\\*' => '.*', '\\?' => '.']) . '\z/s'
                . (mb_check_encoding($query, 'UTF-8') ? 'u' : '');
        }
    }

    public function matches(string $name): bool
    {
        $name = self::fold($name);
        // Names in another encoding cannot be matched as UTF-8; preg_match reports that as false.
        if ($this->pattern !== null) return preg_match($this->pattern, $name) === 1;
        foreach ($this->words as $word) {
            if (!str_contains($name, $word)) return false;
        }
        return $this->words !== [];
    }

    private static function fold(string $text): string
    {
        // Names in another encoding are compared byte by byte.
        if (!mb_check_encoding($text, 'UTF-8')) return strtolower($text);
        // Decomposed text keeps accents as separate characters, which are left out.
        $plain = preg_replace('/\p{Mn}+/u', '', Normalizer::normalize($text, Normalizer::FORM_D) ?: $text) ?? $text;
        return str_replace('ß', 'ss', mb_strtolower($plain, 'UTF-8'));
    }
}
