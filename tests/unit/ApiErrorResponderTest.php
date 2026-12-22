<?php

namespace Tests\Unit;

use App\Services\ApiErrorResponder;
use App\Controllers\ApiBaseController;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;

class ApiControllerErrorHarness extends ApiBaseController
{
    public function exposeFailure(string $message, int $status = 400, ?string $code = null)
    {
        return $this->fail($message, $status, $code);
    }
}

class ApiErrorResponderTest extends CIUnitTestCase
{
    public function testErrorCodesAreStableForHttpStatuses(): void
    {
        $this->assertSame('invalid_request', ApiErrorResponder::code(400));
        $this->assertSame('forbidden', ApiErrorResponder::code(403));
        $this->assertSame('internal_error', ApiErrorResponder::code(500));
        $this->assertSame('upload_failed', ApiErrorResponder::code(500, 'upload_failed'));
    }

    public function testServerMessagesDoNotExposePathsOrConnectionDetails(): void
    {
        $this->assertSame(
            'An unexpected server error occurred. Please try again.',
            ApiErrorResponder::message('Unable to connect to host files.internal.example', 500)
        );
        $this->assertStringNotContainsString(
            '/var/www/html',
            ApiErrorResponder::message('File not found: /var/www/html/writable/private.txt', 400)
        );
    }

    public function testControllerReturnsStableEnvelopeAndRequestId(): void
    {
        $controller = new ApiControllerErrorHarness();
        $controller->initController(Services::request(), Services::response(), Services::logger());

        $response = $controller->exposeFailure('File not found: /var/www/html/writable/private.txt');
        $payload = json_decode($response->getBody(), true);

        $this->assertSame(400, $response->getStatusCode());
        $this->assertSame('invalid_request', $payload['error']);
        $this->assertSame('File not found: [redacted]', $payload['messages']['error']);
        $this->assertMatchesRegularExpression('/^[a-f0-9]{32}$/', $payload['request_id']);
        $this->assertSame($payload['request_id'], $response->getHeaderLine('X-Request-ID'));
        $this->assertStringNotContainsString('/var/www/html', $response->getBody());
    }

    public function testKnownFailuresNameTheirTranslation(): void
    {
        $controller = new ApiControllerErrorHarness();
        $controller->initController(Services::request(), Services::response(), Services::logger());

        $missing = json_decode($controller->exposeFailure('File not found: /var/www/html/writable/private.txt')->getBody(), true);
        $this->assertSame(['error_file_missing', ['name' => 'private.txt']], [$missing['message_key'], $missing['message_params']]);
        $exists = json_decode($controller->exposeFailure('User already exists')->getBody(), true);
        $this->assertSame(['error_user_exists', 'User already exists'], [$exists['message_key'], $exists['messages']['error']]);
        $range = json_decode($controller->exposeFailure('Share max expiry must be between 1 and 365 days')->getBody(), true);
        $this->assertSame(['min' => '1', 'max' => '365'], $range['message_params']);
        $this->assertArrayNotHasKey('message_key', json_decode($controller->exposeFailure('Something else')->getBody(), true));
    }

    public function testEveryCataloguedFailureIsTranslated(): void
    {
        $messages = json_decode((string)file_get_contents(FCPATH . 'assets/i18n/en.json'), true);
        $this->assertSame([], array_values(array_diff(\App\Services\ApiErrorCatalog::keys(), array_keys($messages))));
    }

    public function testKnownPasswordErrorCodeReturnsSafePublicMessage(): void
    {
        $controller = new ApiControllerErrorHarness();
        $controller->initController(Services::request(), Services::response(), Services::logger());

        $response = $controller->exposeFailure('Current password is incorrect', 400, 'current_password_incorrect');
        $payload = json_decode($response->getBody(), true);

        $this->assertSame('current_password_incorrect', $payload['error']);
        $this->assertSame('Current password is incorrect.', $payload['messages']['error']);
    }

    public function testInvalidRemoteEndpointErrorCodeReturnsSafePublicMessage(): void
    {
        $controller = new ApiControllerErrorHarness();
        $controller->initController(Services::request(), Services::response(), Services::logger());

        $response = $controller->exposeFailure(
            'Invalid remote endpoint allowlist entry. Use protocol://host:port.',
            422,
            'invalid_remote_endpoint_allowlist'
        );
        $payload = json_decode($response->getBody(), true);

        $this->assertSame('invalid_remote_endpoint_allowlist', $payload['error']);
        $this->assertSame(
            'Invalid remote endpoint allowlist entry. Use protocol://server:port.',
            $payload['messages']['error']
        );
    }
}
