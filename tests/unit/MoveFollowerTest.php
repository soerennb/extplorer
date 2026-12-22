<?php

namespace Tests\Unit;

use App\Controllers\ApiFileController;
use App\Models\UserModel;
use App\Services\ShareService;
use App\Services\VersionService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

/** Shared links and versions follow a rename; the editor notices changes by others. */
final class MoveFollowerTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $files;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        $this->files = config('Storage')->fileManagerRoot;
        $account = static fn(string $name, string $home): array => ['username' => $name, 'role' => 'admin', 'home_dir' => $home, 'auth_version' => 1];
        (new UserModel())->saveUsers([$account('chief', '/'), $account('dana', '/dana'), $account('erik', '/erik')]);
        mkdir($this->files . '/dana/docs', 0700, true);
        mkdir($this->files . '/erik', 0700, true);
        file_put_contents($this->files . '/dana/docs/a.txt', 'one');
        file_put_contents(config('Storage')->shared . '/s.txt', 'shared');
        $this->signIn('dana');
    }

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testLinksVersionsAndColoursFollowMovesThroughWebDav(): void
    {
        $shares = new ShareService();
        $folder = $shares->createShare('Home/docs', 'dana')['hash'];
        $file = $shares->createShare('Home/docs/a.txt', 'dana')['hash'];
        $this->assertSame(200, $this->call('save', ['path' => 'Home/docs/a.txt', 'content' => 'two'])[0]);
        $labels = new \App\Services\FolderLabelService();
        $labels->update('dana', ['Home/docs' => 'red']);
        $root = $this->files . '/dana';
        $server = new \Sabre\DAV\Server(new \App\Services\Dav\SafeDirectory($root, $root));
        $server->addPlugin(new \App\Services\Dav\MovePlugin('dana'));
        foreach ([['docs', 'papers'], ['papers/a.txt', 'b.txt']] as [$from, $to]) {
            $this->assertTrue($server->emit('beforeMove', [$from, $to]));
            $server->tree->move($from, $to);
            $server->emit('afterMove', [$from, $to]);
        }
        $this->assertSame(['Home/papers', 'Home/b.txt'], [$shares->getShareRaw($folder)['path'], $shares->getShareRaw($file)['path']]);
        $this->assertCount(1, (new VersionService('dana'))->listVersions('Home/b.txt'));
        $this->assertSame(['Home/papers' => 'red'], $labels->forUser('dana'));
    }

    public function testOwnLinksAndVersionsFollowRenamesAndUndo(): void
    {
        $shares = new ShareService();
        $folder = $shares->createShare('Home/docs', 'dana')['hash'];
        $file = $shares->createShare('Home/docs/a.txt', 'dana')['hash'];
        $similar = $shares->createShare('Home/docs2', 'dana')['hash'];
        $this->assertSame(200, $this->call('save', ['path' => 'Home/docs/a.txt', 'content' => 'two'])[0]);

        $this->assertSame(200, $this->call('mv', ['from' => 'Home/docs', 'to' => 'Home/papers'])[0]);
        $this->assertSame(['Home/papers', 'Home/papers/a.txt', 'Home/docs2'],
            array_map(static fn(string $hash): string => $shares->getShareRaw($hash)['path'], [$folder, $file, $similar]));
        $versions = new VersionService('dana');
        $this->assertCount(1, $versions->listVersions('Home/papers/a.txt'));
        $this->assertCount(0, $versions->listVersions('Home/docs/a.txt'));

        $this->call('mv', ['from' => 'Home/papers/a.txt', 'to' => 'Shared/b.txt']);
        $this->assertSame('Shared/b.txt', $shares->getShareRaw($file)['path']);
        $this->assertCount(1, $versions->listVersions('Shared/b.txt'));

        $this->call('mv', ['from' => 'Shared/b.txt', 'to' => 'Home/papers/a.txt']);
        $this->call('mv', ['from' => 'Home/papers', 'to' => 'Home/docs']);
        $this->assertSame('Home/docs/a.txt', $shares->getShareRaw($file)['path']);
        $this->assertCount(1, $versions->listVersions('Home/docs/a.txt'));
    }

    public function testLinksOfOthersFollowOnlyWithinTheirOwnFolders(): void
    {
        $shares = new ShareService();
        $own = $shares->createShare('Home/docs/a.txt', 'dana')['hash'];
        $common = $shares->createShare('Shared/s.txt', 'dana')['hash'];
        $transfer = $shares->createShare('0123456789abcdef', 'dana', null, null, 'read', ['source' => 'transfer'])['hash'];
        file_put_contents($this->files . '/dana/docs/a.txt', 'one');
        (new VersionService('dana'))->createVersion($this->files . '/dana/docs/a.txt', 'Home/docs/a.txt');

        $this->signIn('chief');
        $this->call('mv', ['from' => 'Home/dana/docs', 'to' => 'Home/dana/new']);
        $this->assertSame('Home/new/a.txt', $shares->getShareRaw($own)['path']);
        $this->assertCount(1, (new VersionService('dana'))->listVersions('Home/new/a.txt'));
        $this->call('mv', ['from' => 'Shared/s.txt', 'to' => 'Shared/t.txt']);
        $this->assertSame('Shared/t.txt', $shares->getShareRaw($common)['path']);

        // Outside of the owner's folders the link must not open anything.
        $this->call('mv', ['from' => 'Home/dana/new/a.txt', 'to' => 'Home/erik/a.txt']);
        $this->assertSame('Home/new/a.txt', $shares->getShareRaw($own)['path']);
        $this->call('mv', ['from' => 'Shared/t.txt', 'to' => 'Home/dana/t.txt']);
        $this->assertSame('Shared/t.txt', $shares->getShareRaw($common)['path']);
        $this->assertSame('0123456789abcdef', $shares->getShareRaw($transfer)['path']);
        $missing = array_column($shares->listUserShareViews('dana'), 'missing', 'hash');
        $this->assertSame([true, true], [$missing[$own], $missing[$common]]);
    }

    public function testSavingNoticesOtherChanges(): void
    {
        $path = $this->files . '/dana/docs/a.txt';
        $revision = hash('sha256', 'one');
        [$status, $body] = $this->call('save', ['path' => 'Home/docs/a.txt', 'content' => 'mine', 'revision' => $revision]);
        $this->assertSame([200, hash('sha256', 'mine')], [$status, $body['revision']]);

        $stale = ['path' => 'Home/docs/a.txt', 'content' => 'other', 'revision' => $revision];
        [$status, $body] = $this->call('save', $stale);
        $this->assertSame([409, 'content_changed', 'mine'], [$status, $body['error'], file_get_contents($path)]);
        $this->assertCount(1, (new VersionService('dana'))->listVersions('Home/docs/a.txt'));

        unset($stale['revision']);
        $this->assertSame(200, $this->call('save', $stale)[0]);
        $this->assertSame(409, $this->call('save', ['revision' => ''] + $stale)[0]);
        unlink($path);
        $this->assertSame(409, $this->call('save', ['revision' => hash('sha256', 'other')] + $stale)[0]);
        $this->assertFileDoesNotExist($path);
        $this->assertSame(200, $this->call('save', ['revision' => ''] + $stale)[0]);
    }

    private function signIn(string $username): void
    {
        session()->set(['isLoggedIn' => true, 'username' => $username, 'auth_version' => 1, 'connection' => ['mode' => 'local'],
            'allowed_extensions' => '', 'blocked_extensions' => '', 'permissions' => ['*']]);
    }

    /** @return array{0: int, 1: array} */
    private function call(string $method, array $body): array
    {
        $request = Services::request(null, false);
        $request->setHeader('Content-Type', 'application/json');
        $request->setBody(json_encode($body, JSON_THROW_ON_ERROR));
        $controller = new ApiFileController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        $response = $controller->$method();
        return [$response->getStatusCode(), json_decode((string)$response->getBody(), true)];
    }
}
