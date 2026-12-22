<?php

namespace Tests\Unit;

use App\Services\VFS\DirectoryAnchor;
use App\Services\VFS\LocalAdapter;
use CodeIgniter\Test\CIUnitTestCase;
use Tests\Support\StorageSandbox;

/** Another process replaces a managed folder with a symbolic link while an operation runs. */
final class LocalAdapterRaceTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $root;
    private string $outside;

    protected function setUp(): void
    {
        parent::setUp();
        if (DIRECTORY_SEPARATOR === '\\') $this->markTestSkipped('Symbolic links require privileges on Windows.');
        $this->sandbox = new StorageSandbox();
        $this->root = (string)realpath(config('Storage')->fileManagerRoot);
        $this->outside = (string)realpath($this->sandbox->root) . '/outside';
        mkdir($this->root . '/folder');
        mkdir($this->outside);
        file_put_contents($this->root . '/folder/file.txt', 'inside');
        file_put_contents($this->outside . '/file.txt', 'outside');
    }

    protected function tearDown(): void
    {
        if (isset($this->sandbox)) $this->sandbox->close();
        parent::tearDown();
    }

    private function swap(): void
    {
        rename($this->root . '/folder', $this->root . '/moved');
        symlink($this->outside, $this->root . '/folder');
    }

    public function testSwapWhileStagingLeavesOutsideFilesUntouched(): void
    {
        SwappingStream::$onRead = $this->swap(...);
        stream_wrapper_register('swapping', SwappingStream::class);
        $source = fopen('swapping://source', 'rb');
        $cwd = getcwd();
        try {
            (new LocalAdapter($this->root))->writeStream('folder/file.txt', $source);
            $this->fail('A replaced folder must not receive the file.');
        } catch (\RuntimeException $error) {
            $this->assertStringContainsString('changed during the operation', $error->getMessage());
        } finally {
            fclose($source);
            stream_wrapper_unregister('swapping');
        }
        $this->assertSame($cwd, getcwd());
        $this->assertSame(['file.txt'], array_values(array_diff(scandir($this->outside), ['.', '..'])));
        $this->assertSame('outside', file_get_contents($this->outside . '/file.txt'));
        $this->assertSame('inside', file_get_contents($this->root . '/moved/file.txt'));
    }

    public function testAnchorRefusesLinksAndRecognizesReplacedFiles(): void
    {
        $folder = $this->root . '/folder';
        $stream = fopen($this->outside . '/file.txt', 'rb');
        $this->assertFalse(DirectoryAnchor::within($folder, static fn(): bool => DirectoryAnchor::holds('file.txt', $stream)));
        unlink($folder . '/file.txt');
        symlink($this->outside . '/file.txt', $folder . '/file.txt');
        $this->assertFalse(DirectoryAnchor::within($folder, static fn(): bool => DirectoryAnchor::holds('file.txt', $stream)));
        fclose($stream);

        $this->swap();
        $this->expectException(\RuntimeException::class);
        DirectoryAnchor::within($folder, static fn(): bool => unlink('./file.txt'));
    }

    public function testContinuousSwappingNeverCrossesTheBoundary(): void
    {
        $until = microtime(true) + 3;
        $swapper = proc_open([PHP_BINARY, '-r', <<<'PHP'
            [, $root, $outside, $until] = $argv;
            while (microtime(true) < (float)$until) {
                rename("$root/folder", "$root/moved"); symlink($outside, "$root/folder");
                unlink("$root/folder"); rename("$root/moved", "$root/folder");
            }
            PHP, $this->root, $this->outside, (string)$until], [], $pipes);
        $adapter = new LocalAdapter($this->root);
        $succeeded = 0;
        for ($step = 0; microtime(true) < $until - 0.2; $step++) {
            try {
                match ($step % 4) {
                    0 => $this->assertSame('inside', stream_get_contents($adapter->openReadStream('folder/file.txt'))),
                    1 => $adapter->writeFile('folder/file.txt', 'inside'),
                    2 => $adapter->copy('folder/file.txt', 'copy.txt') && $this->assertSame('inside', file_get_contents($this->root . '/copy.txt')),
                    3 => $adapter->writeFile('folder/extra.txt', 'inside') && $adapter->delete('folder/extra.txt'),
                };
                $succeeded++;
            } catch (\PHPUnit\Framework\Exception $error) {
                throw $error;
            } catch (\Exception) {
                // Refusing the operation is the expected outcome of a detected swap.
            }
        }
        proc_close($swapper);
        $this->assertGreaterThan(0, $succeeded);
        $this->assertSame(['file.txt'], array_values(array_diff(scandir($this->outside), ['.', '..'])));
        $this->assertSame('outside', file_get_contents($this->outside . '/file.txt'));
    }
}

/** Runs a callback once when it is first read. */
final class SwappingStream
{
    /** @var (\Closure(): void)|null */
    public static ?\Closure $onRead = null;
    /** @var resource|null */
    public $context;

    public function stream_open(): bool { return true; }
    public function stream_stat(): array { return []; }
    public function stream_eof(): bool { return self::$onRead === null; }

    public function stream_read(int $length): string
    {
        if (self::$onRead !== null) (self::$onRead)();
        self::$onRead = null;
        return 'attacker visible content';
    }
}
