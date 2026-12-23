<?php

namespace Tests\Unit;

use App\Services\VFS\NameMatcher;
use CodeIgniter\Test\CIUnitTestCase;
use PHPUnit\Framework\Attributes\DataProvider;

final class NameMatcherTest extends CIUnitTestCase
{
    public static function names(): iterable
    {
        yield 'upper case umlaut' => ['VERTRÄGE', 'Verträge 2026.pdf', true];
        yield 'decomposed name' => ['verträge', "Vertra\u{0308}ge.pdf", true];
        yield 'decomposed query' => ["Vertra\u{0308}ge", 'verträge.pdf', true];
        yield 'cyrillic' => ['ДОГОВОР', 'договор.txt', true];
        yield 'without accents' => ['vertrage', 'Verträge.pdf', true];
        yield 'sharp s' => ['strasse', 'Hauptstraße.txt', true];
        yield 'words in any order' => ['2026 rechnung', 'Rechnung-12_2026.pdf', true];
        yield 'one word missing' => ['rechnung 2025', 'Rechnung-12_2026.pdf', false];
        yield 'file type' => ['*.pdf', 'Rechnung.PDF', true];
        yield 'file type at the end only' => ['*.pdf', 'Rechnung.pdf.txt', false];
        yield 'single character' => ['foto-?.jpg', 'Foto-ä.jpg', true];
        yield 'special characters' => ['a+b (1)*', 'A+B (1).txt', true];
        yield 'only spaces' => ['  ', 'a b', false];
        yield 'no match' => ['vertrug', 'Verträge.pdf', false];
        yield 'other encoding' => ['REPORT', "report-\xE4.txt", true];
    }

    #[DataProvider('names')]
    public function testComparesNamesRegardlessOfCase(string $query, string $name, bool $expected): void
    {
        $this->assertSame($expected, (new NameMatcher($query))->matches($name));
    }
}
