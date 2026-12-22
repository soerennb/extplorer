<?php

namespace Tests\Unit;

use App\Debug\FriendlyExceptionHandler;
use CodeIgniter\HTTP\Exceptions\HTTPException;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Exceptions;
use Config\Services;

final class FriendlyExceptionHandlerTest extends CIUnitTestCase
{
    public function testUnreadableJsonIsAClientErrorAndCarriesTheNextToken(): void
    {
        $request = Services::request(null, false);
        $request->setHeader('Content-Type', 'application/json');
        $request->setBody('{"path":"\ud800"}');
        try {
            $request->getJSON();
            $this->fail('The JSON must be rejected.');
        } catch (HTTPException $exception) {
            $this->assertSame(400, $this->handle($exception, $request)->getStatusCode());
        }
        $response = $this->handle(new \RuntimeException('internal detail'), $request);
        $this->assertSame(500, $response->getStatusCode());
        // The value is masked with fresh randomness every time, so only its form is fixed.
        $this->assertMatchesRegularExpression('/\A[a-f0-9]{32,}\z/', $response->getHeaderLine('X-CSRF-HASH'));
        $this->assertStringNotContainsString('internal detail', (string)$response->getBody());
    }

    private function handle(\Throwable $exception, $request)
    {
        $response = Services::response(null, false);
        $response->pretend();
        ob_start();
        try {
            (new FriendlyExceptionHandler(new Exceptions()))->handle($exception, $request, $response, $exception->getCode() ?: 500, 1);
        } finally {
            ob_end_clean();
        }
        return $response;
    }
}
