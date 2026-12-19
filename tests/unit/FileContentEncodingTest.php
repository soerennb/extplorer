<?php

namespace Tests\Unit;

use App\Controllers\ApiFileController;
use App\Models\UserModel;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

/**
 * The editor loads files through api/content. Binary data must be refused with
 * a readable error instead of breaking the JSON response.
 */
final class FileContentEncodingTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $home;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([[
            'username' => 'dana', 'role' => 'user', 'home_dir' => '/dana', 'auth_version' => 1,
            'allowed_extensions' => '', 'blocked_extensions' => '',
        ]]);
        $this->home = config('Storage')->fileManagerRoot . '/dana';
        mkdir($this->home, 0700, true);
        session()->set(['isLoggedIn' => true, 'username' => 'dana', 'auth_version' => 1,
            'connection' => ['mode' => 'local'], 'allowed_extensions' => '', 'blocked_extensions' => '',
            'permissions' => ['read', 'write']]);
    }

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testTextFileContentIsReturned(): void
    {
        file_put_contents($this->home . '/notes.md', "# Grüße\n");

        $response = $this->content('Home/notes.md');

        $this->assertSame(200, $response->getStatusCode());
        $this->assertSame("# Grüße\n", json_decode($response->getBody(), true)['content']);
    }

    public function testBinaryFileIsRefusedWithReadableError(): void
    {
        file_put_contents($this->home . '/index.php', "\xDA\x10G\r\xF7\x9E\xBE\x00P");

        $response = $this->content('Home/index.php');

        $this->assertSame(415, $response->getStatusCode());
        $body = json_decode($response->getBody(), true);
        $this->assertIsArray($body);
        $this->assertStringContainsString('not a UTF-8 text file', json_encode($body));
    }

    private function content(string $path)
    {
        $request = Services::request(null, false);
        $request->setGlobal('get', ['path' => $path]);
        $controller = new ApiFileController();
        $controller->initController($request, Services::response(), Services::logger());
        return $controller->content();
    }
}
