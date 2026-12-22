<?php

namespace Tests\Unit;

use App\Controllers\Login;
use App\Models\UserModel;
use App\Services\LogService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use OTPHP\TOTP;
use Tests\Support\StorageSandbox;

final class SecondFactorStepTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private const SECRET = 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP';

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        $model = new UserModel();
        $model->saveUsers([['username' => 'alice', 'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT),
            'role' => 'user', 'home_dir' => '/alice', 'auth_version' => 1]]);
        $model->updateUser('alice', ['2fa_secret' => self::SECRET, '2fa_enabled' => true, 'recovery_codes' => ['abcdef0123']]);
        Services::injectMock('throttler', new class { public function check(): bool { return true; } });
    }

    protected function tearDown(): void
    {
        service('superglobals')->setPostArray([]);
        session()->destroy();
        Services::reset();
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testCodeIsAskedInItsOwnStepWithoutKeepingThePassword(): void
    {
        $this->submit('auth', ['username' => 'alice', 'password' => 'correct-password', 'remember_me' => '1', 'return' => '/?path=Home']);
        $this->assertNotTrue(session('isLoggedIn'));
        $this->assertStringNotContainsString('correct-password', serialize($_SESSION));

        $this->submit('verify', ['2fa_code' => '000000x']);
        $this->assertNotTrue(session('isLoggedIn'));
        $this->assertSame('Wrong two-factor code', LogService::getLogs()[0]['details'] ?? null);

        $response = $this->submit('verify', ['2fa_code' => chunk_split(TOTP::create(self::SECRET)->now(), 3, ' ')]);
        $this->assertTrue(session('isLoggedIn'));
        $this->assertNull(session('login_second_step'));
        $this->assertStringEndsWith('/?path=Home', $response->getHeaderLine('Location'));
    }

    public function testRecoveryCodeSignsInOnce(): void
    {
        foreach ([true, false] as $works) {
            session()->remove('isLoggedIn');
            $this->submit('auth', ['username' => 'alice', 'password' => 'correct-password']);
            $this->submit('verify', ['2fa_code' => 'abcdef0123', 'recovery' => '1']);
            $this->assertSame($works, session('isLoggedIn') === true);
        }
    }

    public function testTheStepEndsAfterWrongCodesAndAccountChanges(): void
    {
        $code = static fn(): array => ['2fa_code' => TOTP::create(self::SECRET)->now()];
        $this->submit('auth', ['username' => 'alice', 'password' => 'wrong-password']);
        $this->submit('verify', $code());
        $this->assertNotTrue(session('isLoggedIn'), 'The code alone must not sign in.');

        $this->submit('auth', ['username' => 'alice', 'password' => 'correct-password']);
        for ($attempt = 0; $attempt < 5; $attempt++) $this->submit('verify', ['2fa_code' => 'wrong']);
        $this->submit('verify', $code());
        $this->assertNotTrue(session('isLoggedIn'));

        $this->submit('auth', ['username' => 'alice', 'password' => 'correct-password']);
        (new UserModel())->updateUser('alice', ['password' => 'another-password']);
        $this->submit('verify', $code());
        $this->assertNotTrue(session('isLoggedIn'));

        $this->submit('auth', ['username' => 'alice', 'password' => 'another-password']);
        session()->set('login_second_step', ['expires_at' => time() - 1] + session('login_second_step'));
        $this->submit('verify', $code());
        $this->assertNotTrue(session('isLoggedIn'));
    }

    private function submit(string $method, array $post)
    {
        $request = Services::incomingrequest(null, false);
        $request->setGlobal('post', ['mode' => 'local'] + $post);
        Services::injectMock('request', $request);
        $controller = new Login();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->$method();
    }
}
