<?php

namespace Tests\Unit;

use App\Controllers\ProfileController;
use App\Models\UserModel;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use OTPHP\TOTP;

class ProfileControllerSecurityTest extends CIUnitTestCase
{
    private string $usersFile;
    private ?string $backup = null;

    protected function setUp(): void
    {
        parent::setUp();
        $this->usersFile = config('Storage')->state . '/users.php';
        $this->backup = is_file($this->usersFile) ? file_get_contents($this->usersFile) : null;

        (new UserModel())->saveUsers([[
            'username' => 'alice',
            'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT),
            'role' => 'user',
            'home_dir' => '/',
            'groups' => [],
            '2fa_enabled' => false,
            '2fa_secret' => null,
            'recovery_codes' => [],
        ]]);
        session()->set(['username' => 'alice', 'connection' => ['mode' => 'local']]);
    }

    protected function tearDown(): void
    {
        if ($this->backup === null) {
            @unlink($this->usersFile);
        } else {
            file_put_contents($this->usersFile, $this->backup);
        }
        session()->destroy();
        parent::tearDown();
    }

    public function testTwoFactorEnableRequiresStepUp(): void
    {
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        // Confirmed before the code of the new device is shown, so that it cannot run out meanwhile.
        $this->assertSame(428, $controller->setup2fa()->getStatusCode());
        $this->assertNull(session('pending_2fa'));
        Services::resetSingle('response');
        $controller->initController(Services::request(), Services::response(), Services::logger());
        $pending = ['secret' => (new \App\Services\TwoFactorService())->generateSecret(), 'expires_at' => time() + 300];
        session()->set('pending_2fa', $pending);
        Services::request()->setBody(json_encode(['code' => TOTP::create($pending['secret'])->now()]));

        $response = $controller->enable2fa();

        $this->assertSame(428, $response->getStatusCode());
        $this->assertSame('two-factor.enable', json_decode($response->getBody(), true)['action'] ?? null);
        $this->assertEmpty((new UserModel())->getUser('alice')['2fa_enabled']);
        $this->assertNotNull(session('pending_2fa'));
    }

    public function testTwoFactorEnableUsesServerPendingSecret(): void
    {
        $this->grantStepUp();
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());

        $setup = json_decode($controller->setup2fa()->getBody(), true);
        $pending = session('pending_2fa');
        $this->assertIsArray($pending);
        $this->assertSame($setup['secret'], $pending['secret']);

        $code = TOTP::create($pending['secret'])->now();
        Services::request()->setBody(json_encode([
            'secret' => 'attacker-controlled-secret',
            'code' => $code,
        ]));
        $response = $controller->enable2fa();

        $this->assertSame(200, $response->getStatusCode());
        $this->assertSame($pending['secret'], (new UserModel())->get2faSecret('alice'));
        $this->assertNull(session('pending_2fa'));
    }

    public function testNewRecoveryCodesReplaceTheUnusedOnes(): void
    {
        $model = new UserModel();
        $model->updateUser('alice', ['2fa_secret' => 'JBSWY3DPEHPK3PXP', '2fa_enabled' => true, 'recovery_codes' => ['old-code']]);
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        $this->assertSame(428, $controller->renewRecoveryCodes()->getStatusCode());
        $this->assertSame(['old-code'], $model->getRecoveryCodes('alice'));

        $this->grantStepUp();
        $version = (int)$model->getUser('alice')['auth_version'];
        session()->set(['auth_version' => $version, 'step_up_grant' => ['auth_version' => $version] + session('step_up_grant')]);
        Services::resetSingle('response');
        $controller->initController(Services::request(), Services::response(), Services::logger());
        $codes = json_decode($controller->renewRecoveryCodes()->getBody(), true)['recovery_codes'];
        $this->assertSame($codes, $model->getRecoveryCodes('alice'));
        $this->assertNotContains('old-code', $codes);
        $this->assertSame((int)$model->getUser('alice')['auth_version'], session('auth_version'));
    }

    public function testTwoFactorEnableFailsWithoutUnexpiredPendingSecret(): void
    {
        $this->grantStepUp();
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        Services::request()->setBody(json_encode(['code' => '123456']));

        $response = $controller->enable2fa();
        $this->assertSame(400, $response->getStatusCode());
        $this->assertFalse((bool)(new UserModel())->getUser('alice')['2fa_enabled']);
    }

    public function testWrongCurrentPasswordReturnsStableSafeError(): void
    {
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        Services::request()->setBody(json_encode([
            'old_password' => 'wrong-password',
            'password' => 'New-strong-password!2026',
        ]));

        $response = $controller->updatePassword();
        $payload = json_decode($response->getBody(), true);

        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('current_password_incorrect', $payload['error']);
        $this->assertSame('Current password is incorrect.', $payload['messages']['error']);
        $this->assertTrue(password_verify('correct-password', (new UserModel())->getUser('alice')['password_hash']));
    }

    public function testTheEmailAddressIsValidatedAndDoesNotEndSessions(): void
    {
        $save = static function (mixed $email): array {
            $request = Services::request(null, false);
            $request->setBody(json_encode(['email' => $email]));
            $controller = new ProfileController();
            $controller->initController($request, Services::response(null, false), Services::logger());
            $response = $controller->updateEmail();
            return [$response->getStatusCode(), json_decode($response->getBody(), true)];
        };
        $version = (new UserModel())->getUser('alice')['auth_version'];
        $this->assertSame('alice@example.test', $save(' alice@example.test ')[1]['email']);
        foreach (['not an address', "a@example.test\r\nBcc: b@example.test", ['a@example.test'], null] as $invalid) {
            [$status, $body] = $save($invalid);
            $this->assertSame([400, 'transfer_invalid_email'], [$status, $body['message_key']]);
        }
        $user = (new UserModel())->getUser('alice');
        $this->assertSame(['alice@example.test', $version], [$user['email'], $user['auth_version']]);
        $this->assertSame('', $save('')[1]['email']);
        session()->set('connection', ['mode' => 'ftp']);
        $this->assertSame(403, $save('other@example.test')[0]);
    }

    public function testTheLanguageIsStoredOnTheAccountWithoutEndingSessions(): void
    {
        $save = static function (mixed $locale): int {
            $request = Services::request(null, false);
            $request->setBody(json_encode(['locale' => $locale]));
            $controller = new ProfileController();
            $controller->initController($request, Services::response(null, false), Services::logger());
            return $controller->updateLocale()->getStatusCode();
        };
        $version = (new UserModel())->getUser('alice')['auth_version'];
        $this->assertSame('', \App\Services\SessionAccount::locale());
        $this->assertSame(200, $save('sk'));
        foreach (['xx', '', null, ['de'], '../en'] as $invalid) $this->assertSame(422, $save($invalid));
        $this->assertSame(['sk', $version], [\App\Services\SessionAccount::locale(), (new UserModel())->getUser('alice')['auth_version']]);
        session()->set('connection', ['mode' => 'ftp']);
        $this->assertSame([403, ''], [$save('de'), \App\Services\SessionAccount::locale()]);
    }

    public function testTheCurrentPasswordIsNotAcceptedAsTheNewOne(): void
    {
        (new UserModel())->updateUser('alice', ['password' => 'Same-Password!2026', 'must_change_password' => true]);
        session()->set('force_password_change', true);
        Services::request()->setBody(json_encode(['password' => 'Same-Password!2026', 'old_password' => 'Same-Password!2026']));
        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        $response = $controller->updatePassword();
        $this->assertSame([400, 'error_password_unchanged'], [$response->getStatusCode(), json_decode($response->getBody(), true)['message_key']]);
        $this->assertTrue(session('force_password_change'));
    }

    public function testSuccessfulPasswordUpdateClearsForcedChangeState(): void
    {
        $model = new UserModel();
        $model->updateUser('alice', ['must_change_password' => true]);
        session()->set(['force_password_change' => true, 'auth_version' => 1]);
        session()->set('step_up_grant', [
            'token_hash' => str_repeat('a', 64),
            'username' => 'alice',
            'auth_version' => 1,
            'issued_at' => time(),
            'expires_at' => time() + 600,
        ]);

        $controller = new ProfileController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        Services::request()->setBody(json_encode([
            'old_password' => 'correct-password',
            'password' => 'New-strong-password!2026',
        ]));

        $response = $controller->updatePassword();
        $user = (new UserModel())->getUser('alice');

        $this->assertSame(200, $response->getStatusCode());
        $this->assertFalse($user['must_change_password']);
        $this->assertSame(2, $user['auth_version']);
        $this->assertTrue(password_verify('New-strong-password!2026', $user['password_hash']));
        $this->assertNull(session('force_password_change'));
        $this->assertSame(2, session('auth_version'));
        $this->assertNull(session('step_up_grant'));
    }

    private function grantStepUp(): void
    {
        session()->set(['isLoggedIn' => true, 'auth_version' => 1]);
        session()->set('step_up_grant', [
            'token_hash' => hash('sha256', str_repeat('b', 64)),
            'username' => 'alice',
            'auth_version' => 1,
            'issued_at' => time(),
            'expires_at' => time() + 600,
        ]);
        Services::request()->setHeader('X-Extplorer-Step-Up', str_repeat('b', 64));
    }
}
