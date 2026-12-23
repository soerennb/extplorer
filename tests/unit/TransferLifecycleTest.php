<?php

namespace Tests\Unit;

use App\Services\EmailService;
use App\Services\SettingsService;
use App\Services\ShareService;
use App\Services\TransferPolicy;
use App\Services\TransferService;
use App\Services\TransferStagingService;
use App\Services\VFS\LocalAdapter;
use CodeIgniter\Test\CIUnitTestCase;
use Tests\Support\StorageSandbox;

final class TransferLifecycleTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private TransferStagingService $staging;
    private string $id = '0123456789abcdef';

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        $this->staging = new TransferStagingService();
        file_put_contents(config('Storage')->fileManagerRoot . '/source.txt', 'abc');
        $this->staging->stage('alice', $this->id, new LocalAdapter(config('Storage')->fileManagerRoot), ['source.txt'], 1024);
    }

    protected function tearDown(): void
    {
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testNotificationFailureRetainsSessionAndRollsBackPublishedFiles(): void
    {
        $shares = new ShareService();
        $service = new TransferService($shares, $this->email(false), $this->staging);
        try {
            $service->send('alice', $this->request());
            $this->fail('Expected delivery failure.');
        } catch (\RuntimeException $exception) { $this->assertSame(502, $exception->getCode()); }
        $this->assertSame([], $shares->getAllShares());
        $this->assertSame('abc', file_get_contents($this->staging->directory('alice', $this->id) . '/source.txt'));
        $this->assertSame([], glob(config('Storage')->uploads . '/shares/*'));
    }

    public function testQuotaFailureRetainsSourceAndRetryCanSucceed(): void
    {
        (new SettingsService())->saveSettings(['quota_per_user_mb' => 1]);
        $shares = new ShareService();
        $existing = $shares->createShare('1111111111111111', 'alice', null, time() + 3600, 'read',
            ['source' => 'transfer', 'is_transfer' => true, 'total_size' => 1024 * 1024]);
        $service = new TransferService($shares, $this->email(true), $this->staging);
        try {
            $service->send('alice', $this->request());
            $this->fail('Expected quota failure.');
        } catch (\RuntimeException $exception) { $this->assertStringContainsString('quota', $exception->getMessage()); }
        $this->assertFileExists($this->staging->directory('alice', $this->id) . '/source.txt');
        $shares->deleteShare($existing['hash']);
        $result = $service->send('alice', $this->request());
        $this->assertSame('success', $result['status']);
        $published = array_values($shares->getAllShares())[0];
        $this->assertSame('abc', file_get_contents($shares->resolveTransferDirectory($published['path'], true) . '/source.txt'));
        $this->assertDirectoryDoesNotExist($this->staging->directory('alice', $this->id));
    }

    public function testChangedSourceDoesNotOverwriteAnAlreadyStagedFile(): void
    {
        $fs = new class(config('Storage')->fileManagerRoot) extends LocalAdapter {
            public function getMetadata(string $path): ?array { return ['type' => 'file', 'size' => 6]; }
        };
        try {
            $this->staging->stage('alice', $this->id, $fs, ['source.txt'], 1024);
            $this->fail('Expected changed source failure.');
        } catch (\RuntimeException $exception) { $this->assertStringContainsString('changed', $exception->getMessage()); }
        $this->assertSame('abc', file_get_contents($this->staging->directory('alice', $this->id) . '/source.txt'));
    }

    public function testChunkUploadUsesOffsetAndCanResume(): void
    {
        $source = config('Storage')->runtime . '/chunk';
        file_put_contents($source, 'abc');
        $first = $this->staging->upload('alice', $this->id, 'other.txt', $source, 0, 6, 0, 2, 1024);
        $this->assertSame(['status' => 'partial', 'uploaded' => 3], $first);
        $this->assertSame($first, $this->staging->status('alice', $this->id, 'other.txt'));
        $last = $this->staging->upload('alice', $this->id, 'other.txt', $source, 3, 6, 1, 2, 1024);
        $this->assertSame(['status' => 'complete', 'uploaded' => 6], $last);
        $this->assertSame('abcabc', file_get_contents($this->staging->directory('alice', $this->id) . '/other.txt'));
    }

    public function testEveryListedFileIsSentOrNothing(): void
    {
        $empty = config('Storage')->runtime . '/empty';
        touch($empty);
        $full = config('Storage')->runtime . '/full';
        file_put_contents($full, 'x');
        $this->assertSame(['status' => 'complete', 'uploaded' => 0], $this->staging->upload('alice', $this->id, 'empty.txt', $empty, 0, 0, 0, 1, 1024));
        // Names that earlier marked unfinished files
        $this->staging->upload('alice', $this->id, 'docs/a/movie.part', $full, 0, 1, 0, 1, 1024);
        $this->staging->upload('alice', $this->id, 'docs/list.txt', $full, 0, 1, 0, 1, 1024);
        $this->staging->stage('alice', $this->id, new LocalAdapter(config('Storage')->fileManagerRoot), [['path' => 'source.txt', 'name' => 'source (1).txt']], 1024);
        $this->staging->upload('alice', $this->id, 'removed.txt', $full, 0, 1, 0, 1, 1024);
        $input = ['sessionId' => $this->id, 'recipients' => ['a@example.test'], 'senderName' => "Erika\r\nMuster", 'timezone' => 'Europe/Berlin'];
        $service = new TransferService(new ShareService(), $this->email(true), $this->staging);
        try {
            $service->send('alice', (new TransferPolicy())->request($input + ['files' => ['empty.txt', 'missing.txt']], null));
            $this->fail('A missing file must stop the transfer.');
        } catch (\RuntimeException $exception) { $this->assertSame('error_transfer_incomplete', \App\Services\ApiErrorCatalog::identify($exception->getMessage())['key'] ?? null); }
        $names = ['empty.txt', 'docs/a/movie.part', 'docs/list.txt', 'source.txt', 'source (1).txt'];
        $request = (new TransferPolicy())->request($input + ['files' => $names], null);
        $this->assertSame(['Erika Muster', 'Europe/Berlin'], [$request['sender_name'], $request['timezone']]);
        $result = $service->send('alice', $request);
        $this->assertSame([5, 8, ['a@example.test'], $request['expires_at']], [$result['file_count'], $result['total_size'], $result['recipients'], $result['expires_at']]);
        $folder = (new ShareService())->resolveTransferDirectory(array_values((new ShareService())->getAllShares())[0]['path'], true);
        foreach ($names as $name) $this->assertFileExists($folder . '/' . $name);
        $this->assertFileDoesNotExist($folder . '/removed.txt');
    }

    public function testAFileCanBeStartedAgain(): void
    {
        $part = config('Storage')->runtime . '/part';
        file_put_contents($part, 'abc');
        $this->staging->upload('alice', $this->id, 'other.txt', $part, 0, 6, 0, 2, 1024);
        file_put_contents($part, 'xy');
        $this->assertSame(['status' => 'complete', 'uploaded' => 2], $this->staging->upload('alice', $this->id, 'other.txt', $part, 0, 2, 0, 1, 1024));
        $this->assertSame('xy', file_get_contents($this->staging->directory('alice', $this->id) . '/other.txt'));
        foreach (['../x', 'a/../b', '.extplorer-part-1', 'a//b', ''] as $name) {
            try {
                $this->staging->upload('alice', $this->id, $name, $part, 0, 2, 0, 1, 1024);
                $this->fail('The name must be refused: ' . $name);
            } catch (\RuntimeException $exception) { $this->assertSame('Invalid filename.', $exception->getMessage()); }
        }
    }

    public function testInvalidRecipientsAreNamed(): void
    {
        $policy = new TransferPolicy();
        foreach ([[['a@example.test', '<b@example.test>'], 'error_recipient_invalid'],
            [array_map(static fn($number) => "user{$number}@example.test", range(1, 26)), 'error_recipient_count']] as [$recipients, $key]) {
            try {
                $policy->request(['sessionId' => $this->id, 'recipients' => $recipients], null);
                $this->fail('The recipients must be refused.');
            } catch (\RuntimeException $exception) { $this->assertSame($key, \App\Services\ApiErrorCatalog::identify($exception->getMessage())['key'] ?? null); }
        }
    }

    public function testPartialDeliveryKeepsLinksAlreadySentAndReportsFailedRecipients(): void
    {
        $email = new class extends EmailService {
            public function __construct() {}
            public function isDeliveryReady(?array $settings = null): bool { return true; }
            public array $senders = [];
            public function sendTransferNotification(array $transfer, string $link): bool { $this->senders[] = $transfer['sender_name']; return $transfer['recipient_email'] === 'ok@example.test'; }
            public function invalidateDeliveryVerification(): void {}
        };
        $request = $this->request();
        $request['recipients'] = ['ok@example.test', 'failed@example.test'];
        $shares = new ShareService();
        $result = (new TransferService($shares, $email, $this->staging))->send('alice', $request);
        $this->assertSame('success', $result['status']);
        $this->assertSame(['failed@example.test'], $result['email_failures']);
        // Without an address the message names the account, and nobody can be notified of downloads.
        $this->assertSame(['alice', 'alice'], $email->senders);
        $this->assertFalse((new TransferPolicy())->request(['sessionId' => $this->id, 'recipients' => ['a@example.test'], 'notifyDownload' => true], null)['notify_download']);
        $share = array_values($shares->getAllShares())[0];
        $this->assertFileExists($shares->resolveTransferDirectory($share['path'], true) . '/source.txt');
    }

    public function testARefusedAddressDoesNotTurnOffSendingForEveryone(): void
    {
        $email = new class extends EmailService {
            public bool $invalidated = false;
            public function __construct() {}
            public function isDeliveryReady(?array $settings = null): bool { return true; }
            public function sendTransferNotification(array $transfer, string $link): bool { return false; }
            public function lastFailureConcernsServer(): bool { return false; }
            public function invalidateDeliveryVerification(): void { $this->invalidated = true; }
        };
        $shares = new ShareService();
        try {
            (new TransferService($shares, $email, $this->staging))->send('alice', $this->request());
            $this->fail('Expected a refusal.');
        } catch (\RuntimeException $exception) {
            $this->assertSame(422, $exception->getCode());
            $error = \App\Services\ApiErrorCatalog::identify($exception->getMessage());
            $this->assertSame('error_recipient_refused', $error['key'] ?? null);
        }
        $this->assertFalse($email->invalidated);
        $this->assertSame([], $shares->getAllShares());
    }

    public function testTheAddressOfTheAccountReceivesRepliesAndNotifications(): void
    {
        helper('auth');
        (new \App\Models\UserModel())->saveUsers([['username' => 'alice', 'role' => 'admin', 'home_dir' => '/', 'auth_version' => 1, 'email' => 'alice@example.test']]);
        $capability = function (array $connection): array {
            session()->set(['isLoggedIn' => true, 'username' => 'alice', 'auth_version' => 1, 'permissions' => ['read', 'share'], 'connection' => $connection]);
            $controller = new \App\Controllers\TransferController();
            $controller->initController(\Config\Services::request(null, false), \Config\Services::response(null, false), \Config\Services::logger());
            return json_decode($controller->capability()->getBody(), true);
        };
        try {
            $this->assertSame(['alice@example.test', false], array_values(array_intersect_key($capability(['mode' => 'local']), ['sender_email' => 1, 'notify_default' => 1])));
            (new SettingsService())->saveSettings(['transfer_default_notify_download' => true]);
            $this->assertTrue($capability(['mode' => 'local'])['notify_default']);
            // A remote sign-in with the same name is another person.
            $this->assertNull($capability(['mode' => 'ftp', 'host' => 'example.test'])['sender_email']);
        } finally { session()->destroy(); }
        $input = ['sessionId' => $this->id, 'recipients' => ['a@example.test']];
        $this->assertTrue((new TransferPolicy())->request($input, 'alice@example.test')['notify_download']);
        $this->assertFalse((new TransferPolicy())->request($input + ['notifyDownload' => false], 'alice@example.test')['notify_download']);
    }

    private function request(): array
    {
        return (new TransferPolicy())->request(['sessionId' => $this->id, 'recipients' => ['recipient@example.test']], null);
    }

    private function email(bool $succeeds): EmailService
    {
        return new class($succeeds) extends EmailService {
            public function __construct(private bool $succeeds) {}
            public function isDeliveryReady(?array $settings = null): bool { return true; }
            public function sendTransferNotification(array $transfer, string $link): bool { return $this->succeeds; }
            public function invalidateDeliveryVerification(): void {}
        };
    }
}
