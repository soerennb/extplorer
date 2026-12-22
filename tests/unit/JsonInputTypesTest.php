<?php

namespace Tests\Unit;

use App\Controllers\ApiDownloadController;
use App\Controllers\ApiFileController;
use App\Controllers\ApiShareController;
use App\Controllers\ProfileController;
use App\Models\UserModel;
use App\Services\SettingsInputPolicy;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

/** Wrong JSON types are client errors, never uncaught type errors. */
final class JsonInputTypesTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $home;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'erin', 'role' => 'admin', 'home_dir' => '/erin', 'auth_version' => 1]]);
        $this->home = config('Storage')->fileManagerRoot . '/erin';
        mkdir($this->home, 0700, true);
        file_put_contents($this->home . '/a.txt', 'a');
        session()->set(['isLoggedIn' => true, 'username' => 'erin', 'auth_version' => 1,
            'connection' => ['mode' => 'local'], 'permissions' => ['*']]);
    }

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public static function malformed(): iterable
    {
        yield 'chmod paths string' => [ApiDownloadController::class, 'chmod', ['paths' => 'Home/a.txt', 'mode' => '644']];
        yield 'chmod nested path' => [ApiDownloadController::class, 'chmod', ['paths' => [['Home/a.txt']], 'mode' => '644']];
        yield 'chmod mode list' => [ApiDownloadController::class, 'chmod', ['paths' => ['Home/a.txt'], 'mode' => ['644']]];
        yield 'chown paths string' => [ApiFileController::class, 'chown', ['paths' => 'Home/a.txt', 'user' => 'erin']];
        yield 'archive name list' => [ApiDownloadController::class, 'archive', ['paths' => ['Home/a.txt'], 'name' => ['x.zip']]];
        yield 'download paths string' => [ApiDownloadController::class, 'prepareSelection', ['paths' => 'Home/a.txt']];
        yield 'extract path list' => [ApiDownloadController::class, 'extract', ['path' => ['Home/a.zip']]];
        yield 'save content object' => [ApiFileController::class, 'save', ['path' => 'Home/a.txt', 'content' => ['a' => 1]]];
        yield 'move target list' => [ApiFileController::class, 'mv', ['from' => 'Home/a.txt', 'to' => ['Home/b.txt']]];
        yield 'delete path list' => [ApiFileController::class, 'rm', ['path' => ['Home/a.txt']]];
        yield 'share mode list' => [ApiShareController::class, 'shareCreate', ['path' => 'Home/a.txt', 'mode' => ['read']]];
        yield 'share password list' => [ApiShareController::class, 'shareCreate', ['path' => 'Home/a.txt', 'password' => ['secret']]];
        yield 'JSON list instead of object' => [ApiFileController::class, 'mkdir', ['Home/new']];
    }

    #[DataProvider('malformed')]
    public function testWrongTypesAreRejected(string $controller, string $method, array $body): void
    {
        $this->assertSame(422, $this->call(new $controller(), $method, $body)->getStatusCode());
        $this->assertSame('a', file_get_contents($this->home . '/a.txt'));
    }

    public function testPasswordChangeRejectsAList(): void
    {
        $response = $this->call(new ProfileController(), 'updatePassword', ['password' => ['x'], 'old_password' => 'y']);
        $this->assertSame(422, $response->getStatusCode());
    }

    public function testValidListsAndSinglePathsStillWork(): void
    {
        foreach ([['paths' => ['Home/a.txt'], 'mode' => '640'], ['path' => 'Home/a.txt', 'mode' => 600]] as $body) {
            $this->assertSame(200, $this->call(new ApiDownloadController(), 'chmod', $body)->getStatusCode());
        }
        clearstatcache();
        $this->assertSame(0600, fileperms($this->home . '/a.txt') & 0777);
    }

    public function testASelectionIsPreparedOnlyForExistingEntriesOfTheAccount(): void
    {
        file_put_contents($this->home . '/b.txt', 'b');
        $this->assertSame(404, $this->call(new ApiDownloadController(), 'prepareSelection', ['paths' => ['Home/a.txt', 'Home/no.txt']])->getStatusCode());
        $this->assertSame(400, $this->call(new ApiDownloadController(), 'prepareSelection', ['paths' => []])->getStatusCode());
        $response = $this->call(new ApiDownloadController(), 'prepareSelection', ['paths' => ['Home/a.txt', 'Home/b.txt']]);
        $id = json_decode((string)$response->getBody(), true)['id'];
        $this->assertSame(['Home/a.txt', 'Home/b.txt'], session('download_selections')[$id]);
    }

    public function testUnknownSettingsAreNotPersisted(): void
    {
        $result = (new SettingsInputPolicy())->normalize(['webdav_enabled' => true, 'unknown_flag' => 'x'], []);
        $this->assertSame(['webdav_enabled' => true], $result);
    }

    private function call(object $controller, string $method, array $body)
    {
        $request = Services::request(null, false);
        $request->setBody(json_encode($body));
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->{$method}();
    }
}
