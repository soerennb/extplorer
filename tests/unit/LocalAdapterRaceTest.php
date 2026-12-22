<?php

namespace Tests\Unit;

use App\Services\StreamDownloadResponse;
use App\Services\TrashService;
use App\Services\VersionService;
use App\Services\VFS\DirectoryAnchor;
use App\Services\VFS\LocalAdapter;
use App\Services\VFS\PrivateStaging;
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

    public function testDownloadsAndPrivateCopiesUseTheOpenedFile(): void
    {
        chmod($this->root . '/folder/file.txt', 0640);
        touch($this->root . '/folder/file.txt', 1700000000);
        $adapter = new LocalAdapter($this->root);
        $staging = new PrivateStaging();
        $copy = $staging->add($adapter, 'folder/file.txt');
        $response = new StreamDownloadResponse('file.txt', $adapter->openReadStream('folder/file.txt'));
        $this->swap();

        $this->assertSame('inside', file_get_contents($copy));
        $this->assertSame([1700000000, 0640], [filemtime($copy), fileperms($copy) & 0777]);
        $this->assertSame(6, $response->getContentLength());
        ob_start();
        $response->sendBody();
        $this->assertSame('inside', ob_get_clean());

        $directory = $staging->directory;
        unset($staging);
        $this->assertDirectoryDoesNotExist($directory);
    }

    public function testOperationsWithPhysicalPathsRefuseReplacedFolders(): void
    {
        $physical = $this->root . '/folder/file.txt';
        $this->swap();
        $refused = 0;
        foreach ([
            fn() => (new VersionService('racer'))->createVersion($physical, 'folder/file.txt'),
            fn() => DirectoryAnchor::replace($physical, static fn($output) => fwrite($output, 'changed')),
            fn() => DirectoryAnchor::makeDirectory($this->root . '/folder/new'),
        ] as $operation) {
            try { $operation(); } catch (\RuntimeException) { $refused++; }
        }
        $this->assertSame(3, $refused);
        $this->assertSame([], (new VersionService('racer'))->listVersions('folder/file.txt'));
        $this->assertSame(['file.txt'], array_values(array_diff(scandir($this->outside), ['.', '..'])));
        $this->assertSame('outside', file_get_contents($this->outside . '/file.txt'));
    }

    public function testRecursivePermissionChangesSkipLinksAndReachNestedEntries(): void
    {
        mkdir($this->root . '/folder/sub');
        file_put_contents($this->root . '/folder/sub/deep.txt', 'deep');
        symlink($this->outside . '/file.txt', $this->root . '/folder/link');
        chmod($this->outside . '/file.txt', 0600);

        $this->assertTrue((new LocalAdapter($this->root))->chmod('folder', 0750, true));
        clearstatcache();
        foreach (['folder', 'folder/file.txt', 'folder/sub', 'folder/sub/deep.txt'] as $entry) {
            $this->assertSame(0750, fileperms($this->root . '/' . $entry) & 0777, $entry);
        }
        $this->assertSame(0600, fileperms($this->outside . '/file.txt') & 0777);
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('archiveFormats')]
    public function testArchivesRoundTripAndRefuseLinks(string $format): void
    {
        mkdir($this->root . '/folder/sub');
        file_put_contents($this->root . '/folder/sub/deep.txt', 'deep');
        file_put_contents($this->root . '/single.txt', 'single');
        $adapter = new LocalAdapter($this->root);

        $this->assertTrue($adapter->archive(['folder', 'single.txt'], 'result.' . $format));
        $this->assertSame(0666 & ~umask(), fileperms($this->root . '/result.' . $format) & 0777);
        $this->assertTrue($adapter->extract('result.' . $format, 'unpacked'));
        // TAR archives contain the contents of a selected folder, ZIP archives the folder itself.
        $prefix = $this->root . '/unpacked/' . ($format === 'zip' ? 'folder/' : '');
        $this->assertSame('inside', file_get_contents($prefix . 'file.txt'));
        $this->assertSame('deep', file_get_contents($prefix . 'sub/deep.txt'));
        $this->assertSame('single', file_get_contents($this->root . '/unpacked/single.txt'));

        symlink($this->outside, $this->root . '/folder/sub/link');
        try {
            $adapter->archive(['folder'], 'linked.' . $format);
            $this->fail('Links must not be archived.');
        } catch (\Exception $error) {
            $this->assertStringContainsString('symbolic links', $error->getMessage());
        }
        $this->assertFileDoesNotExist($this->root . '/linked.' . $format);
        $this->assertSame([], glob(config('Storage')->runtime . '/.extplorer-staging-*'));
    }

    public static function archiveFormats(): array
    {
        return [['zip'], ['tar'], ['tar.gz']];
    }

    private function zipped(string $name): string
    {
        $zip = new \ZipArchive();
        if ($zip->open($this->root . '/' . $name) !== true) return '';
        $content = '';
        for ($index = 0; $index < $zip->numFiles; $index++) $content .= $zip->getFromIndex($index);
        $zip->close();
        return $content;
    }

    public function testContinuousSwappingNeverCrossesTheBoundary(): void
    {
        $adapter = new LocalAdapter($this->root);
        $trash = new TrashService('racer');
        file_put_contents($this->root . '/folder/spare.txt', 'inside');
        file_put_contents($this->root . '/payload.txt', 'inside');
        $adapter->archive(['payload.txt'], 'payload.zip');
        $until = microtime(true) + 3;
        $swapper = proc_open([PHP_BINARY, '-r', <<<'PHP'
            [, $root, $outside, $until] = $argv;
            while (microtime(true) < (float)$until) {
                rename("$root/folder", "$root/moved"); symlink($outside, "$root/folder");
                unlink("$root/folder"); rename("$root/moved", "$root/folder");
            }
            PHP, $this->root, $this->outside, (string)$until], [], $pipes);
        $succeeded = 0;
        for ($step = 0; microtime(true) < $until - 0.2; $step++) {
            try {
                match ($step % 7) {
                    0 => $this->assertSame('inside', stream_get_contents($adapter->openReadStream('folder/file.txt'))),
                    1 => $adapter->writeFile('folder/file.txt', 'inside'),
                    2 => $adapter->copy('folder/file.txt', 'copy.txt') && $this->assertSame('inside', file_get_contents($this->root . '/copy.txt')),
                    3 => $adapter->writeFile('folder/extra.txt', 'inside') && $adapter->delete('folder/extra.txt'),
                    4 => $adapter->archive(['folder'], 'race.zip') && $this->assertStringNotContainsString('outside', $this->zipped('race.zip')),
                    5 => $adapter->extract('payload.zip', 'folder'),
                    6 => $trash->restore($trash->moveToTrash($adapter->resolvePath('folder/spare.txt'), 'folder/spare.txt'), $adapter),
                };
                $succeeded++;
            } catch (\PHPUnit\Framework\Exception $error) {
                throw $error;
            } catch (\Exception) {
                // Refusing the operation is the expected outcome of a detected swap.
            }
        }
        proc_close($swapper);
        $this->assertSame([], glob(config('Storage')->runtime . '/.extplorer-staging-*'));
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
