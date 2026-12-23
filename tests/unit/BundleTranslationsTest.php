<?php

namespace Tests\Unit;

use App\Services\BundleTranslations;
use CodeIgniter\Test\CIUnitTestCase;

final class BundleTranslationsTest extends CIUnitTestCase
{
    public function testNumbersSelectTheWordFormOfTheLanguage(): void
    {
        $days = static fn(string $locale, int $days): string => (new BundleTranslations($locale))->get('share_expiry_in_days', ['days' => $days]);
        $this->assertSame(['za 1 deň', 'za 3 dni', 'za 5 dní'], [$days('sk', 1), $days('sk', 3), $days('sk', 5)]);
        $this->assertSame(['in 1 Tag', 'in 2 Tagen'], [$days('de', 1), $days('de', 2)]);
        $this->assertSame(['dans 0 jour', 'dans 2 jours'], [$days('fr', 0), $days('fr', 2)]);
    }
}
