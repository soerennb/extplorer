<?php

namespace Tests\Unit;

use App\Controllers\ApiShareController;
use App\Controllers\TransferController;
use App\Models\UserModel;
use App\Services\AtomicFileStore;
use App\Services\DataMigrationService;
use App\Services\ShareService;
use App\Services\StorageArchiveService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

/** Creating public links and sending files needs its own permission. */
final class SharePermissionTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private UserModel $users;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        $this->users = new UserModel();
        $this->users->saveUsers([['username' => 'rita', 'role' => 'reader', 'home_dir' => '/', 'auth_version' => 4]]);
        AtomicFileStore::write(config('Storage')->state . '/roles.php', [
            'admin' => ['*', 'admin_settings'], 'reader' => ['read'], 'dropbox' => ['upload'], 'editor' => ['read', 'share'],
        ]);
        file_put_contents(config('Storage')->fileManagerRoot . '/a.txt', 'a');
    }

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testReadingAloneNeitherCreatesNorChangesLinksButStopsThem(): void
    {
        $share = (new ShareService())->createShare('Home/a.txt', 'rita');
        $this->signIn(['read', 'upload']);
        $this->assertSame(403, $this->call(ApiShareController::class, 'sharePolicy'));
        $this->assertSame(403, $this->call(ApiShareController::class, 'shareCreate', ['path' => 'Home/a.txt']));
        $this->assertSame(403, $this->call(ApiShareController::class, 'shareUpdate', ['hash' => $share['hash'], 'expires' => null]));
        foreach (['capability', 'status', 'stage', 'upload', 'send'] as $method) {
            $this->assertSame(403, $this->call(TransferController::class, $method, []), $method);
        }
        // The permission concerns new links; the existing one stays reachable until it is stopped.
        $this->assertSame(realpath(config('Storage')->fileManagerRoot . '/a.txt'), (new ShareService())->resolveSharePaths($share)[1]);
        $this->assertSame(200, $this->call(ApiShareController::class, 'shareList'));
        $this->assertSame(200, $this->call(ApiShareController::class, 'shareDelete', ['hash' => $share['hash']]));

        $this->signIn(['read', 'share']);
        $this->assertSame(200, $this->call(ApiShareController::class, 'shareCreate', ['path' => 'Home/a.txt']));
        $this->assertSame(200, $this->call(TransferController::class, 'capability'));
    }

    public function testRolesThatReadGetThePermissionOnce(): void
    {
        $this->recordMigrations(['account-auth-state-v4']);
        $this->assertSame(5, (new DataMigrationService())->run(), 'An earlier release must still start after a rollback.');
        $this->assertSame([
            'admin' => ['*', 'admin_settings'], 'reader' => ['read', 'share'], 'dropbox' => ['upload'], 'editor' => ['read', 'share'],
        ], $this->users->getRoles());
        $this->assertSame(4, $this->users->getUser('rita')['auth_version'], 'Sessions and pending uploads stay valid.');
        $this->assertCount(1, glob(config('Storage')->backups . '/migration-*/roles-share-permission.php'));

        $this->users->saveRole('reader', ['read']);
        (new DataMigrationService())->run();
        $this->assertSame(['read'], $this->users->getRoles()['reader'], 'A withdrawn permission stays withdrawn.');
    }

    public function testANewInstallationIsNotMigratedLater(): void
    {
        (new DataMigrationService())->recordNewInstallation();
        (new DataMigrationService())->run();
        $this->assertSame(['read'], $this->users->getRoles()['reader']);
    }

    public function testABackupOfAnEarlierReleaseIsMigratedAfterTheRestore(): void
    {
        foreach ([true, false] as $recorded) {
            if ($recorded) $this->recordMigrations(['account-auth-state-v4']);
            else unlink(config('Storage')->state . '/migrations.php');
            $this->users->saveRoles(['reader' => ['read']]);
            $archive = $this->backup();
            $this->recordMigrations(['share-permission']);
            $this->users->saveRole('reader', ['read', 'write']);
            (new StorageArchiveService())->restore($archive, true);
            $this->assertSame(['read', 'share'], $this->users->getRoles()['reader']);
        }
    }

    public function testACurrentBackupKeepsWithdrawnPermissions(): void
    {
        $this->recordMigrations(['share-permission']);
        $archive = $this->backup();
        $this->users->saveRole('reader', ['read', 'share']);
        (new StorageArchiveService())->restore($archive, true);
        $this->assertSame(['read'], $this->users->getRoles()['reader']);
    }

    private function backup(): string
    {
        return (new StorageArchiveService())->backup(config('Storage')->backups . '/' . bin2hex(random_bytes(4)) . '.zip')['path'];
    }

    private function recordMigrations(array $applied): void
    {
        AtomicFileStore::write(config('Storage')->state . '/migrations.php', ['version' => 5, 'applied' => $applied]);
    }

    private function signIn(array $permissions): void
    {
        session()->set(['isLoggedIn' => true, 'username' => 'rita', 'auth_version' => 4, 'permissions' => $permissions, 'connection' => ['mode' => 'local']]);
    }

    private function call(string $class, string $method, ?array $input = null): int
    {
        $request = Services::request(null, false);
        if ($input !== null) $request->setBody(json_encode($input));
        $controller = new $class();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->{$method}()->getStatusCode();
    }
}
