<?php

namespace Tests\Unit;

use App\Services\MountService;
use App\Services\SettingsService;
use CodeIgniter\Test\CIUnitTestCase;

class MountServiceTest extends CIUnitTestCase
{
    private string $mountsPath;
    private string $settingsPath;
    private ?string $mountsBackup;
    private ?string $settingsBackup;
    private array $sessionBackup = [];
    private array $originalAllowlist = [];
    private string $allowedRoot;

    protected function setUp(): void
    {
        parent::setUp();

        helper('auth');

        $statePath = config('Storage')->state;
        $this->mountsPath = $statePath . '/mounts.php';
        $this->settingsPath = $statePath . '/settings.php';
        $this->mountsBackup = file_exists($this->mountsPath) ? file_get_contents($this->mountsPath) : null;
        $this->settingsBackup = file_exists($this->settingsPath) ? file_get_contents($this->settingsPath) : null;

        $session = session();
        $this->sessionBackup = [
            'username' => $session->get('username'),
            'permissions' => $session->get('permissions'),
        ];

        $session->set('username', 'test-user');
        $session->set('permissions', ['mount_external']);

        $this->originalAllowlist = config('App')->mountRootAllowlist ?? [];

        $this->allowedRoot = sys_get_temp_dir() . '/extplorer3-mount-' . bin2hex(random_bytes(8));
        mkdir($this->allowedRoot, 0777, true);

        $settingsService = new SettingsService();
        $settingsService->saveSettings([
            'mount_root_allowlist' => [],
        ]);

        config('App')->mountRootAllowlist = [$this->allowedRoot];

        // Start from a clean mounts file.
        if (file_exists($this->mountsPath)) {
            unlink($this->mountsPath);
        }
    }

    protected function tearDown(): void
    {
        parent::tearDown();

        $session = session();
        foreach ($this->sessionBackup as $key => $value) {
            if ($value === null) {
                $session->remove($key);
            } else {
                $session->set($key, $value);
            }
        }

        config('App')->mountRootAllowlist = $this->originalAllowlist;

        if ($this->mountsBackup === null) {
            if (file_exists($this->mountsPath)) {
                unlink($this->mountsPath);
            }
        } else {
            file_put_contents($this->mountsPath, $this->mountsBackup);
        }

        if ($this->settingsBackup === null) {
            if (file_exists($this->settingsPath)) {
                unlink($this->settingsPath);
            }
        } else {
            file_put_contents($this->settingsPath, $this->settingsBackup);
        }

        $this->removeDirectory($this->allowedRoot);
    }

    public function testUpdateLocalMountNormalizesPath(): void
    {
        $service = new MountService();

        $initialPath = $this->allowedRoot . '/initial';
        $updatedPath = $this->allowedRoot . '/updated';
        if (!is_dir($initialPath)) {
            mkdir($initialPath, 0777, true);
        }
        if (!is_dir($updatedPath)) {
            mkdir($updatedPath, 0777, true);
        }

        $id = $service->addMount('test-user', 'Initial Mount', 'local', [
            'path' => $initialPath,
        ]);

        $updated = $service->updateMount($id, 'test-user', 'Updated Mount', 'local', [
            'path' => $updatedPath,
        ]);

        $this->assertSame($id, $updated['id']);
        $this->assertSame('Updated Mount', $updated['name']);
        $this->assertSame('local', $updated['type']);

        $mount = $service->getMountForUser($id, 'test-user', false);
        $this->assertSame(realpath($updatedPath), $mount['config']['path']);
    }

    public function testTestMountReturnsNormalizedLocalPath(): void
    {
        $service = new MountService();

        $path = $this->allowedRoot . '/test-path';
        if (!is_dir($path)) {
            mkdir($path, 0777, true);
        }

        $result = $service->testMount('test-user', null, 'Test Mount', 'local', [
            'path' => $path,
        ]);

        $this->assertSame('success', $result['status']);
        $this->assertSame(realpath($path), $result['config']['path']);
    }

    private function removeDirectory(string $directory): void
    {
        if (!is_dir($directory) || is_link($directory)) {
            return;
        }
        foreach (scandir($directory) ?: [] as $entry) {
            if ($entry === '.' || $entry === '..') {
                continue;
            }
            $path = $directory . DIRECTORY_SEPARATOR . $entry;
            if (is_link($path) || is_file($path)) {
                unlink($path);
            } elseif (is_dir($path)) {
                $this->removeDirectory($path);
            }
        }
        rmdir($directory);
    }

    public function testMountOptionsNameTheAllowedTargets(): void
    {
        (new SettingsService())->saveSettings(['remote_endpoint_allowlist' => ['sftp://files.example.com:22']]);
        $options = (new MountService())->getMountOptions();
        $this->assertSame([$this->allowedRoot], $options['local_paths']);
        $this->assertSame([['protocol' => 'sftp', 'host' => 'files.example.com', 'port' => 22]], $options['endpoints']);
        $this->assertTrue($options['strict']);
    }
}
