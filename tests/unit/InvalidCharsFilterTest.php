<?php

namespace Tests\Unit;

use App\Filters\CsrfFilter;
use App\Filters\CsrfMismatchException;
use App\Filters\InvalidCharsFilter;
use CodeIgniter\HTTP\IncomingRequest;
use CodeIgniter\HTTP\SiteURI;
use CodeIgniter\HTTP\UserAgent;
use CodeIgniter\Security\Exceptions\SecurityException;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;

final class InvalidCharsFilterTest extends CIUnitTestCase
{
    private const JPEG = "\xFF\xD8\xFF\xE0\x00\x10JFIF\x00&a=\xFE\x00";

    protected function tearDown(): void
    {
        Services::resetSingle('request');
        Services::resetSingle('security');
        parent::tearDown();
    }

    public static function deployments(): iterable
    {
        foreach (['http://example.com/', 'http://example.com/extplorer/public/'] as $baseURL) {
            foreach (['', 'index.php'] as $indexPage) yield $baseURL . $indexPage => [$baseURL, $indexPage];
        }
    }

    #[DataProvider('deployments')]
    public function testUploadedBytesAreNotText(string $baseURL, string $indexPage): void
    {
        foreach (['api/upload/session/abc123/chunk/0', 'dav/Fotos/bild.jpg'] as $path) {
            $request = $this->request($baseURL, $indexPage, $path, 'PUT', self::JPEG);
            $this->assertNull((new InvalidCharsFilter())->before($request));
            $this->assertSame(self::JPEG, $request->getBody());
        }
    }

    public function testOtherBodiesAreCheckedWithoutQuotingThem(): void
    {
        foreach ([['api/save', 'PUT'], ['api/upload/session/abc123/chunk/0', 'POST'], ['api/upload/session/abc/chunk/0/x', 'PUT']] as [$path, $method]) {
            try {
                (new InvalidCharsFilter())->before($this->request('http://example.com/', '', $path, $method, self::JPEG));
                $this->fail($path . ' must be rejected.');
            } catch (SecurityException $exception) {
                $this->assertSame(400, $exception->getCode());
                $this->assertSame('Invalid characters in rawInput.', $exception->getMessage());
            }
        }
    }

    public function testQueryIsStillCheckedForUploads(): void
    {
        $request = $this->request('http://example.com/', '', 'api/upload/session/abc123/chunk/0', 'PUT', '');
        $request->setGlobal('get', ['x' => "\xFF"]);
        $this->expectException(SecurityException::class);
        (new InvalidCharsFilter())->before($request);
    }

    public function testMissingTokenIsReportedAsMismatch(): void
    {
        $request = $this->request('http://example.com/', '', 'api/mkdir', 'POST', '{}');
        $request->setHeader('X-Requested-With', 'XMLHttpRequest');
        Services::injectMock('request', $request);
        $this->expectException(CsrfMismatchException::class);
        (new CsrfFilter())->before($request);
    }

    private function request(string $baseURL, string $indexPage, string $path, string $method, string $body): IncomingRequest
    {
        $config = clone config('App');
        $config->baseURL = $baseURL;
        $config->indexPage = $indexPage;
        $request = new IncomingRequest($config, new SiteURI($config, $path), $body, new UserAgent());
        $request->setGlobal('get', []);
        $request->setGlobal('post', []);
        return $request->withMethod($method);
    }
}
