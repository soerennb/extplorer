<?php

namespace Tests\Unit;

use App\Controllers\ApiDownloadController;
use App\Models\UserModel;
use App\Services\ArchiveContents;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class ArchiveContentsTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $home;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'erin', 'role' => 'user', 'home_dir' => '/erin', 'auth_version' => 1]]);
        $this->home = config('Storage')->fileManagerRoot . '/erin';
        mkdir($this->home, 0700, true);
        session()->set(['isLoggedIn' => true, 'username' => 'erin', 'home_dir' => '/erin', 'connection' => ['mode' => 'local'], 'permissions' => ['read']]);
    }

    protected function tearDown(): void
    {
        Services::request()->setGlobal('get', []);
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public static function formats(): iterable
    {
        foreach (['zip', 'tar', 'tar.gz'] as $format) yield $format => [$format];
    }

    #[DataProvider('formats')]
    public function testListsFilesAndEmptyFoldersWithoutUnpacking(string $format): void
    {
        $long = str_repeat('long-folder-name/', 9) . 'ende-ü.txt';
        $files = ['b10.txt' => '1234567890', 'b2.txt' => '', $long => str_repeat('x', 1500)];
        $this->pack($format, $files);
        $before = scandir($this->home);
        $contents = (new ArchiveContents())->read($this->home . '/a.' . $format, 'a.' . $format);

        $this->assertSame([3, 1510], [$contents['files'], $contents['bytes']]);
        $this->assertSame([['name' => 'b2.txt', 'size' => 0], ['name' => 'b10.txt', 'size' => 10], ['name' => 'empty/', 'size' => null], ['name' => $long, 'size' => 1500]], $contents['items']);
        $this->assertSame($before, scandir($this->home));
    }

    public function testManyEntriesAreCountedButNotAllListed(): void
    {
        $this->pack('zip', array_fill_keys(array_map(static fn(int $n): string => "f$n", range(1, ArchiveContents::SHOWN + 5)), 'x'));
        $contents = (new ArchiveContents())->read($this->home . '/a.zip', 'a.zip');
        $this->assertSame([ArchiveContents::SHOWN + 5, ArchiveContents::SHOWN], [$contents['files'], count($contents['items'])]);
    }

    public function testDamagedAndUnsupportedFilesAreRefused(): void
    {
        foreach (['a.zip', 'a.tar', 'a.tar.gz', 'a.gz', 'a.txt'] as $name) {
            file_put_contents($this->home . '/' . $name, str_repeat('no archive ', 200));
            [$status, $body] = $this->request('Home/' . $name);
            $this->assertSame([400, 'error_archive_unreadable'], [$status, $body['message_key'] ?? null], $name . json_encode($body));
        }
    }

    public function testOnlyReadableArchivesOfTheOwnFolderAreListed(): void
    {
        $this->pack('zip', ['x.txt' => 'x']);
        copy($this->home . '/a.zip', dirname($this->home) . '/secret.zip');
        $this->assertSame([200, 1], [($answer = $this->request('Home/a.zip'))[0], $answer[1]['files']]);
        foreach (['Home/../secret.zip', 'Home/missing.zip', 'Home', ['x']] as $path) $this->assertGreaterThanOrEqual(400, $this->request($path)[0]);
        session()->set('permissions', ['upload']);
        $this->assertSame(403, $this->request('Home/a.zip')[0]);
    }

    /** @param array<string, string> $files */
    private function pack(string $format, array $files): void
    {
        $path = $this->home . '/a.' . $format;
        if ($format === 'zip') {
            $zip = new \ZipArchive();
            $zip->open($path, \ZipArchive::CREATE);
            $zip->addEmptyDir('empty');
            foreach ($files as $name => $content) $zip->addFromString((string)$name, $content);
            $zip->close();
            return;
        }
        // The usual program, not our own writer, decides what a tar looks like.
        $source = $this->sandboxFolder();
        mkdir($source . '/empty');
        foreach ($files as $name => $content) {
            @mkdir(dirname($source . '/' . $name), 0700, true);
            file_put_contents($source . '/' . $name, $content);
        }
        exec(sprintf('tar %s -f %s -C %s . 2>&1', $format === 'tar' ? '--format=gnu -c' : '--format=pax -cz', escapeshellarg($path), escapeshellarg($source)), $output, $status);
        $this->assertSame(0, $status, implode("\n", $output));
    }

    private function sandboxFolder(): string
    {
        $folder = dirname($this->home) . '/source';
        mkdir($folder, 0700);
        return $folder;
    }

    /** @return array{int, array<string, mixed>} */
    private function request(mixed $path): array
    {
        Services::request()->setGlobal('get', ['path' => $path]);
        $controller = new ApiDownloadController();
        $controller->initController(Services::request(), Services::response(null, false), Services::logger());
        $response = $controller->archiveContents();
        return [$response->getStatusCode(), (array)json_decode((string)$response->getBody(), true)];
    }
}
