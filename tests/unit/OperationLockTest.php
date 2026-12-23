<?php

namespace Tests\Unit;

use App\Services\OperationLock;
use CodeIgniter\Test\CIUnitTestCase;
use Tests\Support\StorageSandbox;

final class OperationLockTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $directory;

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        $this->directory = config('Storage')->runtime . '/locks';
        mkdir($this->directory, 0700, true);
    }

    protected function tearDown(): void
    {
        $this->sandbox->close();
        parent::tearDown();
    }

    public function testOnlyOldUnusedLockFilesAreRemoved(): void
    {
        foreach (['old', 'held', 'recent'] as $name) touch($this->directory . "/.{$name}.lock", $name === 'recent' ? time() : time() - 90000);
        OperationLock::run($this->directory . '/.held.lock', function (): void {
            $this->assertSame(1, OperationLock::removeUnused($this->directory . '/.*.lock'));
        });
        $this->assertFileDoesNotExist($this->directory . '/.old.lock');
        $this->assertFileExists($this->directory . '/.held.lock');
        $this->assertFileExists($this->directory . '/.recent.lock');
    }

    public function testOperationsStayExclusiveWhileLockFilesAreRemoved(): void
    {
        $counter = $this->directory . '/counter';
        file_put_contents($counter, '0');
        $worker = 'foreach (["PrivateFileTree", "OperationLock"] as $class) require $argv[1] . "/app/Services/$class.php";'
            . 'for ($i = 0; $i < 300; $i++) App\Services\OperationLock::run($argv[2] . "/.counter.lock", function () use ($argv) {'
            . ' $value = (int)file_get_contents($argv[2] . "/counter"); usleep(50); file_put_contents($argv[2] . "/counter", $value + 1); });';
        $processes = [];
        for ($index = 0; $index < 3; $index++) {
            $process = proc_open([PHP_BINARY, '-r', $worker, '--', rtrim(ROOTPATH, '/'), $this->directory], [], $pipes);
            $this->assertIsResource($process);
            $processes[] = $process;
        }
        $removed = 0;
        do {
            $removed += OperationLock::removeUnused($this->directory . '/.*.lock', -1);
            $running = array_filter($processes, static fn($process): bool => proc_get_status($process)['running']);
            usleep(20);
        } while ($running !== []);

        $this->assertSame('900', file_get_contents($counter));
        $this->assertGreaterThan(0, $removed);
    }
}
