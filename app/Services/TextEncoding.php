<?php

namespace App\Services;

/** Turns the bytes of a file into text for the editor and back without losing any. */
final class TextEncoding
{
    public const BINARY = 'binary';
    /** What the editor can save. The first one that reproduces every byte is used. */
    public const EDITABLE = ['UTF-8', 'UTF-16LE', 'UTF-16BE', 'Windows-1252', 'ISO-8859-1'];
    /** Bytes of a binary file that are shown */
    public const SHOWN_BYTES = 65536;

    private const MARKS = ['UTF-16LE' => "\xFF\xFE", 'UTF-16BE' => "\xFE\xFF"];

    /** @return array{content: string, encoding: string} Binary data becomes a table of its first bytes, which must not be saved */
    public static function decode(string $bytes): array
    {
        if (self::isPlainText($bytes)) return ['content' => $bytes, 'encoding' => 'UTF-8'];
        foreach (self::MARKS as $encoding => $mark) {
            if (!str_starts_with($bytes, $mark)) continue;
            $text = mb_convert_encoding(substr($bytes, 2), 'UTF-8', $encoding);
            if (!str_contains($text, "\0") && self::encode($text, $encoding) === $bytes) return ['content' => $text, 'encoding' => $encoding];
        }
        // Text has no control characters besides tab, line and page breaks and escape sequences.
        if (preg_match('/[\x00-\x08\x0E-\x1A\x1C-\x1F]/', $bytes) === 0) {
            foreach (['Windows-1252', 'ISO-8859-1'] as $encoding) {
                $text = mb_convert_encoding($bytes, 'UTF-8', $encoding);
                if (self::encode($text, $encoding) === $bytes) return ['content' => $text, 'encoding' => $encoding];
            }
        }
        return ['content' => self::table(substr($bytes, 0, self::SHOWN_BYTES)), 'encoding' => self::BINARY];
    }

    public static function isPlainText(string $bytes): bool
    {
        return !str_contains($bytes, "\0") && mb_check_encoding($bytes, 'UTF-8');
    }

    /** @return string|null Null when the encoding lacks a character of the text */
    public static function encode(string $text, string $encoding): ?string
    {
        if ($encoding === 'UTF-8') return $text;
        $bytes = mb_convert_encoding($text, $encoding, 'UTF-8');
        return mb_convert_encoding($bytes, 'UTF-8', $encoding) === $text ? (self::MARKS[$encoding] ?? '') . $bytes : null;
    }

    /** Position, hexadecimal values and readable characters, 16 bytes to a line */
    private static function table(string $bytes): string
    {
        $lines = [];
        foreach (str_split($bytes, 16) as $row => $part) {
            $lines[] = sprintf('%08x  %-48s %s', $row * 16, rtrim(chunk_split(bin2hex($part), 2, ' ')), preg_replace('/[^\x20-\x7E]/', '.', $part));
        }
        return implode("\n", $lines);
    }
}
