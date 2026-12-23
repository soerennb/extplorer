<?php

namespace Tests\Unit;

use App\Services\ShareService;
use App\Models\UserModel;
use CodeIgniter\Test\CIUnitTestCase;

class ShareServiceTest extends CIUnitTestCase
{
    private string $testFile;
    private string $usersFile;
    private string|false $usersBackup;

    protected function setUp(): void
    {
        parent::setUp();
        $this->testFile = config('Storage')->state . '/test_shares.php';
        if (file_exists($this->testFile)) unlink($this->testFile);
        $this->usersFile = config('Storage')->state . '/users.php';
        $this->usersBackup = is_file($this->usersFile) ? file_get_contents($this->usersFile) : false;
        (new UserModel())->saveUsers([[
            'username' => 'share-owner',
            'password_hash' => password_hash('unused-password', PASSWORD_DEFAULT),
            'role' => 'admin',
            'home_dir' => '/',
            'groups' => [],
            'auth_version' => 1,
            'disabled' => false,
            'locked_until' => 0,
        ]]);
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        if (file_exists($this->testFile)) unlink($this->testFile);
        if ($this->usersBackup === false) @unlink($this->usersFile);
        else file_put_contents($this->usersFile, $this->usersBackup);
    }

    public function testCreateShare()
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('Documents/Report.pdf', 'admin');

        $this->assertNotEmpty($share['hash']);
        $this->assertSame(32, strlen($share['hash']));
        $this->assertEquals('Documents/Report.pdf', $share['path']);
        $this->assertNull($share['password_hash']);
    }

    public function testExpiration()
    {
        $service = new ShareService($this->testFile);
        
        // Future expiry
        $share1 = $service->createShare('A', 'admin', null, time() + 3600);
        $this->assertNotNull($service->getShare($share1['hash']));

        // Past expiry
        $share2 = $service->createShare('B', 'admin', null, time() - 3600);
        $this->assertNull($service->getShare($share2['hash']));
        $this->assertNotNull($service->getShareRaw($share2['hash']));
    }

    public function testAStoppedLinkComesBackUnchangedForAWhile(): void
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('Secret', 'admin', 'mysecret');
        $this->assertTrue($service->stopShare($share['hash']));
        $this->assertNull($service->getShareRaw($share['hash']));
        $this->assertSame($share, $service->restoreShare($share['hash']));
        $this->assertSame($share, $service->getShareRaw($share['hash']));
        $this->assertNull($service->restoreShare($share['hash']));

        $service->stopShare($share['hash']);
        $stopped = str_replace('.php', '_stopped.php', $this->testFile);
        \App\Services\AtomicFileStore::transaction($stopped, static function (array &$all): void {
            foreach ($all as &$entry) $entry['stopped_at'] -= 3600;
        });
        $this->assertNull($service->restoreShare($share['hash']));
        unlink($stopped);
    }

    public function testDeletingAnOwnerRemovesOnlyTheirLinks(): void
    {
        $service = new ShareService($this->testFile);
        $first = $service->createShare('A', 'anna');
        $stopped = $service->createShare('B', 'anna');
        $other = $service->createShare('A', 'ben');
        $service->stopShare($stopped['hash']);
        $path = bin2hex(random_bytes(8));
        $directory = $service->resolveTransferDirectory($path);
        mkdir($directory, 0700, true);
        file_put_contents($directory . '/file.txt', 'content');
        $service->createShare($path, 'anna', null, null, 'read', ['source' => 'transfer', 'is_transfer' => true]);

        $this->assertSame(2, $service->deleteOwner('anna'));
        $this->assertNull($service->getShareRaw($first['hash']));
        $this->assertNull($service->restoreShare($stopped['hash']));
        $this->assertNotNull($service->getShareRaw($other['hash']));
        $this->assertDirectoryDoesNotExist($directory);
        unlink(str_replace('.php', '_stopped.php', $this->testFile));
    }

    public function testPasswordProtection()
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('Secret', 'admin', 'mysecret');

        $this->assertTrue($service->verifyPassword($share['hash'], 'mysecret'));
        $this->assertFalse($service->verifyPassword($share['hash'], 'wrongpass'));
        
        // Test hashing
        $this->assertNotEquals('mysecret', $share['password_hash']);
    }

    public function testExpirationAtCurrentTimestampIsExpired(): void
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('AtBoundary', 'admin', null, time());

        $this->assertNull($service->getShare($share['hash']));
        $this->assertNotNull($service->getShareRaw($share['hash']));
    }

    public function testDeleteShare()
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('DeleteMe', 'admin');
        
        $this->assertTrue($service->deleteShare($share['hash']));
        $this->assertNull($service->getShare($share['hash']));
    }

    public function testVerifyPasswordMissingShareIsFalse()
    {
        $service = new ShareService($this->testFile);
        $this->assertFalse($service->verifyPassword('missing-hash', 'anything'));
    }

    public function testShareViewsDoNotExposeSecretsOrTransferMessageMetadata(): void
    {
        $service = new ShareService($this->testFile);
        $share = $service->createShare('Transfers/internal', 'admin', 'secret', null, 'read', [
            'source' => 'transfer',
            'is_transfer' => true,
            'subject' => 'Confidential subject',
            'message' => 'Private message',
            'recipients' => ['recipient@example.test'],
            'sender_email' => 'sender@example.test',
            'file_count' => 1,
            'total_size' => 42,
        ]);

        $ownerView = $service->ownerView($share);
        $this->assertArrayNotHasKey('password_hash', $ownerView);
        $this->assertArrayNotHasKey('message', $ownerView);
        $this->assertArrayNotHasKey('recipients', $ownerView);
        $this->assertArrayNotHasKey('sender_email', $ownerView);
        $this->assertTrue($ownerView['password_protected']);

        $publicView = $service->publicView($share);
        $this->assertArrayNotHasKey('path', $publicView);
        $this->assertArrayNotHasKey('password_hash', $publicView);
        // The folder of a transfer is named by a random hash, which tells visitors nothing.
        $this->assertSame('', $publicView['display_name']);
        $this->assertSame([1, 42], [$publicView['file_count'], $publicView['total_size']]);
        $this->assertSame('a', $service->publicView(['path' => 'Home/a'])['display_name']);
        $this->assertSame('Home/a', ShareService::auditName(['hash' => 'abc', 'path' => 'Home/a']));
        $this->assertSame('Plans', ShareService::auditName(['hash' => 'abc', 'path' => '.transfers/abc', 'source' => 'transfer', 'subject' => 'Plans']));
        $this->assertSame('abc', ShareService::auditName(['hash' => 'abc', 'path' => '.transfers/abc', 'source' => 'transfer']));
        // Only recipients of a transfer see who sent it, unless the administrator shows the account of every link.
        $this->assertArrayNotHasKey('sender', $service->publicView(['path' => 'Home/a', 'created_by' => 'alice', 'sender_name' => 'x', 'message' => 'y']));
        $sent = $service->publicView(['source' => 'transfer', 'created_by' => 'alice', 'sender_name' => 'Erika', 'sender_email' => 'e@example.test', 'message' => 'Hello', 'recipients' => ['r@example.test']]);
        $this->assertSame(['Erika', 'Hello'], [$sent['sender'], $sent['message']]);
        $this->assertArrayNotHasKey('recipients', $sent);

        $transferView = $service->transferView($share);
        $this->assertSame(1, $transferView['recipient_count']);
        $this->assertArrayNotHasKey('message', $transferView);
        $this->assertArrayNotHasKey('recipients', $transferView);
        $this->assertArrayNotHasKey('sender_email', $transferView);
        $this->assertArrayNotHasKey('path', $transferView);
    }

    public function testAmbiguousLegacyOrExternalSharePathFailsClosed(): void
    {
        $service = new ShareService($this->testFile);

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('must be recreated');
        $service->resolveSharePaths(['path' => 'external/secret.txt', 'created_by' => 'admin']);
    }

    public function testInactiveShareOwnerCannotResolvePublishedPath(): void
    {
        $service = new ShareService($this->testFile);
        $users = (new UserModel())->getUsers();
        foreach ($users as &$user) {
            if ($user['username'] === 'share-owner') $user['disabled'] = true;
        }
        unset($user);
        (new UserModel())->saveUsers($users);

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('not active');
        $service->resolveSharePaths(['path' => 'Home/file.txt', 'created_by' => 'share-owner']);
    }

    public function testReceivedFilesAreCounted(): void
    {
        $service = new ShareService($this->testFile);
        $hash = $service->createShare('Home/inbox', 'alice', null, null, 'upload')['hash'];
        $service->countUpload($hash);
        $service->countUpload($hash);
        $this->assertSame(2, $service->getShareRaw($hash)['uploads']);
        $service->countUpload('unknown');
        $this->assertNull($service->getShareRaw('unknown'));
    }

    public function testALinkEndsWithItsLastDownload(): void
    {
        $service = new ShareService($this->testFile);
        $hash = $service->createShare('Home/a.txt', 'alice', null, null, 'read', ['max_downloads' => 2])['hash'];
        $this->assertFalse($service->publicView($service->getShare($hash))['preview']);
        $this->assertTrue($service->claimDownload($hash));
        $this->assertTrue($service->claimDownload($hash));
        $this->assertFalse($service->claimDownload($hash));
        $this->assertNull($service->getShare($hash));
        $this->assertSame(2, $service->getShareRaw($hash)['downloads']);
        // A download that could not start does not count, and the owner can raise the number.
        $service->releaseDownload($hash);
        $this->assertNotNull($service->getShare($hash));
        $service->claimDownload($hash);
        $service->updateShare($hash, ['max_downloads' => 3]);
        $this->assertNotNull($service->getShare($hash));
        $unlimited = $service->createShare('Home/b.txt', 'alice');
        for ($i = 0; $i < 5; $i++) $this->assertTrue($service->claimDownload($unlimited['hash']));
    }
}
