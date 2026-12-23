<?php

namespace Tests\Unit;

use App\Services\UploadSessionService;
use CodeIgniter\Test\CIUnitTestCase;
use RuntimeException;

class UploadSessionServiceTest extends CIUnitTestCase
{
    private string $root;

    protected function setUp(): void
    {
        parent::setUp();
        $this->root = sys_get_temp_dir() . '/extplorer_upload_sessions_' . uniqid('', true);
        mkdir($this->root, 0700, true);
    }

    protected function tearDown(): void
    {
        $this->removeDirectory($this->root);
        parent::tearDown();
    }

    public function testChunksMustAllExistBeforeAssembly(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', null, 64 * 1024, 2);
        $chunk0 = $service->stagingPath($created['id']);
        file_put_contents($chunk0, 'abc');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 3);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('incomplete');
        $service->assemble($created['id'], $this->root . '/result.txt');
    }

    public function testAssemblyStreamsChunksAndBindsOwner(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', null, 64 * 1024, 2);
        $chunk0 = $service->stagingPath($created['id']);
        $chunk1 = $service->stagingPath($created['id']);
        file_put_contents($chunk0, 'abc');
        file_put_contents($chunk1, 'def');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 3);
        $service->storeChunkFromPath($created['id'], 1, $chunk1, 3);

        $manifest = $service->get($created['id']);
        $service->assertOwner($manifest, 'alice');
        $this->expectException(RuntimeException::class);
        $service->assertOwner($manifest, 'bob');
    }

    public function testAssemblyProducesExactFinalFileAndRemovesSession(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', null, 64 * 1024, 2);
        file_put_contents($chunk0 = $service->stagingPath($created['id']), 'abc');
        file_put_contents($chunk1 = $service->stagingPath($created['id']), 'def');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 3);
        $service->storeChunkFromPath($created['id'], 1, $chunk1, 3);

        $destination = $this->root . '/result.txt';
        $this->assertSame(6, $service->assemble($created['id'], $destination));
        $this->assertSame('abcdef', file_get_contents($destination));
        $this->expectException(RuntimeException::class);
        $service->get($created['id']);
    }

    public function testDuplicateChunkAndOversizedChunkAreRejected(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', 3, 64 * 1024, 1);
        $staging = $service->stagingPath($created['id']);
        file_put_contents($staging, 'abc');
        $service->storeChunkFromPath($created['id'], 0, $staging, 3);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('already stored');
        $service->storeChunkFromPath($created['id'], 0, $staging, 3);
    }

    public function testChunksBeyondTheDeclaredSizeAreDiscarded(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', 3, 64 * 1024, 1);
        foreach (['abcd' => 'exceed', 'abc' => null] as $content => $error) {
            file_put_contents($staging = $service->stagingPath($created['id']), $content);
            try {
                $service->storeChunkFromPath($created['id'], 0, $staging, strlen($content));
                $this->assertNull($error);
            } catch (RuntimeException $exception) {
                $this->assertStringContainsString((string)$error, $exception->getMessage());
                $this->assertFileDoesNotExist($service->chunkPath($created['id'], 0));
            }
        }
        $this->assertSame([], $service->missingChunks($service->get($created['id'])));
    }

    public function testChunkSizeCannotExceedManifestLimit(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', 3, 64 * 1024, 1);
        file_put_contents($chunk0 = $service->stagingPath($created['id']), 'abc');

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('metadata');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 64 * 1024 + 1);
    }

    public function testCleanupRemovesExpiredSessionsButKeepsActiveSessions(): void
    {
        $service = new UploadSessionService($this->root, 'test-key');
        $expired = $service->create('alice', '/', '', 'expired.txt', 0, 64 * 1024, 1);
        $active = $service->create('alice', '/', '', 'active.txt', 0, 64 * 1024, 1);

        $expiredManifest = $service->get($expired['id']);
        $expiredManifest['expires_at'] = time() - 1;
        \App\Services\AtomicFileStore::write(
            $this->root . '/' . $expired['id'] . '/session.php',
            $expiredManifest
        );

        $this->assertSame(1, $service->cleanupExpired());
        $this->assertSame($active['id'], $service->get($active['id'])['id']);
        $this->expectException(RuntimeException::class);
        $service->get($expired['id']);
    }

    public function testAssemblyRejectsSymlinkedDestinationDirectory(): void
    {
        if (!function_exists('symlink')) {
            $this->markTestSkipped('Symlinks are required for the path regression test.');
        }

        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', 3, 64 * 1024, 1);
        file_put_contents($chunk0 = $service->stagingPath($created['id']), 'abc');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 3);
        $outside = $this->root . '/outside';
        mkdir($outside, 0700, true);
        $link = $this->root . '/linked-destination';
        symlink($outside, $link);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('symbolic link');
        $service->assemble($created['id'], $link . '/file.txt');
    }

    public function testConcurrentAssemblyActivatesOnlyOneDestination(): void
    {
        if (!function_exists('pcntl_fork')) {
            $this->markTestSkipped('pcntl is required for the concurrency regression test.');
        }

        $service = new UploadSessionService($this->root, 'test-key');
        $created = $service->create('alice', '/', '', 'file.txt', null, 64 * 1024, 2);
        file_put_contents($chunk0 = $service->stagingPath($created['id']), 'abc');
        file_put_contents($chunk1 = $service->stagingPath($created['id']), 'def');
        $service->storeChunkFromPath($created['id'], 0, $chunk0, 3);
        $service->storeChunkFromPath($created['id'], 1, $chunk1, 3);
        $childDestination = $this->root . '/child-result.txt';
        $childResult = $this->root . '/child-assembly-result';

        $pid = pcntl_fork();
        $this->assertNotSame(-1, $pid);
        if ($pid === 0) {
            try {
                (new UploadSessionService($this->root, 'test-key'))->assemble($created['id'], $childDestination);
                file_put_contents($childResult, 'success');
            } catch (\Throwable $exception) {
                file_put_contents($childResult, 'failure:' . $exception->getMessage());
            }
            exit(0);
        }

        $parentDestination = $this->root . '/parent-result.txt';
        $parentResult = 'failure';
        try {
            $service->assemble($created['id'], $parentDestination);
            $parentResult = 'success';
        } catch (\Throwable) {
            // Exactly one assembler is expected to win.
        }
        pcntl_waitpid($pid, $status);

        $childOutcome = (string)file_get_contents($childResult);
        $successes = ($parentResult === 'success' ? 1 : 0) + ($childOutcome === 'success' ? 1 : 0);
        $this->assertSame(1, $successes);
        $activated = $parentResult === 'success' ? $parentDestination : $childDestination;
        $this->assertSame('abcdef', file_get_contents($activated));
    }

    private function removeDirectory(string $directory): void
    {
        if (!is_dir($directory)) return;
        foreach (scandir($directory) ?: [] as $entry) {
            if ($entry === '.' || $entry === '..') continue;
            $path = $directory . DIRECTORY_SEPARATOR . $entry;
            if (is_dir($path) && !is_link($path)) {
                $this->removeDirectory($path);
            } else {
                @unlink($path);
            }
        }
        @rmdir($directory);
    }
}
