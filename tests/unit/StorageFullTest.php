<?php

namespace Tests\Unit;

use App\Controllers\ApiResponseTrait;
use App\Services\StorageFullDetector;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;

final class StorageFullTest extends CIUnitTestCase
{
    public function testAFullDiskIsReportedAs507WithATranslation(): void
    {
        $controller = new class {
            use ApiResponseTrait;

            public $request;
            public $response;

            public function answer(\Throwable $exception)
            {
                return $this->failWith($exception);
            }
        };
        $controller->request = Services::request();
        $controller->response = Services::response(null, false);
        $response = $controller->answer(new \RuntimeException('Unable to store the file.', 0, $this->writeError()));
        $body = json_decode($response->getBody(), true);
        $this->assertSame([507, 'storage_full', 'error_storage_full', StorageFullDetector::MESSAGE],
            [$response->getStatusCode(), $body['error'], $body['message_key'], $body['messages']['error']]);
    }

    public function testWebDavAnswers507ForNewAndExistingFiles(): void
    {
        $wrapper = new class {
            /** @var resource|null */
            public $context;

            public function stream_open(): bool { return true; }
            public function stream_eof(): bool { return false; }
            public function stream_read(): string { throw new \ErrorException('fwrite(): Write of 5 bytes failed with errno=28 No space left on device'); }
        };
        stream_wrapper_register('fulldisk', $wrapper::class);
        $sandbox = new \Tests\Support\StorageSandbox();
        try {
            $root = config('Storage')->fileManagerRoot;
            file_put_contents($root . '/old.txt', 'old');
            $directory = new \App\Services\Dav\SafeDirectory($root, $root, null, new \App\Services\DavWritePolicy('alice', $root, '', '', 0, 0));
            $writes = [
                static fn($data) => $directory->createFile('new.txt', $data),
                static fn($data) => $directory->getChild('old.txt')->put($data),
            ];
            foreach ($writes as $write) {
                try {
                    $write(fopen('fulldisk://x', 'rb'));
                    $this->fail('The write did not fail.');
                } catch (\Sabre\DAV\Exception\InsufficientStorage $exception) {
                    $this->assertSame(507, $exception->getHTTPCode());
                }
            }
            $this->assertSame('old', file_get_contents($root . '/old.txt'));
            $this->assertFileDoesNotExist($root . '/new.txt');
        } finally {
            $sandbox->close();
            stream_wrapper_unregister('fulldisk');
        }
    }

    /** The real warning of PHP, not a copy of its text. */
    private function writeError(): \Throwable
    {
        if (!is_writable('/dev/full')) $this->markTestSkipped('/dev/full is not available.');
        set_error_handler(static fn(int $level, string $message) => throw new \ErrorException($message, 0, $level));
        $file = fopen('/dev/full', 'wb');
        try {
            fwrite($file, 'x');
        } catch (\ErrorException $exception) {
            return $exception;
        } finally {
            restore_error_handler();
            fclose($file);
        }
        $this->fail('The write did not fail.');
    }

    public static function messages(): array
    {
        return [
            ['fwrite(): Write of 131072 bytes failed with errno=28 No space left on device', true],
            ['file_put_contents(): Only -1 of 5 bytes written, possibly out of free disk space', true],
            ['fwrite(): Write of 5 bytes failed with errno=122 Disk quota exceeded', true],
            ['fwrite(): Write of 5 bytes failed with errno=13 Permission denied', false],
            ['Upload would exceed the configured per-user storage quota.', false],
        ];
    }

    #[DataProvider('messages')]
    public function testOnlyMissingSpaceIsRecognized(string $message, bool $full): void
    {
        $this->assertSame($full, StorageFullDetector::matches($message));
    }
}
