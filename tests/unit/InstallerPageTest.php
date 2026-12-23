<?php

namespace Tests\Unit;

use App\Controllers\Install;
use App\Models\UserModel;
use App\Services\InstallStateService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

final class InstallerPageTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        cache()->clean();
        $_SESSION = [];
    }

    protected function tearDown(): void
    {
        Services::superglobals()->setPostArray([]);
        session()->destroy();
        $_SESSION = [];
        $this->sandbox->close();
        parent::tearDown();
    }

    private function controller(string $locale, ?array $post = null): Install
    {
        Services::superglobals()->setPostArray($post ?? []);
        $request = Services::incomingrequest(null, false)->withMethod($post === null ? 'GET' : 'POST');
        $request->setHeader('Accept-Language', $locale);
        $controller = new Install();
        $controller->initController($request, Services::response(null, false), Services::logger());
        return $controller;
    }

    private function token(): string
    {
        return trim((string)file_get_contents((new InstallStateService())->tokenPath()));
    }

    public function testThePageIsTranslatedAndNamesTheConfiguredFolder(): void
    {
        $page = (string)$this->controller('de-DE,de;q=0.9')->index();
        $this->assertStringContainsString('<html lang="de">', $page);
        $this->assertStringContainsString('Administratorkonto anlegen', $page);
        $this->assertStringContainsString('EXTPLORER_WRITE_PATH/.extplorer-install-token', $page);
        $this->assertStringNotContainsString($this->sandbox->root, $page);
        $this->assertStringNotContainsString($this->token(), $page);
        preg_match_all('/<label[^>]+for="([^"]+)"/', $page, $labels);
        $this->assertCount(3, $labels[1]);
        foreach ($labels[1] as $id) $this->assertStringContainsString('id="' . $id . '"', $page);
        $this->assertDoesNotMatchRegularExpression('/\binstall_[a-z_]+\b/', strip_tags($page));
    }

    public function testACorrectTokenIsNotRequestedAgainAfterAnotherMistake(): void
    {
        $this->controller('en')->index();
        $token = $this->token();
        $page = (string)$this->controller('en', ['claim_token' => $token, 'username' => 'büro', 'password' => 'Installer-Pass!1'])->createAdmin();
        $this->assertStringContainsString('The installation token is correct.', $page);
        $this->assertStringNotContainsString('name="claim_token"', $page);
        $this->assertStringNotContainsString($token, $page . json_encode($_SESSION));
        $this->assertMatchesRegularExpression('/name="username"[^>]+aria-invalid="true"/', $page);

        $response = $this->controller('en', ['username' => 'buero', 'password' => 'Installer-Pass!1'])->createAdmin();
        $this->assertSame('eXtplorer 3 is set up. Sign in with the new administrator account.', session()->getFlashdata('message'));
        $this->assertStringEndsWith('login', $response->getHeaderLine('Location'));
        $this->assertSame('admin', (new UserModel())->getUser('buero')['role']);
    }

    public function testAWrongTokenIsMarkedAndNotAccepted(): void
    {
        $this->controller('en')->index();
        $page = (string)$this->controller('en', ['claim_token' => str_repeat('0', 64), 'username' => 'admin', 'password' => 'Installer-Pass!1'])->createAdmin();
        $this->assertMatchesRegularExpression('/name="claim_token"[^>]+aria-invalid="true"/', $page);
        $page = (string)$this->controller('en', ['username' => 'admin', 'password' => 'Installer-Pass!1'])->createAdmin();
        $this->assertStringContainsString('name="claim_token"', $page);
        $this->assertSame([], (new UserModel())->getUsers());
    }

    public function testEveryPlaceRequiresTheSamePhpVersion(): void
    {
        $composer = json_decode((string)file_get_contents(ROOTPATH . 'composer.json'), true);
        $this->assertSame(Install::MIN_PHP, $composer['config']['platform']['php']);
        foreach (['public/index.php', 'spark'] as $file) {
            preg_match('/\$minPhpVersion = \'([\d.]+)\'/', (string)file_get_contents(ROOTPATH . $file), $match);
            $this->assertSame($composer['config']['platform']['php'], $match[1] . '.0', $file);
        }
    }
}
