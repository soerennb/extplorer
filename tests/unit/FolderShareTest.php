<?php

namespace Tests\Unit;

use App\Controllers\ApiDownloadController;
use App\Controllers\ApiFileController;
use App\Controllers\ApiFolderShareController;
use App\Models\UserModel;
use App\Services\FileUploadPolicy;
use App\Services\FileUploadService;
use App\Services\FolderShareService;
use App\Services\SettingsService;
use App\Services\TrashService;
use App\Services\UploadTargetResolver;
use App\Services\VersionService;
use App\Services\VFS\VfsFactory;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class FolderShareTest extends CIUnitTestCase
{
    private const RIGHTS = ['read', 'write', 'upload', 'delete', 'rename', 'archive', 'extract', 'chmod', 'share'];

    private StorageSandbox $sandbox;
    private FolderShareService $shares;
    private string $files;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        $model = new UserModel();
        $model->saveRoles(['admin' => ['*'], 'user' => self::RIGHTS, 'reader' => ['read']]);
        $model->saveGroups(['Team' => []]);
        $user = static fn(string $name, array $more = []): array => $more + ['username' => $name, 'role' => 'user', 'home_dir' => '/' . $name, 'groups' => [], 'auth_version' => 1];
        $model->saveUsers([$user('anna'), $user('ben'), $user('cleo', ['groups' => ['Team']]), $user('dora')]);
        $this->files = config('Storage')->fileManagerRoot;
        foreach (['anna/Pläne 2027/tief', 'anna/privat', 'ben', 'cleo', 'dora'] as $folder) mkdir($this->files . '/' . $folder, 0700, true);
        file_put_contents($this->files . '/anna/Pläne 2027/a.txt', 'eins');
        file_put_contents($this->files . '/anna/Pläne 2027/tief/b.txt', 'zwei');
        file_put_contents($this->files . '/anna/privat/geheim.txt', 'geheim');
        file_put_contents($this->files . '/ben/eigen.txt', 'ben');
        $zip = new \ZipArchive();
        $zip->open($this->files . '/anna/Pläne 2027/z.zip', \ZipArchive::CREATE);
        $zip->addFromString('a.txt', 'aus dem Archiv');
        $zip->close();
        $this->shares = new FolderShareService();
    }

    protected function tearDown(): void
    {
        Services::request()->setGlobal('get', []);
        Services::request()->setBody('');
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    /** Requests that change the shared folder. %s is its name in the view of the recipient. */
    public static function changes(): iterable
    {
        yield 'save' => [ApiFileController::class, 'save', ['path' => '%s/a.txt', 'content' => 'neu']];
        yield 'new file' => [ApiFileController::class, 'save', ['path' => '%s/neu.txt', 'content' => 'neu', 'revision' => '']];
        yield 'new folder' => [ApiFileController::class, 'mkdir', ['path' => '%s/neu']];
        yield 'delete' => [ApiFileController::class, 'rm', ['path' => '%s/a.txt']];
        yield 'rename' => [ApiFileController::class, 'mv', ['from' => '%s/a.txt', 'to' => '%s/c.txt']];
        yield 'move away' => [ApiFileController::class, 'mv', ['from' => '%s/a.txt', 'to' => 'Home/a.txt']];
        yield 'move into' => [ApiFileController::class, 'mv', ['from' => 'Home/eigen.txt', 'to' => '%s/eigen.txt']];
        yield 'copy into' => [ApiFileController::class, 'cp', ['from' => 'Home/eigen.txt', 'to' => '%s/eigen.txt']];
        yield 'copy over' => [ApiFileController::class, 'cp', ['from' => 'Home/eigen.txt', 'to' => '%s/a.txt', 'conflict' => 'replace']];
        yield 'archive' => [ApiDownloadController::class, 'archive', ['paths' => ['%s/a.txt'], 'cwd' => '%s', 'name' => 'neu.zip']];
        yield 'extract' => [ApiDownloadController::class, 'extract', ['path' => '%s/z.zip', 'cwd' => '%s/tief']];
        yield 'extract over' => [ApiDownloadController::class, 'extract', ['path' => '%s/z.zip', 'cwd' => '%s', 'conflict' => 'replace']];
    }

    #[DataProvider('changes')]
    public function testOnlyRecipientsWithWritingChangeTheFolder(string $controller, string $method, array $body): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'read']]);
        $body = json_decode(str_replace('%s', $alias, json_encode($body)), true);
        $before = $this->tree();

        [$status, $answer] = $this->request('ben', $controller, $method, $body);
        $this->assertSame([403, 'share_read_only'], [$status, $answer['error'] ?? null]);
        $this->assertGreaterThanOrEqual(400, $this->request('dora', $controller, $method, $body)[0]);
        $this->assertSame($before, $this->tree(), 'Neither may change anything, also not in part.');
        $this->assertFileExists($this->files . '/ben/eigen.txt');
        $this->assertFileDoesNotExist($this->files . '/ben/a.txt');

        $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        [$status, $answer] = $this->request('ben', $controller, $method, $body);
        $this->assertSame(200, $status, json_encode($answer));
        $this->assertNotSame($before, $this->tree());

        $this->shares->save('anna', 'Home/Pläne 2027', []);
        $this->assertGreaterThanOrEqual(400, $this->request('ben', $controller, $method, $body)[0]);
    }

    public function testNobodyChangesTheSharedFolderItselfOrItsPermissions(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        $before = $this->tree();
        foreach ([[ApiFileController::class, 'rm', ['path' => $alias]],
            [ApiFileController::class, 'mv', ['from' => $alias, 'to' => 'Home/meins']],
            [ApiFileController::class, 'mv', ['from' => $alias, 'to' => $alias . '/tief/x']],
            [ApiDownloadController::class, 'chmod', ['path' => $alias . '/a.txt', 'mode' => '0777']],
            [ApiFileController::class, 'mkdir', ['path' => $alias . '/../privat/x']],
            [ApiFileController::class, 'save', ['path' => $alias . '/../privat/geheim.txt', 'content' => 'x']]] as [$controller, $method, $body]) {
            $this->assertGreaterThanOrEqual(400, $this->request('ben', $controller, $method, $body)[0], $method . json_encode($body));
        }
        $this->assertSame($before, $this->tree());
        // Neither inside the folder nor in its place
        symlink($this->files . '/anna/privat', $this->files . '/anna/Pläne 2027/link');
        $this->assertGreaterThanOrEqual(400, $this->request('ben', ApiFileController::class, 'content', [], ['path' => $alias . '/link/geheim.txt'])[0]);
        rename($this->files . '/anna/Pläne 2027', $this->files . '/anna/alt');
        symlink($this->files . '/dora', $this->files . '/anna/Pläne 2027');
        $this->assertSame([], $this->shares->incoming('ben'));
    }

    public function testDeletedReplacedAndEarlierFilesBelongToTheOwner(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        [, $saved] = $this->request('ben', ApiFileController::class, 'save', ['path' => $alias . '/a.txt', 'content' => 'neu']);
        $this->assertSame('success', $saved['status']);
        $versions = (new VersionService('anna'))->listVersions('Home/Pläne 2027/a.txt');
        $this->assertCount(1, $versions);
        $this->assertSame([], (new VersionService('ben'))->listVersions($alias . '/a.txt'));
        $this->assertSame($versions, $this->request('ben', ApiFileController::class, 'versionList', [], ['path' => $alias . '/a.txt'])[1]['versions']);
        $this->assertSame(200, $this->request('ben', ApiFileController::class, 'versionRestore', ['path' => $alias . '/a.txt', 'version_id' => $versions[0]['id']])[0]);
        $this->assertSame('eins', file_get_contents($this->files . '/anna/Pläne 2027/a.txt'));

        [, $deleted] = $this->request('ben', ApiFileController::class, 'rm', ['path' => $alias . '/a.txt']);
        $this->assertSame(['status' => 'success', 'trash_owner' => 'anna'], $deleted);
        $this->assertSame([], (new TrashService('ben'))->listItems());
        $item = (new TrashService('anna'))->listItems()[0];
        $this->assertSame(200, $this->request('anna', ApiFileController::class, 'trashRestore', ['id' => $item['id']])[0]);
        $this->assertSame('eins', file_get_contents($this->files . '/anna/Pläne 2027/a.txt'));

        // Reading includes comparing versions, but not bringing them back.
        $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'read']]);
        $this->assertSame(200, $this->request('ben', ApiFileController::class, 'versionList', [], ['path' => $alias . '/a.txt'])[0]);
        $this->assertSame(403, $this->request('ben', ApiFileController::class, 'versionRestore', ['path' => $alias . '/a.txt', 'version_id' => $versions[0]['id']])[0]);
    }

    public function testRunningUploadsStopWithTheShareAndCountForTheOwner(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        $payload = $this->sandbox->root . '/payload';
        file_put_contents($payload, str_repeat('x', 700 * 1024));
        $resolver = new UploadTargetResolver();
        $target = $resolver->capture('ben', ['mode' => 'local'], $alias . '/tief/neu.txt');
        $upload = new FileUploadService(new FileUploadPolicy(), $resolver);
        $this->assertSame('success', $upload->activate($payload, $target, 'fail')['status']);
        $this->assertFileExists($this->files . '/anna/Pläne 2027/tief/neu.txt');

        (new SettingsService())->saveSettings(['quota_per_user_mb' => 1]);
        $second = $resolver->capture('ben', ['mode' => 'local'], $alias . '/zu-viel.txt');
        $this->assertFails(static fn() => $upload->activate($payload, $second, 'fail'), 'quota');
        (new SettingsService())->saveSettings(['quota_per_user_mb' => 0]);

        $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'read']]);
        $this->assertFails(static fn() => $upload->activate($payload, $second, 'fail'), 'reading only');
        $this->shares->save('anna', 'Home/Pläne 2027', []);
        $this->assertFails(static fn() => $upload->activate($payload, $second, 'fail'), 'not found');
        $this->assertFileDoesNotExist($this->files . '/anna/Pläne 2027/zu-viel.txt');
    }

    public function testGroupsGetAccessAndLoseIt(): void
    {
        $alias = $this->share([['type' => 'group', 'name' => 'Team', 'level' => 'read'], ['type' => 'user', 'name' => 'cleo', 'level' => 'write']]);
        $this->assertSame('write', $this->shares->incoming('cleo')[substr($alias, 7)]['level'], 'The higher level counts.');
        $this->assertSame([], $this->shares->incoming('dora'));

        $this->share([['type' => 'group', 'name' => 'Team', 'level' => 'read']]);
        $entry = array_values(array_filter($this->request('cleo', ApiFileController::class, 'ls')[1]['items'], static fn(array $item): bool => isset($item['share_id'])))[0];
        $this->assertSame([$alias, 'Pläne 2027', 'anna', 'read', true], [$entry['name'], $entry['display_name'], $entry['shared_by'], $entry['share_level'], $entry['share_new']]);
        $this->assertSame([false, false, false, true], [$entry['capabilities']['write'], $entry['capabilities']['upload'], $entry['capabilities']['share'], $entry['capabilities']['versions']]);
        $this->assertSame('eins', $this->request('cleo', ApiFileController::class, 'content', [], ['path' => $alias . '/a.txt'])[1]['content']);

        $model = new UserModel();
        $model->updateUser('cleo', ['groups' => []]);
        $model->deleteGroup('Team');
        $model->saveGroup('Team', [], create: true);
        $model->updateUser('cleo', ['groups' => ['Team']]);
        $this->assertSame([[], []], [(new FolderShareService())->incoming('cleo'), $this->shares->ownedBy('anna')]);
    }

    public function testAccessEndsWithTheRightsOfTheOwner(): void
    {
        $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        $model = new UserModel();
        $level = static fn(): ?string => array_column((new FolderShareService())->incoming('ben'), 'level')[0] ?? null;
        $model->saveRoles(['admin' => ['*'], 'user' => ['read', 'share']]);
        $this->assertSame('read', $level());
        $model->saveRoles(['admin' => ['*'], 'user' => ['read', 'write']]);
        $this->assertNull($level());
        $model->saveRoles(['admin' => ['*'], 'user' => self::RIGHTS]);
        $this->assertSame('write', $level());
        $model->saveUsers(array_map(static fn(array $user): array => $user['username'] === 'anna' ? ['disabled' => true] + $user : $user, $model->getUsers()));
        $this->assertNull($level());
        (new FolderShareService())->deleteUser('anna');
        $this->assertSame([], (new FolderShareService())->everything());
    }

    public function testTheShareFollowsItsFolder(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        $this->assertSame(200, $this->request('anna', ApiFileController::class, 'mv', ['from' => 'Home/Pläne 2027', 'to' => 'Home/privat/Pläne'])[0]);
        $entry = $this->shares->incoming('ben')[substr($alias, 7)];
        $this->assertSame([$alias, 'Pläne', 'Home/privat/Pläne'], [$entry['alias'], $entry['name'], $entry['path']]);
        rename($this->files . '/anna/privat/Pläne', $this->files . '/anna/weg');
        $this->assertSame([], $this->shares->incoming('ben'), 'A folder that is gone is not offered.');
        $this->assertTrue($this->shares->ownedBy('anna')[0]['missing']);
    }

    public function testAReplacementFolderDoesNotInheritTheShare(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'read']]);
        $folder = $this->files . '/anna/Pläne 2027';
        $id = (new TrashService('anna'))->moveToTrash($folder, 'Home/Pläne 2027');
        mkdir($folder);
        $this->assertNull($this->shares->incomingFrom($alias, 'ben'));
        $this->assertTrue($this->shares->ownedBy('anna')[0]['missing']);

        rmdir($folder);
        (new TrashService('anna'))->restore($id, VfsFactory::createFileSystem('anna', ['mode' => 'local']));
        $this->assertSame($alias, $this->shares->incomingFrom($alias, 'ben')['alias']);
    }

    public function testEditorCannotExceedTheFolderOwnersQuota(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        (new SettingsService())->saveSettings(['quota_per_user_mb' => 1]);
        file_put_contents($this->files . '/anna/privat/fill.bin', str_repeat('x', 1024 * 1024 - 20));
        $response = $this->request('ben', ApiFileController::class, 'save', [
            'path' => $alias . '/a.txt', 'content' => str_repeat('x', 100),
        ]);
        $this->assertGreaterThanOrEqual(400, $response[0]);
        $this->assertSame('eins', file_get_contents($this->files . '/anna/Pläne 2027/a.txt'));
    }

    public function testRecipientsLeaveAndComeBackWhenTheyAreNamedAgain(): void
    {
        $ben = ['type' => 'user', 'name' => 'ben', 'level' => 'read'];
        $alias = $this->share([$ben]);
        $id = substr($alias, 7);
        $this->request('ben', ApiFolderShareController::class, 'seen', ['id' => $id]);
        $this->assertFalse($this->shares->incoming('ben')[$id]['new']);
        $this->request('dora', ApiFolderShareController::class, 'leave', ['id' => $id]);
        $this->assertSame([], $this->shares->find($id)['left'], 'Only recipients can leave.');
        $this->assertSame(200, $this->request('ben', ApiFolderShareController::class, 'leave', ['id' => $id])[0]);
        $this->assertSame([], $this->shares->incoming('ben'));
        $this->share([$ben, ['type' => 'group', 'name' => 'Team', 'level' => 'read']]);
        $this->assertSame([], $this->shares->incoming('ben'));
        $this->share([['type' => 'group', 'name' => 'Team', 'level' => 'read']]);
        $this->share([$ben]);
        $this->assertTrue($this->shares->incoming('ben')[$id]['new']);
    }

    public function testSharingNeedsTheRightAnOwnFolderAndKnownRecipients(): void
    {
        $save = fn(string $user, string $path, mixed $recipients): int => $this->request($user, ApiFolderShareController::class, 'save', ['path' => $path, 'recipients' => $recipients])[0];
        $ben = ['type' => 'user', 'name' => 'ben', 'level' => 'read'];
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        foreach (['Home', 'Home/Pläne 2027/a.txt', 'Home/fehlt', 'Shared', 'Shared/x', 'Home/../ben'] as $path) $this->assertGreaterThanOrEqual(400, $save('anna', $path, [$ben]), $path);
        $this->assertSame(422, $save('ben', $alias . '/tief', [['type' => 'user', 'name' => 'dora', 'level' => 'read']]), 'Recipients do not pass a folder on.');
        foreach ([['name' => 'anna'] + $ben, ['name' => 'niemand'] + $ben, ['level' => 'admin'] + $ben, ['type' => 'role'] + $ben, ['name' => ['x']] + $ben, 'ben'] as $entry) {
            [$status, $answer] = $this->request('anna', ApiFolderShareController::class, 'save', ['path' => 'Home/privat', 'recipients' => [$entry]]);
            $this->assertSame([422, 'folder_share_recipient'], [$status, $answer['error'] ?? null], json_encode($entry));
        }
        $this->assertSame(200, $save('anna', 'Home/privat', [$ben]));
        $this->assertCount(2, $this->shares->incoming('ben'));
        $this->assertSame(200, $save('anna', 'Home/privat', []));
        $this->assertSame(403, $this->request('anna', ApiFolderShareController::class, 'save', ['path' => 'Home/privat', 'recipients' => [$ben]], [], ['read', 'write'])[0]);
        $this->assertSame(403, $this->request('anna', ApiFolderShareController::class, 'save', ['path' => 'Home/privat', 'recipients' => [['level' => 'write'] + $ben]], [], ['read', 'share'])[0]);
        $this->assertSame(403, $this->request('dora', ApiFolderShareController::class, 'end', ['id' => substr($alias, 7)])[0]);
        $this->assertSame(200, $this->request('anna', ApiFolderShareController::class, 'end', ['id' => substr($alias, 7)])[0]);
        $this->assertSame([], $this->shares->incoming('ben'));

        $names = fn(string $query): array => array_column($this->request('anna', ApiFolderShareController::class, 'candidates', [], ['q' => $query])[1]['items'], 'name');
        $this->assertSame(['ben', 'cleo', 'Team'], $names('e'));
        $this->assertSame([], $names(''));
        (new SettingsService())->saveSettings(['share_find_accounts' => false]);
        $this->assertSame([[], ['ben']], [$names('be'), $names('ben')]);
    }

    public function testTheLogNamesOwnerAndFolder(): void
    {
        $alias = $this->share([['type' => 'user', 'name' => 'ben', 'level' => 'write']]);
        $this->assertSame('anna:Home/Pläne 2027/a.txt', FolderShareService::readable($alias . '/a.txt'));
        $this->assertSame('shared-000000000000/x', FolderShareService::readable('shared-000000000000/x'));
        $view = VfsFactory::createFileSystem('ben', ['mode' => 'local']);
        $this->assertCount(1, $view->search('b.txt', $alias));
    }

    private function share(array $recipients): string
    {
        $this->shares->save('anna', 'Home/Pläne 2027', $recipients);
        return FolderShareService::alias($this->shares->ownedBy('anna')[0]['id']);
    }

    /** @return array<string, string> Every entry of the shared folder with its contents */
    private function tree(): array
    {
        $root = $this->files . '/anna/Pläne 2027';
        $found = [];
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($root, \FilesystemIterator::SKIP_DOTS), \RecursiveIteratorIterator::SELF_FIRST) as $file) {
            $found[substr((string)$file, strlen($root))] = $file->isFile() ? md5_file((string)$file) . decoct($file->getPerms()) : '';
        }
        ksort($found);
        return $found;
    }

    private function assertFails(callable $action, string $reason): void
    {
        try { $action(); } catch (\RuntimeException $exception) {
            $this->assertStringContainsString($reason, $exception->getMessage());
            return;
        }
        $this->fail('This had to fail: ' . $reason);
    }

    /** @return array{int, array<string, mixed>} */
    private function request(string $username, string $class, string $method, array $body = [], array $query = [], array $permissions = self::RIGHTS): array
    {
        session()->set(['isLoggedIn' => true, 'username' => $username, 'home_dir' => '/' . $username, 'connection' => ['mode' => 'local'], 'permissions' => $permissions,
            'allowed_extensions' => '', 'blocked_extensions' => '']);
        Services::request()->setGlobal('get', $query);
        Services::request()->setBody(json_encode($body === [] ? new \stdClass() : $body));
        $controller = new $class();
        $controller->initController(Services::request(), Services::response(null, false), Services::logger());
        $response = $controller->$method();
        return [$response->getStatusCode(), (array)json_decode((string)$response->getBody(), true)];
    }
}
