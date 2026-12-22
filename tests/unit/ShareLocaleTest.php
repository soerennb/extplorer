<?php

namespace Tests\Unit;

use App\Controllers\ShareController;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;

final class ShareLocaleTest extends CIUnitTestCase
{
    public static function languages(): iterable
    {
        yield 'region' => ['de-DE,de;q=0.9,en;q=0.8', 'de'];
        yield 'quality' => ['en;q=0.5,fr;q=0.9', 'fr'];
        yield 'unsupported' => ['ja', 'en'];
        yield 'missing' => ['', 'en'];
    }

    #[DataProvider('languages')]
    public function testSharePagesUseTheBrowserLanguage(string $header, string $expected): void
    {
        // The negotiator is a shared service bound to the first request it saw.
        Services::resetSingle('negotiator');
        $request = Services::request(null, false);
        $request->setHeader('Accept-Language', $header);
        $controller = new ShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        $this->assertSame($expected, self::getPrivateMethodInvoker($controller, 'detectLocale')(['en', 'de', 'fr', 'sk']));
    }
}
