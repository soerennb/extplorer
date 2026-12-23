<?php

namespace Tests\Unit;

use App\Controllers\UserAdminController;
use App\Models\UserModel;
use App\Services\AdminDelegationPolicy;
use App\Services\AuthorizationState;
use App\Services\LogService;
use App\Services\StepUpAuthenticationService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

final class AdminDelegationControllerTest extends CIUnitTestCase
{
    public function testEveryAdministrationMutationUsesTheDelegationBoundary(): void
    {
        $sandbox = new StorageSandbox();
        $logProperty = new \ReflectionProperty(LogService::class, 'filePath');
        $oldLogPath = $logProperty->getValue();
        $logProperty->setValue(null, null);
        try {
            $model = new UserModel();
            $model->saveRoles(['admin' => ['*'], 'manager' => ['read', 'admin_users'], 'settings' => ['read', 'admin_settings']]);
            $model->saveUsers([
                ['username' => 'manager', 'role' => 'manager', 'groups' => [], 'home_dir' => '/team',
                    'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT), 'auth_version' => 1],
                ['username' => 'settings', 'role' => 'settings', 'groups' => [], 'home_dir' => '/team/settings', 'auth_version' => 1],
            ]);
            session()->set(['username' => 'manager', 'permissions' => ['read', 'admin_users'], 'isLoggedIn' => true, 'auth_version' => 1]);
            Services::request()->setHeader('X-Extplorer-Step-Up', (new StepUpAuthenticationService())->issue('user.create', 'correct-password'));
            $policy = new AdminDelegationPolicy();
            $this->assertSame(['manager' => true, 'settings' => false, 'nobody' => false], $policy->mayActForEach('manager', ['manager', 'settings', 'nobody']));
            $this->assertFalse($policy->mayActFor('settings', 'manager'));
            $before = (new AuthorizationState())->snapshot();
            foreach ([
                ['create', [], ['username' => 'new-admin', 'password' => 'Replacement!2026', 'role' => 'admin', 'home_dir' => '/team/new']],
                ['update', ['settings'], ['password' => 'Replacement!2026']],
                ['delete', ['settings'], []],
                ['resetTwoFactor', ['settings'], []],
                ['saveRole', [], ['name' => 'escalated', 'permissions' => ['read', 'admin_settings']]],
                ['saveGroup', [], ['name' => 'escalated', 'roles' => ['settings']]],
            ] as [$method, $arguments, $body]) {
                Services::resetSingle('response');
                Services::request()->setBody(json_encode((object)$body, JSON_THROW_ON_ERROR));
                $controller = new UserAdminController();
                $controller->initController(Services::request(), Services::response(), Services::logger());
                $response = $controller->$method(...$arguments);
                $this->assertSame(403, $response->getStatusCode(), $method);
                $this->assertSame('admin_delegation_denied', json_decode($response->getBody(), true)['error']);
                $this->assertSame($before, (new AuthorizationState())->snapshot());
            }
        } finally {
            session()->destroy();
            $logProperty->setValue(null, $oldLogPath);
            $sandbox->close();
        }
    }

    public function testLinksWhoseOwnerMayNoLongerShareAreCountedAndCanBeStopped(): void
    {
        $sandbox = new StorageSandbox();
        $logProperty = new \ReflectionProperty(LogService::class, 'filePath');
        $oldLogPath = $logProperty->getValue();
        $logProperty->setValue(null, null);
        try {
            $model = new UserModel();
            $model->saveRoles(['admin' => ['*'], 'user' => ['read', 'share'], 'sharing' => ['read', 'share']]);
            $account = static fn(string $name, string $role): array => ['username' => $name, 'role' => $role, 'groups' => [], 'home_dir' => '/' . $name,
                'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT), 'auth_version' => 1];
            $model->saveUsers([$account('boss', 'admin'), $account('anna', 'user'), $account('ben', 'sharing')]);
            $shares = new \App\Services\ShareService();
            $kept = $shares->createShare('Home/ben.txt', 'ben')['hash'];
            $left = $shares->createShare('Home/anna.txt', 'anna')['hash'];
            $shares->createShare('Home/old.txt', 'anna', null, time() - 60);
            session()->set(['username' => 'boss', 'permissions' => ['*'], 'isLoggedIn' => true, 'auth_version' => 1]);
            Services::request()->setHeader('X-Extplorer-Step-Up', (new StepUpAuthenticationService())->issue('role.save', 'correct-password'));
            $call = static function (string $method, array $body): array {
                Services::resetSingle('response');
                Services::request()->setBody(json_encode((object)$body, JSON_THROW_ON_ERROR));
                $controller = new UserAdminController();
                $controller->initController(Services::request(), Services::response(), Services::logger());
                return json_decode($controller->$method()->getBody(), true);
            };
            $this->assertSame(0, $call('saveRole', ['name' => 'user', 'permissions' => ['read', 'write', 'share']])['links_left']);
            $this->assertSame(1, $call('saveRole', ['name' => 'user', 'permissions' => ['read']])['links_left']);
            // Asked once, not with every later change.
            $this->assertSame(0, $call('saveRole', ['name' => 'user', 'permissions' => ['read', 'write']])['links_left']);
            $this->assertNotNull($shares->getShare($left));
            $this->assertSame(1, $call('stopLinksWithoutRight', [])['stopped']);
            $this->assertNull($shares->getShare($left));
            $this->assertNotNull($shares->getShare($kept));
        } finally {
            session()->destroy();
            $logProperty->setValue(null, $oldLogPath);
            $sandbox->close();
        }
    }

    public function testNamesThatDifferOnlyInCaseAreTheSame(): void
    {
        $sandbox = new StorageSandbox();
        try {
            $state = new AuthorizationState();
            $state->saveRole('Editors', ['read'], null, true);
            $state->saveGroup('Team', ['Editors'], null, true);
            foreach ([fn() => $state->saveRole('editors', ['read'], null, true), fn() => $state->saveGroup('TEAM', [], null, true)] as $create) {
                try { $create(); $this->fail('A second spelling was accepted.'); }
                catch (\App\Services\PublicException $exception) { $this->assertStringContainsString('already exists', $exception->getMessage()); }
            }
            $state->saveRole('Editors', ['read', 'write']);
            $this->assertSame(['read', 'write'], $state->snapshot()['roles']['Editors']);
        } finally {
            $sandbox->close();
        }
    }

    public function testTheLastActiveAdministratorStaysAvailable(): void
    {
        $sandbox = new StorageSandbox();
        $logProperty = new \ReflectionProperty(LogService::class, 'filePath');
        $oldLogPath = $logProperty->getValue();
        $logProperty->setValue(null, null);
        try {
            $model = new UserModel();
            $model->saveRoles(['admin' => ['*'], 'user' => ['read']]);
            $account = static fn(string $name, bool $disabled): array => ['username' => $name, 'role' => 'admin', 'groups' => [], 'home_dir' => '/',
                'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT), 'auth_version' => 1, 'disabled' => $disabled];
            $model->saveUsers([$account('chief', false), $account('former', true)]);
            session()->set(['username' => 'chief', 'permissions' => ['*'], 'isLoggedIn' => true, 'auth_version' => 1]);
            Services::request()->setHeader('X-Extplorer-Step-Up', (new StepUpAuthenticationService())->issue('user.update', 'correct-password'));
            foreach ([['role' => 'user'], ['disabled' => true]] as $change) {
                Services::resetSingle('response');
                Services::request()->setBody(json_encode($change, JSON_THROW_ON_ERROR));
                $controller = new UserAdminController();
                $controller->initController(Services::request(), Services::response(), Services::logger());
                $response = $controller->update('chief');
                $this->assertSame(409, $response->getStatusCode());
                $this->assertStringContainsString('last active administrator', $response->getBody());
            }
            try {
                $model->deleteUser('chief');
                $this->fail('The last active administrator was deleted.');
            } catch (\RuntimeException $exception) {
                $this->assertStringContainsString('last active administrator', $exception->getMessage());
            }
            $this->assertTrue($model->deleteUser('former'));
            $this->assertSame('admin', $model->getUser('chief')['role']);
        } finally {
            session()->destroy();
            $logProperty->setValue(null, $oldLogPath);
            $sandbox->close();
        }
    }

    public function testNewRolesAndGroupsDoNotReplaceExistingOnesAndTwoFactorCanBeReset(): void
    {
        $sandbox = new StorageSandbox();
        $logProperty = new \ReflectionProperty(LogService::class, 'filePath');
        $oldLogPath = $logProperty->getValue();
        $logProperty->setValue(null, null);
        try {
            $model = new UserModel();
            $model->saveRoles(['admin' => ['*'], 'reader' => ['read']]);
            $model->saveGroups(['team' => ['reader']]);
            $account = static fn(string $name, string $role): array => ['username' => $name, 'role' => $role, 'groups' => [], 'home_dir' => '/',
                'password_hash' => password_hash('correct-password', PASSWORD_DEFAULT), 'auth_version' => 1];
            $model->saveUsers([$account('chief', 'admin'), $account('alice', 'reader')]);
            $model->updateUser('alice', ['2fa_secret' => 'SECRET', '2fa_enabled' => true, 'recovery_codes' => ['a']]);
            $version = $model->getUser('alice')['auth_version'];
            session()->set(['username' => 'chief', 'permissions' => ['*'], 'isLoggedIn' => true, 'auth_version' => 1]);
            Services::request()->setHeader('X-Extplorer-Step-Up', (new StepUpAuthenticationService())->issue('role.save', 'correct-password'));
            $call = static function (string $method, array $arguments, array $body): array {
                Services::resetSingle('response');
                Services::request()->setBody(json_encode((object)$body, JSON_THROW_ON_ERROR));
                $controller = new UserAdminController();
                $controller->initController(Services::request(), Services::response(), Services::logger());
                $response = $controller->$method(...$arguments);
                return [$response->getStatusCode(), json_decode($response->getBody(), true)['error'] ?? null];
            };

            $this->assertSame([409, 'role_exists'], $call('saveRole', [], ['name' => 'reader', 'permissions' => ['read', 'delete'], 'create' => true]));
            $this->assertSame([409, 'group_exists'], $call('saveGroup', [], ['name' => 'team', 'roles' => [], 'create' => true]));
            $this->assertSame([['read'], ['reader']], [$model->getRoles()['reader'], $model->getGroups()['team']]);
            $this->assertSame([200, null], $call('saveRole', [], ['name' => 'reader', 'permissions' => ['read', 'delete']]));
            $this->assertSame([200, null], $call('saveGroup', [], ['name' => 'new', 'roles' => ['reader'], 'create' => true]));

            $this->assertSame([409, 'reset_2fa_own_account'], $call('resetTwoFactor', ['chief'], []));
            $this->assertSame(404, $call('resetTwoFactor', ['nobody'], [])[0]);
            $this->assertSame([200, null], $call('resetTwoFactor', ['alice'], []));
            $alice = $model->getUser('alice');
            $this->assertSame([false, null, []], [$alice['2fa_enabled'], $alice['2fa_secret'], $model->getRecoveryCodes('alice')]);
            $this->assertGreaterThan($version, $alice['auth_version']);
        } finally {
            session()->destroy();
            $logProperty->setValue(null, $oldLogPath);
            $sandbox->close();
        }
    }
}
