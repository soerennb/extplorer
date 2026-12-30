<?php

namespace Tests\Unit;

use App\Controllers\ApiShareController;
use App\Controllers\ShareController;
use App\Models\UserModel;
use App\Services\SettingsService;
use App\Services\ShareService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

/** Share passwords protect public links against online guessing. */
final class SharePasswordPolicyTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'pia', 'role' => 'user', 'home_dir' => '/pia', 'auth_version' => 1]]);
        mkdir(config('Storage')->fileManagerRoot . '/pia/report', 0700, true);
        session()->set(['isLoggedIn' => true, 'username' => 'pia', 'permissions' => ['read', 'share'], 'auth_version' => 1,
            'connection' => ['mode' => 'local']]);
    }

    protected function tearDown(): void
    {
        $_POST = [];
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testWeakOrMalformedSharePasswordsAreRejected(): void
    {
        foreach (['a', '       ', '1234567', ['secret-password'], 12345678] as $password) {
            $this->assertSame(422, $this->create(['path' => 'Home/report', 'password' => $password]), json_encode($password));
        }
        $this->assertSame([], (new ShareService())->listUserShares('pia'));
        $this->assertSame(200, $this->create(['path' => 'Home/report', 'password' => 'correct horse']));
        $this->assertSame(200, $this->create(['path' => 'Home/report']));
    }

    public function testAnExpiredLinkCanBeRenewed(): void
    {
        $shares = new ShareService();
        $hash = $shares->createShare('Home/report', 'pia', null, time() - 60)['hash'];
        $this->assertNull($shares->getShare($hash));
        $request = Services::request(null, false);
        $request->setBody(json_encode(['hash' => $hash, 'expires' => time() + 3600]));
        $controller = new ApiShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        $this->assertSame(200, $controller->shareUpdate()->getStatusCode());
        $this->assertNotNull($shares->getShare($hash));
    }

    public function testMalformedPasswordSubmissionIsAnOrdinaryFailure(): void
    {
        $hash = (new ShareService())->createShare('Home/report', 'pia', 'correct horse')['hash'];
        $_POST = ['password' => ['correct horse']];
        $request = Services::request(null, false);
        $request->setGlobal('post', $_POST);
        $controller = new ShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());

        $response = $controller->auth($hash);

        $this->assertLessThan(500, $response->getStatusCode());
        $this->assertNull(session('share_verified_' . $hash));
    }

    public function testChangingThePasswordEndsTheAccessOfVerifiedVisitors(): void
    {
        file_put_contents(config('Storage')->fileManagerRoot . '/pia/report/notes.txt', 'content');
        $hash = (new ShareService())->createShare('Home/report', 'pia', 'correct horse')['hash'];
        $this->assertFalse($this->hasAccess($hash));
        $this->enter($hash, 'correct horse');
        $this->assertTrue($this->hasAccess($hash));

        // Other changes of the link keep the visitors.
        $this->assertSame(200, $this->update(['hash' => $hash, 'expires' => time() + 7200]));
        $this->assertTrue($this->hasAccess($hash));

        $this->assertSame(200, $this->update(['hash' => $hash, 'password' => 'battery staple']));
        $this->assertFalse($this->hasAccess($hash));
        $this->enter($hash, 'correct horse');
        $this->assertFalse($this->hasAccess($hash));
        $this->enter($hash, 'battery staple');
        $this->assertTrue($this->hasAccess($hash));
    }

    public function testRemovingAndSettingThePasswordAgainEndsTheAccessOfVerifiedVisitors(): void
    {
        $hash = (new ShareService())->createShare('Home/report', 'pia', 'correct horse')['hash'];
        $this->enter($hash, 'correct horse');
        $verified = session('share_verified_' . $hash);

        $this->assertSame(200, $this->update(['hash' => $hash, 'remove_password' => true]));
        $this->assertSame(200, $this->visitor()->ls($hash)->getStatusCode());
        $this->assertSame(200, $this->update(['hash' => $hash, 'password' => 'correct horse']));
        $this->assertSame(403, $this->visitor()->ls($hash)->getStatusCode());

        // Sessions of earlier releases do not name the password they verified.
        unset($verified['password']);
        session()->set('share_verified_' . $hash, $verified);
        $this->assertSame(403, $this->visitor()->ls($hash)->getStatusCode());
    }

    public function testChangingThePasswordStopsUploadsOfVerifiedVisitors(): void
    {
        (new SettingsService())->saveSettings(['allow_public_uploads' => true]);
        (new UserModel())->saveRoles(['user' => ['read', 'share', 'upload']]);
        session()->set('permissions', ['read', 'share', 'upload']);
        $hash = (new ShareService())->createShare('Home/report', 'pia', 'correct horse', null, 'upload')['hash'];
        $this->enter($hash, 'correct horse');
        $this->assertNotSame(403, $this->visitor()->upload($hash)->getStatusCode());
        $this->assertSame(200, $this->update(['hash' => $hash, 'password' => 'battery staple']));
        $this->assertSame(403, $this->visitor()->upload($hash)->getStatusCode());
    }

    /** The page, the listing and the download of a link must always agree. */
    private function hasAccess(string $hash): bool
    {
        $listing = $this->visitor()->ls($hash)->getStatusCode() === 200;
        $page = $this->visitor()->index($hash);
        $this->assertSame($listing, !str_contains(is_string($page) ? $page : (string)$page->getBody(), 'type="password"'));
        $download = $this->visitor(['path' => 'notes.txt'])->download($hash)->getStatusCode() === 200;
        $this->assertSame($listing, $download);
        return $listing;
    }

    private function enter(string $hash, string $password): void
    {
        $this->visitor([], ['password' => $password])->auth($hash);
    }

    private function visitor(array $get = [], array $post = []): ShareController
    {
        $request = Services::request(null, false);
        $request->setGlobal('get', $get);
        $request->setGlobal('post', $post);
        $controller = new ShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller;
    }

    private function update(array $body): int
    {
        $request = Services::request(null, false);
        $request->setBody(json_encode($body));
        $controller = new ApiShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->shareUpdate()->getStatusCode();
    }

    private function create(array $body): int
    {
        $request = Services::request(null, false);
        $request->setBody(json_encode($body));
        $controller = new ApiShareController();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller->shareCreate()->getStatusCode();
    }
}
