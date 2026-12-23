<?php

namespace Tests\Unit;

use App\Controllers\ApiFileController;
use App\Controllers\ProfileController;
use App\Models\UserModel;
use App\Services\FolderLabelService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class FolderLabelServiceTest extends CIUnitTestCase
{
    private ?StorageSandbox $sandbox = null;

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox?->close();
        parent::tearDown();
    }

    public static function backends(): iterable
    {
        yield 'file' => ['file'];
        yield 'sqlite' => ['sqlite'];
    }

    #[DataProvider('backends')]
    public function testLabelsFollowMovesWithinTheirAccount(string $driver): void
    {
        $this->sandbox = new StorageSandbox($driver);
        $service = new FolderLabelService();
        $this->assertNull($service->forUser('alice'));
        $service->update('alice', ['Home/A' => 'teal', 'Home/A/2026' => 'red', 'Home/A-old' => 'gray', 'Shared/X' => 'pink']);
        $service->update('123', ['Home/A' => 'green', 'Shared/X/Y' => 'red']);

        $service->move('alice', 'Home/A', 'Home/B');
        $service->move('alice', 'Shared/X', 'Shared/Z');

        $this->assertEquals(['Home/B' => 'teal', 'Home/B/2026' => 'red', 'Home/A-old' => 'gray', 'Shared/Z' => 'pink'], $service->forUser('alice'));
        $this->assertEquals(['Home/A' => 'green', 'Shared/Z/Y' => 'red'], $service->forUser('123'));

        $service->update('alice', ['Home/B' => null]);
        $this->assertArrayNotHasKey('Home/B', (array)$service->forUser('alice'));
        $service->deleteUser('alice');
        $this->assertNull($service->forUser('alice'));
        $this->assertNotNull($service->forUser('123'));
    }

    public static function invalid(): iterable
    {
        yield 'colour' => [['Home/A' => 'url(x)']];
        yield 'colour type' => [['Home/A' => ['red']]];
        yield 'traversal' => [['Home/../../etc' => 'red']];
        yield 'root' => [['/' => 'red']];
        yield 'too many' => [array_fill_keys(array_map(static fn(int $i): string => "Home/$i", range(1, 501)), 'red')];
        yield 'not an object' => ['red'];
    }

    #[DataProvider('invalid')]
    public function testInvalidLabelsAreRejected(mixed $labels): void
    {
        $this->signIn();
        $this->assertSame(422, $this->call(new ProfileController(), 'updateFolderLabels', ['labels' => $labels])->getStatusCode());
        $this->assertNull((new FolderLabelService())->forUser('erin'));
    }

    public function testRenamingThroughTheApiMovesTheStoredLabel(): void
    {
        $home = $this->signIn();
        mkdir($home . '/Old');
        $this->assertSame(200, $this->call(new ProfileController(), 'updateFolderLabels', ['labels' => ['Home/Old' => 'teal']])->getStatusCode());
        $this->assertSame(200, $this->call(new ApiFileController(), 'mv', ['from' => 'Home/Old', 'to' => 'Home/New'])->getStatusCode());
        $body = json_decode($this->call(new ProfileController(), 'folderLabels', [])->getBody(), true);
        $this->assertSame(['stored' => true, 'labels' => ['Home/New' => 'teal']], $body);
    }

    public function testBookmarksBelongToTheAccountAndFollowAMove(): void
    {
        $home = $this->signIn();
        mkdir($home . '/Old');
        $empty = json_decode($this->call(new ProfileController(), 'bookmarks', [])->getBody(), true);
        $this->assertSame(['stored' => false, 'items' => []], $empty);
        $this->assertSame(200, $this->call(new ProfileController(), 'updateBookmarks', ['bookmarks' => ['Home/Old' => 'dir', 'Home/Old/a.txt' => 'file']])->getStatusCode());
        $this->assertSame(200, $this->call(new ApiFileController(), 'mv', ['from' => 'Home/Old', 'to' => 'Home/New'])->getStatusCode());
        $body = json_decode($this->call(new ProfileController(), 'bookmarks', [])->getBody(), true);
        $this->assertSame([['path' => 'Home/New/a.txt', 'type' => 'file'], ['path' => 'Home/New', 'type' => 'dir']], $body['items']);
        foreach (['Home/A', ['Home/A' => 'red'], ['Home/../../etc' => 'dir']] as $bookmarks) {
            $this->assertSame(422, $this->call(new ProfileController(), 'updateBookmarks', ['bookmarks' => $bookmarks])->getStatusCode());
        }
        session()->set('connection', ['mode' => 'sftp']);
        $this->assertSame(403, $this->call(new ProfileController(), 'bookmarks', [])->getStatusCode());
    }

    public function testRemoteLoginsCannotReachLocalLabels(): void
    {
        $this->signIn();
        (new FolderLabelService())->update('erin', ['Home/A' => 'red']);
        session()->set('connection', ['mode' => 'sftp']);
        $this->assertSame(403, $this->call(new ProfileController(), 'folderLabels', [])->getStatusCode());
        $this->assertSame(403, $this->call(new ProfileController(), 'updateFolderLabels', ['labels' => []])->getStatusCode());
    }

    private function signIn(): string
    {
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'erin', 'role' => 'user', 'home_dir' => '/erin', 'auth_version' => 1]]);
        session()->set(['isLoggedIn' => true, 'username' => 'erin', 'auth_version' => 1,
            'connection' => ['mode' => 'local'], 'permissions' => ['read', 'write', 'rename']]);
        $home = config('Storage')->fileManagerRoot . '/erin';
        mkdir($home, 0700, true);
        return $home;
    }

    private function call(object $controller, string $method, array $body)
    {
        $request = Services::request(null, false);
        $request->setBody(json_encode($body));
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->{$method}();
    }
}
