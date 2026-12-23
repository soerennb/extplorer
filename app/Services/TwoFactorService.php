<?php

namespace App\Services;

use OTPHP\TOTP;
use BaconQrCode\Renderer\ImageRenderer;
use BaconQrCode\Renderer\Image\SvgImageBackEnd;
use BaconQrCode\Renderer\RendererStyle\RendererStyle;
use BaconQrCode\Writer;

class TwoFactorService
{
    public function __construct(private ?\Closure $clock = null) {}

    /**
     * Generates a new random secret.
     */
    public function generateSecret(): string
    {
        // 32 Base32 characters are the 160 bits recommended for SHA-1, short enough to type.
        return substr(trim(TOTP::create()->getSecret()), 0, 32);
    }

    /**
     * Generates a QR Code Data URI for the secret.
     */
    public function getQrCodeUrl(string $user, string $secret): string
    {
        $renderer = new ImageRenderer(
            new RendererStyle(200),
            new SvgImageBackEnd()
        );
        $writer = new Writer($renderer);
        $qrCode = $writer->writeString($this->provisioningUri($user, $secret));

        return 'data:image/svg+xml;base64,' . base64_encode($qrCode);
    }

    /** Address that opens an authenticator app on the same device */
    public function provisioningUri(string $user, string $secret): string
    {
        $totp = TOTP::create($secret);
        $totp->setLabel($user);
        $totp->setIssuer('eXtplorer');

        return $totp->getProvisioningUri();
    }

    /**
     * Verifies a code against a secret.
     */
    public function verifyCode(string $secret, string $code): bool
    {
        if (!$secret) return false;
        $totp = TOTP::create($secret);
        return $totp->verify($code, $this->clock !== null ? ($this->clock)() : null);
    }

    /**
     * Generates a set of recovery codes.
     */
    public function generateRecoveryCodes(int $count = 8): array
    {
        $codes = [];
        for ($i = 0; $i < $count; $i++) {
            $codes[] = bin2hex(random_bytes(5)); // 10 chars hex
        }
        return $codes;
    }
}
