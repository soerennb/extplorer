<?php

namespace Tests\Unit;

use App\Controllers\Login;
use Config\Services;
use CodeIgniter\Test\CIUnitTestCase;

class LoginSecurityTest extends CIUnitTestCase
{
    private function callPrivate(object $obj, string $method, array $args = [])
    {
        $ref = new \ReflectionClass($obj);
        $m = $ref->getMethod($method);
        $m->setAccessible(true);
        return $m->invokeArgs($obj, $args);
    }

    public function testOnlyFailedAttemptsCountAgainstAnAddress(): void
    {
        $controller = new Login();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        $throttler = Services::throttler(false);
        $key = $this->callPrivate($controller, 'addressKey');
        $throttler->remove($key);
        try {
            for ($attempt = 0; $attempt < 12; $attempt++) {
                $this->assertTrue($throttler->check($key, 5, 60));
                $this->callPrivate($controller, 'forgiveAttempt');
            }
            for ($attempt = 0; $attempt < 5; $attempt++) $this->assertTrue($throttler->check($key, 5, 60));
            $this->assertFalse($throttler->check($key, 5, 60));
        } finally {
            $throttler->remove($key);
        }
    }

    public function testSafeReturnPathAllowsInternalRelativePath(): void
    {
        $controller = new Login();

        $this->assertSame('/api/ls?path=%2Fdocs', $this->callPrivate($controller, 'safeReturnPath', ['/api/ls?path=%2Fdocs']));
        // Paths containing the letter "r" were previously discarded.
        $this->assertSame('/admin?tab=users', $this->callPrivate($controller, 'safeReturnPath', ['/admin?tab=users']));
        $this->assertSame('/?password_change_required=1', $this->callPrivate($controller, 'safeReturnPath', ['/?password_change_required=1']));
    }

    public function testSafeReturnPathBlocksExternalAndHeaderInjectionTargets(): void
    {
        $controller = new Login();

        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['https://evil.example']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['//evil.example']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['\\\\evil.example\\share']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['/%5cevil.example']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['/%2f%2fevil.example']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ['/%252f%252fevil.example']));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ["/app\nLocation: https://evil.example"]));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ["/app\rLocation: https://evil.example"]));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ["/\t/evil.example"]));
        $this->assertSame('/', $this->callPrivate($controller, 'safeReturnPath', ["/\x00/evil.example"]));
    }

    public function testPreferredLoginLocaleUsesBrowserLanguageBaseMatch(): void
    {
        $controller = new Login();
        $request = Services::request();
        $request->setHeader('Accept-Language', 'de-DE,de;q=0.9,en;q=0.2');
        $controller->initController($request, Services::response(), Services::logger());

        $this->assertSame('de', $this->callPrivate($controller, 'preferredLoginLocale'));
    }

    public function testPreferredLoginLocaleFallsBackToEnglish(): void
    {
        $controller = new Login();
        $request = Services::request();
        $request->setHeader('Accept-Language', 'es-ES,es;q=0.9');
        $controller->initController($request, Services::response(), Services::logger());

        $this->assertSame('en', $this->callPrivate($controller, 'preferredLoginLocale'));
    }

    public function testLoginTranslationsUseSelectedLocaleWithEnglishFallback(): void
    {
        $controller = new Login();
        $messages = $this->callPrivate($controller, 'loginTranslations', ['de']);

        $this->assertSame('Anmelden', $messages['login_submit']);
        $this->assertSame('eXtplorer 3', $messages['app_name']);
    }
}
