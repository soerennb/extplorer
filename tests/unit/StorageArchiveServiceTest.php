<?php

namespace Tests\Unit;

use App\Services\StorageArchiveService;
use CodeIgniter\Test\CIUnitTestCase;
use RuntimeException;
use Tests\Support\StorageSandbox;
use ZipArchive;

final class StorageArchiveServiceTest extends CIUnitTestCase
{
    private ?StorageSandbox $sandbox = null;

    protected function tearDown(): void
    {
        $this->sandbox?->close();
        parent::tearDown();
    }

    public function testBackupVerifiesButSymbolicLinkEntriesAreRejected(): void
    {
        $this->sandbox = new StorageSandbox();
        file_put_contents(config('Storage')->fileManagerRoot . '/note.txt', 'content');
        $service = new StorageArchiveService();
        $archive = $service->backup(config('Storage')->backups . '/test.zip')['path'];
        $this->assertTrue($service->verify($archive)['valid']);

        $zip = new ZipArchive();
        $this->assertTrue($zip->open($archive));
        $name = null;
        for ($index = 0; $index < $zip->numFiles; $index++) {
            if (str_ends_with((string)$zip->getNameIndex($index), '/note.txt')) $name = $zip->getNameIndex($index);
        }
        $this->assertIsString($name);
        $this->assertTrue($zip->setExternalAttributesName($name, ZipArchive::OPSYS_UNIX, 0120777 << 16));
        $zip->close();

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('unsafe entry');
        $service->verify($archive);
    }
}
