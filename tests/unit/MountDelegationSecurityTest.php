<?php

namespace Tests\Unit;

use App\Controllers\ApiShareController;
use App\Controllers\TransferController;
use App\Models\UserModel;
use App\Services\AtomicFileStore;
use App\Services\AuthorizationState;
use App\Services\MountService;
use App\Services\RemoteCredentialService;
use App\Services\ShareService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

/**
 * Saved remote credentials belong to one endpoint, and delegated
 * administrators may only act for accounts within their own authority.
 */
final class MountDelegationSecurityTest extends CIUnitTestCase
{
    private const FINGERPRINT = 'abababababababababababababababababababababababababababababababab';

    private StorageSandbox $sandbox;
    private string $originalKey;
    /** @var array<string, string|null> */
    private array $environment = [];

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        foreach (['EXTPLORER_REMOTE_ENDPOINT_ALLOWLIST' => null, 'EXTPLORER_REMOTE_SECURITY_MODE' => 'strict'] as $key => $value) {
            $current = getenv($key);
            $this->environment[$key] = $current === false ? null : $current;
            putenv($value === null ? $key : "{$key}={$value}");
        }
        $this->sandbox = new StorageSandbox();
        $this->originalKey = (string)config('Encryption')->key;
        config('Encryption')->key = random_bytes(32);
        Services::resetSingle('encrypter');

        (new UserModel())->saveUsers([
            ['username' => 'root', 'role' => 'admin', 'home_dir' => '/', 'auth_version' => 1],
            ['username' => 'dana', 'role' => 'helpdesk', 'home_dir' => '/team', 'auth_version' => 1],
            ['username' => 'bob', 'role' => 'reader', 'home_dir' => '/team/bob', 'auth_version' => 1],
        ]);
        (new AuthorizationState())->replaceRoles([
            'admin' => ['*', 'admin_settings'],
            'user' => AuthorizationState::DEFAULT_ROLES['user'],
            'helpdesk' => ['read', 'admin_users'],
            'reader' => ['read'],
        ]);

        $service = new MountService();
        $secret = (new RemoteCredentialService())->protect('stored-secret');
        AtomicFileStore::transaction(config('Storage')->state . '/mounts.php', function (array &$mounts) use ($secret): void {
            foreach (['mnt_root' => 'root', 'mnt_bob' => 'bob'] as $id => $owner) {
                $mounts[$id] = [
                    'id' => $id,
                    'user' => $owner,
                    'name' => 'Backup',
                    'type' => 'sftp',
                    'config' => [
                        'host' => '93.184.216.34', 'port' => 22, 'user' => 'backup', 'root' => '/',
                        'auth_method' => 'password', 'pass' => $secret,
                        'host_key_fingerprint' => self::FINGERPRINT,
                    ],
                ];
            }
        }, []);
        $this->actAs('root', ['*', 'admin_settings']);
    }

    protected function tearDown(): void
    {
        session()->destroy();
        config('Encryption')->key = $this->originalKey;
        Services::resetSingle('encrypter');
        $this->sandbox->close();
        foreach ($this->environment as $key => $value) {
            putenv($value === null ? $key : "{$key}={$value}");
        }
        parent::tearDown();
    }

    public function testChangingTheEndpointRequiresNewCredentials(): void
    {
        foreach ([
            ['sftp', ['host' => '93.184.216.35']],
            ['sftp', ['port' => 2222]],
            ['sftp', ['user' => 'other']],
            ['sftp', ['host_key_fingerprint' => str_repeat('cd', 32)]],
            ['ftp', []],
        ] as [$type, $change]) {
            try {
                (new MountService())->updateMount('mnt_root', 'root', 'Backup', $type, array_merge($this->endpoint(), $change));
                $this->fail('Stored credentials were reused for a different endpoint.');
            } catch (\Exception $exception) {
                $this->assertStringContainsString('credentials', $exception->getMessage(), json_encode([$type, $change]));
            }
        }
    }

    public function testConnectionTestCannotRetargetStoredCredentials(): void
    {
        $this->expectExceptionMessageMatches('/credentials/');
        (new MountService())->testMount('root', 'mnt_root', 'Backup', 'sftp', array_merge($this->endpoint(), ['host' => '93.184.216.35']));
    }

    public function testUnchangedEndpointStillReusesStoredCredentials(): void
    {
        // The endpoint is deliberately not allowlisted: reaching endpoint
        // authorization proves that the stored secret was accepted.
        $this->expectExceptionMessage('Remote endpoint is not allowlisted.');
        (new MountService())->updateMount('mnt_root', 'root', 'Backup', 'sftp', array_merge($this->endpoint(), ['root' => '/data']));
    }

    public function testDelegateCannotManageMountsOfStrongerAccounts(): void
    {
        $this->actAs('dana', ['read', 'admin_users']);
        $service = new MountService();
        foreach ([
            fn() => $service->getMountForUser('mnt_root', 'dana'),
            fn() => $service->getMountHealth('mnt_root', 'dana'),
            fn() => $service->updateMount('mnt_root', 'dana', 'Backup', 'sftp', $this->endpoint()),
            fn() => $service->testMount('dana', 'mnt_root', 'Backup', 'sftp', $this->endpoint()),
            fn() => $service->removeMount('mnt_root', 'dana'),
        ] as $index => $operation) {
            try {
                $operation();
                $this->fail("Delegated mount operation {$index} was allowed.");
            } catch (\Exception $exception) {
                $this->assertSame('Permission denied.', $exception->getMessage(), (string)$index);
            }
        }

        $service->recordMountHealth('mnt_root', 'dana', false, 'tampered');
        $this->assertSame('unknown', (new MountService())->getMountHealth('mnt_root', 'root')['status']);
    }

    public function testDelegateMayManageMountsWithinItsAuthority(): void
    {
        $this->actAs('dana', ['read', 'admin_users']);
        $this->assertSame('bob', (new MountService())->getMountForUser('mnt_bob', 'dana')['user']);
        $this->assertTrue((new MountService())->removeMount('mnt_bob', 'dana'));
    }

    public function testDelegateCannotDeleteSharesOfStrongerAccounts(): void
    {
        mkdir(config('Storage')->fileManagerRoot . '/report', 0700, true);
        $share = (new ShareService())->createShare('Home/report', 'root');
        $this->actAs('dana', ['read', 'admin_users']);

        $response = $this->shareController(['hash' => $share['hash']])->shareDelete();

        $this->assertSame(403, $response->getStatusCode());
        $this->assertNotNull((new ShareService())->getShareRaw($share['hash']));
    }

    public function testTheListOfAllLinksEndsWhereTheAuthorityEnds(): void
    {
        $service = new ShareService();
        $service->createShare('Home/a', 'root');
        $bob = $service->createShare('Home/b', 'bob');
        $this->actAs('bob', ['read', 'share']);
        $this->assertSame(403, $this->shareController([])->shareListAll()->getStatusCode());

        $this->actAs('dana', ['read', 'admin_users']);
        $response = $this->shareController([])->shareListAll();
        $items = json_decode($response->getBody(), true)['items'];
        $this->assertSame([$bob['hash']], array_column($items, 'hash'));
        $this->assertSame(['bob', false], [$items[0]['owner'], $items[0]['reachable']]);
        $this->assertStringNotContainsString('password_hash', $response->getBody());
    }

    public function testOnlyTheOwnStoppedLinkComesBack(): void
    {
        $service = new ShareService();
        $hash = $service->createShare('Home/b', 'bob')['hash'];
        $this->actAs('bob', ['read', 'share']);
        $this->assertSame(200, $this->shareController(['hash' => $hash])->shareDelete()->getStatusCode());
        $this->actAs('dana', ['read', 'share', 'admin_users']);
        $this->assertSame(404, $this->shareController(['hash' => $hash])->shareRestore()->getStatusCode());
        $this->actAs('bob', ['read']);
        $this->assertSame(403, $this->shareController(['hash' => $hash])->shareRestore()->getStatusCode());
        $this->actAs('bob', ['read', 'share']);
        $this->assertSame(200, $this->shareController(['hash' => $hash])->shareRestore()->getStatusCode());
        $this->assertNotNull($service->getShareRaw($hash));

        // What an administrator stops stays stopped.
        $this->actAs('dana', ['read', 'share', 'admin_users']);
        $this->assertSame(200, $this->shareController(['hash' => $hash])->shareDelete()->getStatusCode());
        $this->actAs('bob', ['read', 'share']);
        $this->assertSame(404, $this->shareController(['hash' => $hash])->shareRestore()->getStatusCode());
    }

    public function testTheOwnTransfersCanBeEndedWithoutThePermissionToDeleteFiles(): void
    {
        $service = new ShareService();
        foreach (['share', 'transfer'] as $endpoint) {
            $relative = bin2hex(random_bytes(8));
            $directory = $service->resolveTransferDirectory($relative);
            mkdir($directory, 0700, true);
            file_put_contents($directory . '/file.txt', 'content');
            $hash = $service->createShare($relative, 'bob', null, null, 'read', ['source' => 'transfer', 'is_transfer' => true])['hash'];

            $this->actAs('bob', ['write']);
            $this->assertSame(403, $this->deleteTransfer($endpoint, $hash), $endpoint);
            $this->assertFileExists($directory . '/file.txt');

            $this->actAs('bob', ['read']);
            $this->assertSame(200, $this->deleteTransfer($endpoint, $hash), $endpoint);
            $this->assertNull($service->getShareRaw($hash));
            $this->assertDirectoryDoesNotExist($directory);
        }
    }

    public function testATransferCanStayOnlineLongerButOnlyForItsSender(): void
    {
        $service = new ShareService();
        $expires = time() + 86400;
        $hash = $service->createShare('aaaaaaaaaaaaaaaa', 'bob', null, $expires, 'read', ['source' => 'transfer', 'is_transfer' => true])['hash'];
        $extend = function (int $days) use ($hash): int {
            $request = Services::request();
            $request->setBody(json_encode(['days' => $days]));
            $controller = new TransferController();
            $controller->initController($request, Services::response(), Services::logger());
            return $controller->extend($hash)->getStatusCode();
        };

        $this->actAs('bob', ['read']);
        $this->assertSame(403, $extend(7));
        $this->actAs('dana', ['share']);
        $this->assertSame(404, $extend(7));
        $this->assertSame($expires, $service->getShareRaw($hash)['expires_at']);

        $this->actAs('bob', ['share']);
        $this->assertSame(200, $extend(7));
        $extended = $service->getShareRaw($hash)['expires_at'];
        $this->assertEqualsWithDelta(time() + 7 * 86400, $extended, 5);
        $this->assertSame(200, $extend(1));
        $this->assertSame($extended, $service->getShareRaw($hash)['expires_at'], 'never sooner than before');
    }

    public function testOnlyExistingEntriesCanBeShared(): void
    {
        $this->actAs('root', ['*', 'admin_settings']);
        $response = $this->shareController(['path' => 'Home/missing.txt'])->shareCreate();
        $this->assertSame(404, $response->getStatusCode());
        $this->assertSame([], (new ShareService())->getAllShares());
    }

    public function testLinksOfOthersToAnEntryAreKnown(): void
    {
        file_put_contents(config('Storage')->shared . '/plan.txt', 'x');
        $service = new ShareService();
        $service->createShare('Shared/plan.txt', 'root', null, null, 'read');
        $this->assertCount(1, $service->pathsSharedByOthers('bob'));
        $this->assertSame([], $service->pathsSharedByOthers('root'));
    }

    private function deleteTransfer(string $endpoint, string $hash): int
    {
        if ($endpoint === 'share') return $this->shareController(['hash' => $hash])->shareDelete()->getStatusCode();
        $controller = new TransferController();
        $controller->initController(Services::request(), Services::response(), Services::logger());
        return $controller->delete($hash)->getStatusCode();
    }

    private function endpoint(): array
    {
        return ['host' => '93.184.216.34', 'port' => 22, 'user' => 'backup', 'root' => '/',
            'auth_method' => 'password', 'host_key_fingerprint' => self::FINGERPRINT];
    }

    private function actAs(string $username, array $permissions): void
    {
        session()->set(['isLoggedIn' => true, 'username' => $username, 'permissions' => $permissions,
            'auth_version' => 1, 'connection' => ['mode' => 'local']]);
    }

    private function shareController(array $body): ApiShareController
    {
        $request = Services::request();
        $request->setBody(json_encode($body));
        $controller = new ApiShareController();
        $controller->initController($request, Services::response(), Services::logger());
        return $controller;
    }
}
