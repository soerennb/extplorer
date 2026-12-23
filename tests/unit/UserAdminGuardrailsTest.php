<?php

namespace Tests\Unit;

use App\Controllers\UserAdminController;
use App\Models\UserModel;
use App\Services\StepUpAuthenticationService;
use Config\Services;
use CodeIgniter\Test\CIUnitTestCase;

class UserAdminGuardrailsTest extends CIUnitTestCase
{
    private string $usersFile;
    private string $rolesFile;
    private string $groupsFile;

    private ?string $usersBackup = null;
    private ?string $rolesBackup = null;
    private ?string $groupsBackup = null;
    private array $sessionBackup = [];

    protected function setUp(): void
    {
        parent::setUp();

        $statePath = config('Storage')->state;
        $this->usersFile = $statePath . '/users.php';
        $this->rolesFile = $statePath . '/roles.php';
        $this->groupsFile = $statePath . '/groups.php';

        $this->usersBackup = is_file($this->usersFile) ? file_get_contents($this->usersFile) : null;
        $this->rolesBackup = is_file($this->rolesFile) ? file_get_contents($this->rolesFile) : null;
        $this->groupsBackup = is_file($this->groupsFile) ? file_get_contents($this->groupsFile) : null;

        $this->sessionBackup = session()->get();
        session()->set([
            'permissions' => ['admin_users'],
            'username' => 'admin',
            'isLoggedIn' => true,
        ]);

        $this->seedRbacData();
    }

    protected function tearDown(): void
    {
        $this->restoreFile($this->usersFile, $this->usersBackup);
        $this->restoreFile($this->rolesFile, $this->rolesBackup);
        $this->restoreFile($this->groupsFile, $this->groupsBackup);
        $currentSession = session()->get();
        if (is_array($currentSession) && $currentSession !== []) {
            session()->remove(array_keys($currentSession));
        }
        if ($this->sessionBackup !== []) {
            session()->set($this->sessionBackup);
        }

        parent::tearDown();
    }

    public function testRoleUsageCapturesDirectAndGroupDependencies(): void
    {
        $model = new UserModel();
        $usage = $model->getRoleUsage('editor');

        $this->assertSame(1, $usage['direct_users_count']);
        $this->assertContains('alice', $usage['direct_users']);

        $this->assertSame(1, $usage['groups_count']);
        $this->assertContains('team', $usage['groups']);

        $this->assertSame(1, $usage['users_via_groups_count']);
        $this->assertContains('bob', $usage['users_via_groups']);
    }

    public function testDeleteRoleBlockedWhenRoleIsInUse(): void
    {
        $this->authorizeStepUp('role.delete');
        $controller = new UserAdminController();
        $this->initController($controller);
        $response = $controller->deleteRole('editor');

        $this->assertSame(409, $response->getStatusCode());

        $payload = json_decode($response->getBody(), true);
        $messages = $payload['messages'] ?? [];
        $this->assertSame('blocked', $messages['status'] ?? null);
        $this->assertSame('editor', $messages['details']['role'] ?? null);
    }

    public function testDeleteGroupBlockedWhenGroupIsAssigned(): void
    {
        $this->authorizeStepUp('group.delete');
        $controller = new UserAdminController();
        $this->initController($controller);
        $response = $controller->deleteGroup('team');

        $this->assertSame(409, $response->getStatusCode());

        $payload = json_decode($response->getBody(), true);
        $messages = $payload['messages'] ?? [];
        $this->assertSame('blocked', $messages['status'] ?? null);
        $this->assertSame('team', $messages['details']['group'] ?? null);
        $this->assertSame(1, $messages['details']['assigned_users_count'] ?? null);
    }

    public function testDeleteProtectedRoleBlockedEvenWhenUnused(): void
    {
        $this->authorizeStepUp('role.delete');
        $model = new UserModel();
        $roles = $model->getRoles();
        $roles['admin'] = ['*', 'admin_settings'];
        $model->saveRoles($roles);

        $controller = new UserAdminController();
        $this->initController($controller);
        $response = $controller->deleteRole('admin');

        $this->assertSame(409, $response->getStatusCode());

        $payload = json_decode($response->getBody(), true);
        $messages = $payload['messages'] ?? [];
        $this->assertSame('blocked', $messages['status'] ?? null);
        $this->assertSame('protected_role', $messages['details']['reason'] ?? null);
    }

    public function testAnAccountKeepsItsSessionsWhenOnlyTheEmailAddressChanges(): void
    {
        $model = new UserModel();
        $name = 'alice';
        $version = $model->getUser($name)['auth_version'];
        foreach (['wrong' => 400, 'someone@example.test' => 200] as $email => $status) {
            Services::request()->setBody(json_encode(['email' => $email, 'role' => 'editor', 'groups' => [], 'disabled' => false, 'locked_until' => 0, 'failed_login_count' => 0]));
            $this->authorizeStepUp('user.update');
            $controller = new UserAdminController();
            $this->initController($controller);
            $this->assertSame($status, $controller->update($name)->getStatusCode());
        }
        $this->assertSame(['someone@example.test', $version], [$model->getUser($name)['email'], $model->getUser($name)['auth_version']]);

        $model->updateUser($name, ['disabled' => true]);
        $this->assertSame($version + 1, $model->getUser($name)['auth_version']);
    }

    public function testChangingTheOwnRoleKeepsTheSessionAndSaysWhatIsLeft(): void
    {
        $model = new UserModel();
        $model->updateUser('alice', ['role' => 'editor']);
        $model->saveRoles(['editor' => ['read', 'share', 'admin_users'], 'admin' => ['*', 'admin_settings'], 'user' => ['read']]);
        session()->set(['username' => 'alice', 'permissions' => ['read', 'share', 'admin_users'], 'auth_version' => $model->getUser('alice')['auth_version']]);
        foreach ([[['read', 'admin_users'], true], [['read'], false]] as [$permissions, $access]) {
            Services::request()->setBody(json_encode(['name' => 'editor', 'permissions' => $permissions]));
            $this->authorizeStepUp('role.save');
            $controller = new UserAdminController();
            $this->initController($controller);
            $response = $controller->saveRole();
            $this->assertSame(200, $response->getStatusCode(), (string)$response->getBody());
            $payload = json_decode($response->getBody(), true);
            $this->assertSame([false, true, $access], [$payload['sign_in_again'], $payload['own_rights_changed'], $payload['admin_access']]);
            $this->assertSame($permissions, session('permissions'));
            $this->assertSame($model->getUser('alice')['auth_version'], session('auth_version'));
        }
    }

    public function testRoleNamesMayHaveLettersOfOtherLanguagesAndSpaces(): void
    {
        foreach (['Büro Süd' => 200, "Bu\u{308}ro Ost" => 200, '../x' => 400, ' ' => 400] as $name => $status) {
            Services::request()->setBody(json_encode(['name' => $name, 'permissions' => ['read']]));
            $this->authorizeStepUp('role.save');
            $controller = new UserAdminController();
            $this->initController($controller);
            $this->assertSame($status, $controller->saveRole()->getStatusCode(), $name);
        }
        $roles = (new UserModel())->getRoles();
        $this->assertArrayHasKey('Büro Süd', $roles);
        $this->assertArrayHasKey('Büro Ost', $roles, 'stored in the composed form');
    }

    private function seedRbacData(): void
    {
        $model = new UserModel();

        $roles = [
            'admin' => ['*', 'admin_settings'],
            'user' => ['read', 'write'],
            'editor' => ['read', 'write', 'upload'],
        ];

        $groups = [
            'team' => ['editor'],
        ];

        $users = [
            [
                'username' => 'admin',
                'password_hash' => password_hash('password123', PASSWORD_DEFAULT),
                'role' => 'admin',
                'home_dir' => '/',
                'groups' => [],
                'allowed_extensions' => '',
                'blocked_extensions' => '',
                '2fa_secret' => null,
                '2fa_enabled' => false,
                'recovery_codes' => [],
            ],
            [
                'username' => 'alice',
                'password_hash' => password_hash('password123', PASSWORD_DEFAULT),
                'role' => 'editor',
                'home_dir' => '/',
                'groups' => [],
                'allowed_extensions' => '',
                'blocked_extensions' => '',
                '2fa_secret' => null,
                '2fa_enabled' => false,
                'recovery_codes' => [],
            ],
            [
                'username' => 'bob',
                'password_hash' => password_hash('password123', PASSWORD_DEFAULT),
                'role' => 'user',
                'home_dir' => '/',
                'groups' => ['team'],
                'allowed_extensions' => '',
                'blocked_extensions' => '',
                '2fa_secret' => null,
                '2fa_enabled' => false,
                'recovery_codes' => [],
            ],
        ];

        $model->saveRoles($roles);
        $model->saveGroups($groups);
        $model->saveUsers($users);
    }

    private function restoreFile(string $path, ?string $contents): void
    {
        if ($contents === null) {
            if (is_file($path)) {
                @unlink($path);
            }
            return;
        }

        file_put_contents($path, $contents);
    }

    private function initController(UserAdminController $controller): void
    {
        $controller->initController(
            Services::request(),
            Services::response(),
            Services::logger()
        );
    }

    private function authorizeStepUp(string $action): void
    {
        $token = (new StepUpAuthenticationService())->issue($action, 'password123');
        Services::request()->setHeader('X-Extplorer-Step-Up', $token);
    }
}
