<?php

namespace App\Services;

use RuntimeException;

/**
 * Compatibility gate for remote protocols and SSH host identity checks.
 */
final class RemoteSecurityPolicy
{
    public const COMPAT = 'compat';
    public const STRICT = 'strict';

    public function mode(): string
    {
        $mode = strtolower(trim((string)(getenv('EXTPLORER_REMOTE_SECURITY_MODE') ?: self::STRICT)));
        if (!in_array($mode, [self::COMPAT, self::STRICT], true)) {
            throw new RuntimeException('EXTPLORER_REMOTE_SECURITY_MODE must be compat or strict.');
        }
        return $mode;
    }

    public function assertProtocolAllowed(string $type, array $config = []): void
    {
        $type = strtolower($type);
        if ($type === 'ssh2') {
            $type = 'sftp';
        }

        if ($this->mode() !== self::STRICT) {
            if ($type === 'ftp') {
                log_message('warning', 'Plain FTP is enabled in compatibility mode; use FTPS or SFTP.');
            }
            if ($type === 'sftp' && trim((string)($config['host_key_fingerprint'] ?? '')) === '') {
                log_message('warning', 'SFTP host-key verification is disabled in compatibility mode.');
            }
            return;
        }

        if ($type === 'ftp') {
            throw new PublicException(lang('Remote.ftp_strict_denied'), 'remote_protocol_disabled');
        }
        if ($type === 'sftp' && $this->normalizeFingerprint((string)($config['host_key_fingerprint'] ?? '')) === '') {
            throw new PublicException('SFTP host-key fingerprint is required in strict remote security mode.', 'remote_fingerprint_required');
        }
    }

    /** Verify the public host key returned by the negotiated SSH connection. */
    public function assertSshHostKey(string $publicKey, string $expected): void
    {
        $expected = $this->normalizeFingerprint($expected);
        if ($expected === '') {
            if ($this->mode() === self::STRICT) throw new PublicException('SFTP host-key fingerprint is required in strict remote security mode.', 'remote_fingerprint_required');
            return;
        }
        $parts = explode(' ', $publicKey, 3);
        $raw = isset($parts[1]) ? base64_decode($parts[1], true) : false;
        $algorithm = match (strlen($expected)) { 32 => 'md5', 40 => 'sha1', 64 => 'sha256', default => null };
        if ($raw === false || $algorithm === null || !hash_equals($expected, hash($algorithm, $raw))) throw new PublicException('SFTP host-key fingerprint verification failed.', 'remote_fingerprint_required');
    }

    private function normalizePin(string $pin): string
    {
        $pin = trim($pin);
        if (str_starts_with(strtolower($pin), 'sha256/')) {
            $pin = substr($pin, 7);
            $decoded = base64_decode($pin, true);
            return is_string($decoded) && strlen($decoded) === 32 ? bin2hex($decoded) : '';
        }
        if (str_starts_with(strtolower($pin), 'sha256:')) {
            $pin = substr($pin, 7);
        }

        $hex = preg_replace('/[^a-f0-9]/i', '', $pin) ?? '';
        if (strlen($hex) === 64 && strlen($hex) === strlen(preg_replace('/[:\s-]/', '', $pin))) {
            return strtolower($hex);
        }

        $decoded = base64_decode($pin, true);
        return is_string($decoded) && strlen($decoded) === 32 ? bin2hex($decoded) : '';
    }

    public function normalizeTlsSpkiPin(string $pin): string
    {
        return $this->normalizePin($pin);
    }

    /** An unreadable pin must fail instead of silently dropping the check. */
    public function requireTlsSpkiPin(string $pin): string
    {
        $normalized = $this->normalizePin($pin);
        if (trim($pin) !== '' && $normalized === '') throw new PublicException('FTPS certificate pin is invalid.', 'remote_certificate_failed');
        return $normalized;
    }

    public function normalizeFingerprint(string $fingerprint): string
    {
        $fingerprint = trim($fingerprint);
        $fingerprint = preg_replace('/\A(?:sha256|sha1|md5):/i', '', $fingerprint) ?? '';
        $hex = preg_replace('/[:\s-]/', '', $fingerprint) ?? '';
        if ($hex !== '' && ctype_xdigit($hex)) return strtolower($hex);
        // Base64 is case-sensitive. Normalize a SHA-256 digest to canonical hex.
        $raw = base64_decode($fingerprint, true);
        return is_string($raw) && strlen($raw) === 32 ? bin2hex($raw) : '';
    }
}
