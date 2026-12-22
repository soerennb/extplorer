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
        yield 'no match' => ['vertrage', 'Verträge.pdf', false];
        yield 'other encoding' => ['REPORT', "report-\xE4.txt", true];
    }

    #[DataProvider('names')]
    public function testComparesNamesRegardlessOfCase(string $query, string $name, bool $expected): void
    {
        $this->assertSame($expected, (new NameMatcher($query))->matches($name));
    }
}
