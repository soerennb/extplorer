<?php

namespace Tests\Unit;

use App\Controllers\ApiFileController;
use App\Models\UserModel;
use App\Services\TextEncoding;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class TextEncodingTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string $file;

    protected function setUp(): void
    {
        parent::setUp();
        helper('auth');
        $this->sandbox = new StorageSandbox();
        (new UserModel())->saveUsers([['username' => 'erin', 'role' => 'user', 'home_dir' => '/erin', 'auth_version' => 1]]);
        $home = config('Storage')->fileManagerRoot . '/erin';
        mkdir($home, 0700, true);
        $this->file = $home . '/a.txt';
        session()->set(['isLoggedIn' => true, 'username' => 'erin', 'home_dir' => '/erin', 'connection' => ['mode' => 'local'], 'permissions' => ['read', 'write']]);
    }

    protected function tearDown(): void
    {
        Services::request()->setGlobal('get', []);
        Services::request()->setBody('');
        session()->destroy();
        $this->sandbox->close();
        parent::tearDown();
    }

    public static function texts(): iterable
    {
        yield 'empty' => ['', '', 'UTF-8'];
        yield 'UTF-8 with mark' => ["\xEF\xBB\xBFä", "\u{FEFF}ä", 'UTF-8'];
        yield 'Windows' => ["Gr\xFC\xDFe \x80 5\r\n", "Grüße € 5\r\n", 'Windows-1252'];
        yield 'UTF-16' => ["\xFF\xFEa\0\xE4\0", 'aä', 'UTF-16LE'];
        yield 'UTF-16 the other way round' => ["\xFE\xFF\0a\0\xE4", 'aä', 'UTF-16BE'];
    }

    #[DataProvider('texts')]
    public function testTextKeepsEveryByte(string $bytes, string $text, string $encoding): void
    {
        $this->assertSame(['content' => $text, 'encoding' => $encoding], TextEncoding::decode($bytes));
        $this->assertSame($bytes, TextEncoding::encode($text, $encoding));
    }

    public function testBytesThatWindowsDoesNotUseAreKept(): void
    {
        $bytes = implode('', array_map('chr', [9, 10, 13, ...range(32, 255)]));
        ['content' => $text, 'encoding' => $encoding] = TextEncoding::decode($bytes);
        $this->assertContains($encoding, ['Windows-1252', 'ISO-8859-1']);
        $this->assertSame($bytes, TextEncoding::encode($text, $encoding));
    }

    public function testBinaryDataIsShownAsATable(): void
    {
        $this->assertSame(['content' => "00000000  00 41 ff" . str_repeat(' ', 41) . '.A.', 'encoding' => 'binary'], TextEncoding::decode("\0A\xFF"));
        $long = TextEncoding::decode(str_repeat("\0", TextEncoding::SHOWN_BYTES + 100));
        $this->assertSame(TextEncoding::SHOWN_BYTES / 16, substr_count($long['content'], "\n") + 1);
    }

    public function testTheEditorSavesInTheEncodingOfTheFile(): void
    {
        file_put_contents($this->file, "Gr\xFC\xDFe");
        $this->assertSame(415, $this->load([])[0], 'Clients that do not know encodings would change the file.');
        [$status, $loaded] = $this->load(['encoding' => 'auto']);
        $this->assertSame([200, 'Grüße', 'Windows-1252'], [$status, $loaded['content'], $loaded['encoding']]);

        [$status, $saved] = $this->save(['content' => 'Größe', 'encoding' => 'Windows-1252', 'revision' => $loaded['revision']]);
        $this->assertSame([200, "Gr\xF6\xDFe"], [$status, file_get_contents($this->file)]);
        $this->assertSame($this->load(['encoding' => 'auto'])[1]['revision'], $saved['revision']);

        [$status, $refused] = $this->save(['content' => 'Größe 😀', 'encoding' => 'Windows-1252', 'revision' => $saved['revision']]);
        $this->assertSame([422, 'encoding_lacks_character', "Gr\xF6\xDFe"], [$status, $refused['error'], file_get_contents($this->file)]);
        foreach (['binary', 'UTF-7', ['x']] as $encoding) $this->assertGreaterThanOrEqual(400, $this->save(['content' => 'x', 'encoding' => $encoding])[0]);
        $this->assertSame("Gr\xF6\xDFe", file_get_contents($this->file));
    }

    /** @return array{int, array<string, mixed>} */
    private function load(array $query): array
    {
        Services::request()->setGlobal('get', ['path' => 'Home/a.txt'] + $query);
        return $this->call('content');
    }

    /** @return array{int, array<string, mixed>} */
    private function save(array $body): array
    {
        Services::request()->setBody(json_encode(['path' => 'Home/a.txt'] + $body));
        return $this->call('save');
    }

    private function call(string $method): array
    {
        $controller = new ApiFileController();
        $controller->initController(Services::request(), Services::response(null, false), Services::logger());
        $response = $controller->$method();
        return [$response->getStatusCode(), (array)json_decode((string)$response->getBody(), true)];
    }
}
