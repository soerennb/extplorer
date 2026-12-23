<?php

namespace Tests\Unit;

use App\Filters\AuthFilter;
use App\Models\UserModel;
use App\Services\AuthenticationService;
use App\Services\DeviceSessionService;
use App\Services\RememberMeService;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use Tests\Support\StorageSandbox;

final class DeviceSessionServiceTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private DeviceSessionService $devices;

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        foreach (['alice', 'bob'] as $name) (new UserModel())->addUser($name, 'Correct-Password!1', 'user', '/', [], '', '', false);
        $this->devices = new DeviceSessionService();
    }

    protected function tearDown(): void
    {
        unset($_COOKIE[RememberMeService::COOKIE_NAME]);
        session()->destroy();
        $_SESSION = [];
        $this->sandbox->close();
        parent::tearDown();
    }

    /** Sign in like another browser and return what its session contains. */
    private function signIn(string $name = 'alice'): array
    {
        $_SESSION = [];
        $this->assertTrue((new AuthenticationService())->startLocalSession((new UserModel())->getUser($name)));
        return $_SESSION;
    }

    private function valid(array $session): bool
    {
        $_SESSION = $session;
        return (bool)(new \ReflectionMethod(AuthFilter::class, 'isCurrentSessionValid'))->invoke(new AuthFilter());
    }

    public function testAChangeToTheOwnAccountKeepsOnlyThisSessionWithTheNewRights(): void
    {
        $other = $this->signIn();
        $this->signIn();
        (new UserModel())->updateUser('alice', ['allowed_extensions' => 'pdf']);
        $auth = new AuthenticationService();
        $this->assertTrue($auth->continueAfterOwnChange(Services::request()));
        $own = $_SESSION;
        $this->assertSame('pdf', $own['allowed_extensions']);
        $this->assertTrue($this->valid($own));
        $this->assertFalse($this->valid($other));

        // Two changes: one of them came from somebody else.
        $_SESSION = $own;
        (new UserModel())->updateUser('alice', ['allowed_extensions' => '']);
        (new UserModel())->updateUser('alice', ['password' => 'Another-Password!1']);
        $this->assertFalse($auth->continueAfterOwnChange(Services::request()));
        $this->assertFalse($this->valid($own));

        $blocked = $this->signIn('bob');
        (new UserModel())->updateUser('bob', ['disabled' => true]);
        $this->assertFalse($auth->continueAfterOwnChange(Services::request()));
        $this->assertFalse($this->valid($blocked));
    }

    public function testTheListShowsOnlyTheOwnDevicesWithTheCurrentOneFirst(): void
    {
        $this->signIn('bob');
        $this->signIn();
        $second = $this->signIn();
        $items = $this->devices->forUser('alice', 1);
        $this->assertCount(2, $items);
        $this->assertSame([true, false], array_column($items, 'current'));
        $this->assertSame($second['device_session'], $items[0]['id']);
        $this->assertSame([], $this->devices->forUser('alice', 2), 'A new account version has ended these sessions.');
    }

    public function testAnEndedSessionIsRejectedAndOthersCannotEndIt(): void
    {
        $first = $this->signIn();
        $second = $this->signIn();
        $this->assertFalse($this->devices->end('bob', $first['device_session']));
        $this->assertTrue($this->valid($first));
        $this->assertTrue($this->devices->end('alice', $first['device_session']));
        $this->assertFalse($this->valid($first));
        $this->assertTrue($this->valid($second));
    }

    public function testEndingTheOthersAlsoCoversSessionsFromBeforeTheListAndRememberedDevices(): void
    {
        $other = $this->signIn();
        $response = Services::response(null, false);
        (new RememberMeService())->remember('alice', $response);
        $_COOKIE[RememberMeService::COOKIE_NAME] = $response->getCookie(RememberMeService::COOKIE_NAME)->getValue();
        $bob = $this->signIn('bob');
        $unlisted = $this->signIn();
        unset($unlisted['device_session']);
        $current = $this->signIn();

        $this->devices->endOthers('alice');

        $this->assertFalse($this->valid($other));
        $this->assertFalse($this->valid($unlisted));
        $this->assertTrue($this->valid($bob));
        $this->assertTrue($this->valid($current));
        $_SESSION = [];
        $this->assertFalse((new RememberMeService())->restore(Services::request(), Services::response(null, false)));
    }

    public function testASessionFromBeforeTheListIsAddedToIt(): void
    {
        $session = $this->signIn();
        $this->devices->end('alice', $session['device_session']);
        unset($session['device_session']);
        $this->assertTrue($this->valid($session));
        $this->assertCount(1, $this->devices->forUser('alice', 1));
    }

    public function testSeveralDevicesStaySignedInAndKeepTheirEntryWhenRestored(): void
    {
        $cookies = [];
        foreach ([0, 1] as $index) {
            $this->signIn();
            $response = Services::response(null, false);
            (new RememberMeService())->remember('alice', $response);
            $cookies[$index] = $response->getCookie(RememberMeService::COOKIE_NAME)->getValue();
        }
        foreach ($cookies as $cookie) {
            $_SESSION = [];
            $_COOKIE[RememberMeService::COOKIE_NAME] = $cookie;
            $this->assertTrue((new RememberMeService())->restore(Services::request(), Services::response(null, false)));
        }
        $items = $this->devices->forUser('alice', 1);
        $this->assertCount(2, $items);
        $this->assertSame([true, true], array_column($items, 'remembered'));
    }

    public function testAnUnwritableListDoesNotPreventSigningIn(): void
    {
        file_put_contents(config('Storage')->state . '/device_sessions.php', "<?php exit; ?>\nnot json");
        $session = $this->signIn();
        $this->assertTrue($session['isLoggedIn']);
        $this->assertArrayNotHasKey('device_session', $session);
    }

    public function testSigningOutRemovesTheEntry(): void
    {
        $this->signIn();
        (new AuthenticationService())->logout(Services::request(), Services::response(null, false));
        $this->assertSame([], $this->devices->forUser('alice', 1));
    }
}
