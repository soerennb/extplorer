<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Services\TwoFactorService;
use CodeIgniter\Test\CIUnitTestCase;

final class TwoFactorServiceTest extends CIUnitTestCase
{
    public function testTheSecretCanBeTypedAndOpensAnApp(): void
    {
        $service = new TwoFactorService();
        $secret = $service->generateSecret();
        $this->assertMatchesRegularExpression('/^[A-Z2-7]{32}$/', $secret);
        $this->assertNotSame($secret, $service->generateSecret());
        $uri = $service->provisioningUri('alice', $secret);
        $this->assertStringStartsWith('otpauth://totp/eXtplorer%3Aalice?', $uri);
        $this->assertStringContainsString('secret=' . $secret, $uri);
        $this->assertTrue($service->verifyCode($secret, \OTPHP\TOTP::create($secret)->now()));
    }
}
