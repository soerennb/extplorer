<?php

namespace Tests\Unit;

use App\Controllers\Login;
use App\Models\UserModel;
use App\Services\ApiErrorResponder;
use App\Services\AtomicFileStore;
use App\Services\MountService;
use App\Services\PublicException;
use App\Services\VFS\FileCapabilities;
use App\Services\VFS\FtpAdapter;
use App\Services\VFS\Ssh2Adapter;
use App\Services\VFS\VfsFactory;
use CodeIgniter\Test\CIUnitTestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class RemoteMountConnectionTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string|false $allowlist;

    protected function setUp(): void
    {
        parent::setUp();
        $this->allowlist = getenv('EXTPLORER_REMOTE_ENDPOINT_ALLOWLIST');
        // Nothing is allowlisted, so every attempt to connect fails before any network access.
        putenv('EXTPLORER_REMOTE_ENDPOINT_ALLOWLIST=sftp://other.example.test:22');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'mia', 'role' => 'user', 'home_dir' => '/', 'auth_version' => 1]]);
        AtomicFileStore::write(config('Storage')->state . '/mounts.php', ['mnt_far' => [
            'id' => 'mnt_far', 'user' => 'mia', 'name' => 'Far', 'type' => 'sftp',
            'config' => ['host' => '93.184.216.34', 'port' => 22, 'user' => 'mia', 'pass' => 'x', 'root' => '/', 'host_key_fingerprint' => str_repeat('ab', 32)],
        ]]);
    }

    protected function tearDown(): void
    {
        putenv($this->allowlist === false ? 'EXTPLORER_REMOTE_ENDPOINT_ALLOWLIST' : 'EXTPLORER_REMOTE_ENDPOINT_ALLOWLIST=' . $this->allowlist);
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testMountConnectsOnlyWhenItIsOpened(): void
    {
        $fs = VfsFactory::createFileSystem('mia');
        $this->assertSame([], $fs->listDirectory('Home'));
        $entries = array_column($fs->listDirectory(''), null, 'name');
        $this->assertSame('ssh2', $entries['Far']['mount_type']);
        $this->assertSame('Far', $fs->getMetadata('Far')['path']);
        $this->assertTrue(FileCapabilities::forPath($fs, 'Far')['upload']);
        $this->assertFalse(FileCapabilities::forPath($fs, 'Far')['trash']);
        $this->assertSame('unknown', $this->health()['status']);

        try {
            $fs->listDirectory('Far');
            $this->fail('The endpoint is not allowlisted.');
        } catch (PublicException $error) { $this->assertSame('remote_not_allowlisted', $error->errorKey); }
        $this->assertSame('unhealthy', $this->health()['status']);
    }

    public function testMountHealthRecoversAfterConnecting(): void
    {
        $mounts = new MountService();
        $mounts->recordMountHealth('mnt_far', 'mia', false, 'down');
        $mount = $mounts->getUserMounts('mia')['mnt_far'];
        $record = new \ReflectionMethod(VfsFactory::class, 'recordMountHealth');
        $record->invoke(null, $mounts, $mount, 'mia', null);
        $this->assertSame(['healthy', ''], [$this->health()['status'], $this->health()['error']]);
    }

    public static function observedOutcomes(): iterable
    {
        yield 'connected' => [null];
        yield 'failed' => [new \RuntimeException('down')];
    }

    #[DataProvider('observedOutcomes')]
    public function testAdaptersReportTheConnectionOutcome(?\Throwable $failure): void
    {
        $adapter = new Ssh2Adapter('93.184.216.34', 'mia', 'x');
        $outcomes = [];
        $adapter->onConnection(static function (?\Throwable $error) use (&$outcomes): void { $outcomes[] = $error; });
        $observed = new \ReflectionMethod($adapter, 'observed');
        try {
            $observed->invoke($adapter, static fn(): bool => $failure === null ?: throw $failure);
        } catch (\RuntimeException $error) { $this->assertSame($failure, $error); }
        $this->assertSame([$failure], $outcomes);
    }

    public static function listingLines(): iterable
    {
        yield 'hyphenated owner' => ['-rw-r--r--    1 www-data www-data  4096 Jan 01 12:34 a b.txt', 'a b.txt', 'file', 4096];
        yield 'setgid' => ['drwxrwsr-x    2 web web  4096 Jan 01 2024 shared', 'shared', 'dir', 4096];
        yield 'sticky' => ['drwxrwxrwt    2 web web  4096 Jan 01 12:34 tmp', 'tmp', 'dir', 4096];
        yield 'access control list' => ['-rw-rw-r--+   1 web DOMAIN\\staff  7 Jan 01 12:34 acl', 'acl', 'file', 7];
        yield 'IIS folder' => ['01-31-26  12:34PM       <DIR>          My Docs', 'My Docs', 'dir', 0];
        yield 'IIS file' => ['01-31-2026  02:34AM                 1234 a.txt', 'a.txt', 'file', 1234];
        yield 'link' => ['lrwxrwxrwx    1 web web  4 Jan 01 12:34 link -> x', null];
        yield 'total' => ['total 12', null];
    }

    #[DataProvider('listingLines')]
    public function testFtpListingFormats(string $line, ?string $name, string $type = '', int $size = 0): void
    {
        $entry = (new \ReflectionMethod(FtpAdapter::class, 'parseRawList'))->invoke(new FtpAdapter('host', 'user', ''), $line);
        if ($name === null) {
            $this->assertNull($entry);
            return;
        }
        $this->assertSame([$name, $type, $size], [$entry['name'], $entry['type'], $entry['size']]);
        $this->assertIsInt($entry['mtime']);
    }

    public function testLoginNamesTheActualProblem(): void
    {
        $method = new \ReflectionMethod(Login::class, 'remoteConnectionErrorMessage');
        $texts = (new \ReflectionMethod(Login::class, 'loginTranslations'))->invoke(new Login(), 'en');
        $message = static fn(\Throwable $error): string => $method->invoke(new Login(), $error, $texts);
        $this->assertSame($texts['login_remote_key_invalid'], $message(new PublicException('SFTP private key is invalid.', 'remote_key_invalid')));
        $this->assertSame($texts['login_remote_private_host'], $message(new PublicException('Remote endpoint resolves to a private target.', 'remote_private_target')));
        $this->assertSame($texts['login_remote_test_failed_generic'], $message(new \RuntimeException('private detail')));
    }

    public function testOnlyCodedMessagesMayMentionConnectionDetails(): void
    {
        $this->assertSame('Remote host is required.', ApiErrorResponder::message('Remote host is required.', 400, 'remote_credentials_required'));
        $generic = 'An unexpected server error occurred. Please try again.';
        $this->assertSame($generic, ApiErrorResponder::message('Unknown host db.internal', 400));
        $this->assertSame($generic, ApiErrorResponder::message('Database failure', 500, 'internal_error'));
    }

    private function health(): array
    {
        return (new MountService())->getMountHealth('mnt_far', 'mia');
    }
}
