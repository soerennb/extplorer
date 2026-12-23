<?php

namespace Tests\Unit;

use App\Controllers\ApiDownloadController;
use App\Controllers\ApiFileController;
use App\Controllers\ApiTransferController;
use App\Models\UserModel;
use App\Services\TargetConflictService;
use App\Services\TrashService;
use App\Services\VFS\IFileSystem;
use App\Services\VFS\LocalAdapter;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

/** No file operation may replace an existing entry unless the client asks for it. */
final class TargetConflictTest extends CIUnitTestCase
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
        mkdir($this->home . '/dir', 0700, true);
        file_put_contents($this->home . '/a.txt', 'new');
        file_put_contents($this->home . '/dir/a.txt', 'old');
        $this->actWith(['read', 'write', 'rename', 'delete', 'archive', 'extract', 'upload']);
    }

    protected function tearDown(): void
    {
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public static function operations(): iterable
    {
        yield 'move' => ['mv'];
        yield 'copy' => ['cp'];
    }

    #[DataProvider('operations')]
    public function testExistingTargetIsLeftAloneByDefault(string $operation): void
    {
        [$status, $body] = $this->call($operation, ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt']);
        $this->assertSame([409, 'target_exists'], [$status, $body['error']]);
        $this->assertSame(['new', 'old'], [$this->read('a.txt'), $this->read('dir/a.txt')]);
    }

    #[DataProvider('operations')]
    public function testFolderDoesNotGoIntoItself(string $operation): void
    {
        [$status, $body] = $this->call($operation, ['from' => 'Home/dir', 'to' => 'Home/dir/dir']);
        $this->assertSame([409, 'target_inside_source', 'error_copy_into_itself'], [$status, $body['error'], $body['message_key']]);
        $this->assertSame(['a.txt'], array_values(array_diff(scandir($this->home . '/dir'), ['.', '..'])));
    }

    #[DataProvider('operations')]
    public function testKeepBothUsesAFreeName(string $operation): void
    {
        [$status, $body] = $this->call($operation, ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt', 'conflict' => 'keep_both']);
        $this->assertSame([200, 'Home/dir/a (1).txt'], [$status, $body['path']]);
        $this->assertSame(['old', 'new'], [$this->read('dir/a.txt'), $this->read('dir/a (1).txt')]);
        $this->assertSame($operation === 'cp', is_file($this->home . '/a.txt'));
    }

    #[DataProvider('operations')]
    public function testReplacedEntryCanBeRestored(string $operation): void
    {
        [$status, $body] = $this->call($operation, ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt', 'conflict' => 'replace']);
        $this->assertSame(200, $status);
        $this->assertSame('new', $this->read('dir/a.txt'));

        unlink($this->home . '/dir/a.txt');
        $this->assertSame(200, $this->call('trashRestore', ['id' => $body['replaced_trash_id']])[0]);
        $this->assertSame('old', $this->read('dir/a.txt'));
    }

    #[DataProvider('operations')]
    public function testReplacingRequiresTheDeletePermission(string $operation): void
    {
        $this->actWith(['read', 'write', 'rename']);
        [$status, $body] = $this->call($operation, ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt', 'conflict' => 'replace']);
        $this->assertSame([403, 'replace_not_allowed'], [$status, $body['error']]);
        $this->assertSame('old', $this->read('dir/a.txt'));
    }

    public function testFailedReplacementBringsTheOldEntryBack(): void
    {
        $this->assertSame(400, $this->call('cp', ['from' => 'Home/missing.txt', 'to' => 'Home/dir/a.txt', 'conflict' => 'replace'])[0]);
        $this->assertSame('old', $this->read('dir/a.txt'));
        $this->assertSame([], (new TrashService('erin'))->listItems());
    }

    public function testAFolderIsNotReplacedByItsOwnContentOrItself(): void
    {
        mkdir($this->home . '/dir/dir');
        foreach ([['mv', 'Home/dir/dir', 'Home/dir'], ['cp', 'Home/dir', 'Home/dir/dir', 'target_inside_source'], ['cp', 'Home/a.txt', 'Home/a.txt'], ['mv', 'Home/a.txt', 'Home']] as $case) {
            [$operation, $from, $to, $error] = $case + [3 => 'target_not_replaceable'];
            [$status, $body] = $this->call($operation, ['from' => $from, 'to' => $to, 'conflict' => 'replace']);
            $this->assertSame([409, $error], [$status, $body['error']], "$operation $from $to");
        }
        $this->assertSame(['new', 'old'], [$this->read('a.txt'), $this->read('dir/a.txt')]);
        $this->assertSame(200, $this->call('mv', ['from' => 'Home/a.txt', 'to' => 'Home/a.txt'])[0]);
        $this->assertSame('new', $this->read('a.txt'));
    }

    public function testRestoringUsesAFreeNameAndReportsIt(): void
    {
        $trash = new TrashService('erin');
        $fs = \App\Services\VFS\VfsFactory::createFileSystem('erin');
        $id = $trash->moveToTrash($this->home . '/a.txt', 'Home/a.txt');
        foreach (['a.txt', 'a (1).txt', 'a (Restored).txt'] as $name) file_put_contents($this->home . '/' . $name, 'kept');
        $this->assertSame('Home/a (2).txt', $trash->restore($id, $fs));
        $this->assertSame(['kept', 'kept', 'kept', 'new'], array_map($this->read(...), ['a.txt', 'a (1).txt', 'a (Restored).txt', 'a (2).txt']));
    }

    public function testUnknownModeChangesNothing(): void
    {
        $this->assertSame(400, $this->call('mv', ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt', 'conflict' => 'overwrite'])[0]);
        $this->assertSame('old', $this->read('dir/a.txt'));
    }

    public function testNewFolderReportsAnExistingName(): void
    {
        $this->assertSame('target_exists', $this->call('mkdir', ['path' => 'Home/dir'])[1]['error']);
    }

    public function testArchiveDoesNotReplaceAnExistingOne(): void
    {
        file_put_contents($this->home . '/x.zip', 'old archive');
        $input = ['paths' => ['Home/a.txt'], 'name' => 'x.zip', 'cwd' => 'Home'];
        $this->assertSame(409, $this->call('archive', $input)[0]);
        $this->assertSame('Home/x (1).zip', $this->call('archive', $input + ['conflict' => 'keep_both'])[1]['path']);
        $this->assertSame('old archive', $this->read('x.zip'));
    }

    public static function archives(): iterable
    {
        yield 'zip' => ['x.zip'];
        yield 'tar.gz' => ['x.tar.gz'];
    }

    #[DataProvider('archives')]
    public function testExtractionLeavesExistingFilesAlone(string $name): void
    {
        file_put_contents($this->home . '/b.txt', 'b');
        $this->assertSame(200, $this->call('archive', ['paths' => ['Home/b.txt', 'Home/a.txt'], 'name' => $name, 'cwd' => 'Home'])[0]);
        unlink($this->home . '/b.txt');
        file_put_contents($this->home . '/a.txt', 'edited');

        [$status, $body] = $this->call('extract', ['path' => 'Home/' . $name, 'cwd' => 'Home']);
        $this->assertSame([409, 'target_exists'], [$status, $body['error']]);
        $this->assertSame('edited', $this->read('a.txt'));
        $this->assertFileDoesNotExist($this->home . '/b.txt', 'nothing is extracted before the check is complete');

        $this->assertSame('Home/x', $this->call('extract', ['path' => 'Home/' . $name, 'cwd' => 'Home', 'conflict' => 'keep_both'])[1]['path']);
        $this->assertSame(['new', 'edited'], [$this->read('x/a.txt'), $this->read('a.txt')]);
        $this->assertSame('Home/x (1)', $this->call('extract', ['path' => 'Home/' . $name, 'cwd' => 'Home', 'conflict' => 'keep_both'])[1]['path']);

        $this->assertSame(200, $this->call('extract', ['path' => 'Home/' . $name, 'cwd' => 'Home', 'conflict' => 'replace'])[0]);
        $this->assertSame('new', $this->read('a.txt'));
        $this->assertSame(['Home/a.txt'], array_column((new TrashService('erin'))->listItems(), 'originalPath'));
    }

    public function testAFailedExtractionBringsReplacedFilesBack(): void
    {
        $zip = new \ZipArchive();
        $zip->open($this->home . '/bad.zip', \ZipArchive::CREATE);
        $zip->addFromString('a.txt', 'from the archive');
        $zip->addFromString('dir/a.txt/x.txt', 'a file is in the way of this folder');
        $zip->close();
        $this->assertGreaterThanOrEqual(400, $this->call('extract', ['path' => 'Home/bad.zip', 'cwd' => 'Home', 'conflict' => 'replace'])[0]);
        $this->assertSame(['new', 'old'], [$this->read('a.txt'), $this->read('dir/a.txt')]);
        $this->assertSame([], (new TrashService('erin'))->listItems());
    }

    public function testAConflictNamesWhatIsInTheWay(): void
    {
        $details = $this->call('mv', ['from' => 'Home/a.txt', 'to' => 'Home/dir/a.txt'])[1]['messages']['details'];
        $this->assertSame(['file', 3], [$details['type'], $details['size']]);
        $this->assertArrayNotHasKey('perms', $details);
    }

    public function testUploadSessionReportsAnExistingFileBeforeTheTransfer(): void
    {
        $input = ['path' => 'Home/dir', 'filename' => 'a.txt', 'totalSize' => 3, 'totalChunks' => 1, 'conflict' => 'fail'];
        [$status, $body] = $this->call('uploadSessionCreate', $input);
        $this->assertSame([409, 'target_exists'], [$status, $body['error']]);
        $this->assertSame(201, $this->call('uploadSessionCreate', ['filename' => 'free.txt'] + $input)[0]);
    }

    public function testStorageWithoutRecycleBinKeepsTheOldEntryUntilTheOperationSucceeded(): void
    {
        $local = new LocalAdapter($this->home);
        $remote = $this->createStub(IFileSystem::class);
        foreach (['getMetadata', 'move', 'copy', 'delete'] as $method) $remote->method($method)->willReturnCallback($local->{$method}(...));
        $conflicts = new TargetConflictService($remote, 'erin');

        try {
            $conflicts->run('dir/a.txt', 'replace', static fn(): bool => false, 'a.txt');
            $this->fail('The operation must fail.');
        } catch (\RuntimeException) {
            $this->assertSame('old', $this->read('dir/a.txt'));
        }
        $this->assertSame(['path' => 'dir/a.txt'], $conflicts->run('dir/a.txt', 'replace', static fn(string $to): bool => $local->copy('a.txt', $to), 'a.txt'));
        $this->assertSame('new', $this->read('dir/a.txt'));
        $this->assertSame(['a.txt'], array_values(array_diff(scandir($this->home . '/dir'), ['.', '..'])));
    }

    public function testFreeNamesKeepExtensionsUsable(): void
    {
        $fs = new LocalAdapter($this->home);
        $this->assertSame('b (1).tar.gz', TargetConflictService::unusedPath($fs, 'b.tar.gz'));
        $this->assertSame('v1.2 (1)', TargetConflictService::unusedPath($fs, 'v1.2', true));
        $this->assertSame('x/.env (1)', TargetConflictService::unusedPath($fs, 'x/.env'));
    }

    private function read(string $path): string
    {
        return (string)file_get_contents($this->home . '/' . $path);
    }

    private function actWith(array $permissions): void
    {
        session()->set(['isLoggedIn' => true, 'username' => 'erin', 'auth_version' => 1,
            'connection' => ['mode' => 'local'], 'permissions' => $permissions]);
    }

    /** @return array{0: int, 1: array} */
    private function call(string $method, array $body): array
    {
        $request = Services::request(null, false);
        $request->setBody(json_encode($body));
        $controller = match ($method) {
            'archive', 'extract' => new ApiDownloadController(),
            'uploadSessionCreate' => new ApiTransferController(),
            default => new ApiFileController(),
        };
        $controller->initController($request, Services::response(null, false), Services::logger());
        $response = $controller->{$method}();
        return [$response->getStatusCode(), json_decode($response->getBody(), true)];
    }
}
