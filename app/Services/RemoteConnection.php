<?php

namespace App\Services;

use App\Services\VFS\FtpAdapter;
use App\Services\VFS\RemoteFileSystem;
use App\Services\VFS\Ssh2Adapter;

/** Address, identity and credentials of one FTP, FTPS or SFTP account. Secrets are plain text only in here. */
final class RemoteConnection
{
    /** Configuration keys that are encrypted at rest and never sent to clients. */
    public const SECRETS = ['pass', 'private_key', 'public_key', 'private_key_passphrase'];

    private const MAX_KEY_BYTES = 1024 * 1024;

    /** @param array<string, string> $secrets Plain values by configuration key */
    private function __construct(
        public readonly string $protocol,
        private readonly string $host,
        private readonly int $port,
        private readonly string $user,
        private readonly string $root,
        private readonly string $authMethod,
        #[\SensitiveParameter] private readonly array $secrets,
        private readonly string $hostKeyFingerprint,
        private readonly string $tlsSpkiPin
    ) {
    }

    public static function isRemote(string $protocol): bool
    {
        return in_array(self::normalizeProtocol($protocol), ['ftp', 'ftps', 'sftp'], true);
    }

    /**
     * Validate what a person entered.
     *
     * @param array<string, mixed> $input
     * @param self|null $saved Fills in credentials that were left empty, but only for the endpoint they were entered for
     */
    public static function fromInput(string $protocol, #[\SensitiveParameter] array $input, ?self $saved = null): self
    {
        if (!self::isRemote($protocol)) throw new PublicException('Select FTP, FTPS or SFTP before testing the connection.', 'remote_protocol_required');
        $input['auth_method'] ??= $saved->authMethod ?? 'password';
        $connection = self::read($protocol, $input);
        if ($connection->host === '') throw new PublicException('Remote host is required.', 'remote_credentials_required');
        if ($connection->user === '') throw new PublicException('Remote username is required.', 'remote_credentials_required');
        if ($connection->port < 1 || $connection->port > 65535) throw new PublicException('Port must be between 1 and 65535.', 'remote_port_invalid');
        if (!in_array($connection->authMethod, ['password', 'private_key'], true)) {
            throw new PublicException('Remote authentication method is invalid.', 'remote_credentials_required');
        }
        if ($connection->protocol !== 'sftp' && $connection->authMethod !== 'password') {
            throw new PublicException('Private-key authentication is only supported for SFTP.', 'remote_key_invalid');
        }
        if ($connection->protocol === 'ftps') (new RemoteSecurityPolicy())->requireTlsSpkiPin($connection->tlsSpkiPin);
        // Never send saved credentials to another host, port, account, protocol or host identity.
        if ($saved !== null && $connection->sameEndpoint($saved)) $connection = $connection->withMissingSecrets($saved->secrets);

        $secrets = $connection->secrets;
        if ($connection->authMethod === 'password' && $secrets['pass'] === '') {
            throw new PublicException($saved !== null ? lang('Remote.credentials_required') : 'Remote password is required.', 'remote_credentials_required');
        }
        if ($connection->authMethod === 'private_key' && ($secrets['private_key'] === '' || $secrets['public_key'] === '')) {
            throw new PublicException($saved !== null ? lang('Remote.credentials_required') : 'SFTP private and public keys are required.', 'remote_credentials_required');
        }
        if (strlen($secrets['private_key']) > self::MAX_KEY_BYTES || strlen($secrets['public_key']) > self::MAX_KEY_BYTES) {
            throw new PublicException('SFTP key material is too large.', 'remote_key_invalid');
        }
        return $connection;
    }

    /** @param array<string, mixed> $config As returned by toConfig(), or an older record with plain secrets */
    public static function fromStored(string $protocol, #[\SensitiveParameter] array $config): self
    {
        if (!self::isRemote($protocol)) throw new \RuntimeException('Persisted mount type is invalid.');
        $credentials = new RemoteCredentialService();
        foreach (self::SECRETS as $key) $config[$key] = $credentials->reveal(self::text($config, $key));
        // Older records name no method; the adapter then preferred the key.
        $config['auth_method'] ??= $config['private_key'] !== '' ? 'private_key' : 'password';
        return self::read($protocol, $config);
    }

    /** @return array<string, mixed> Ready to be stored, with encrypted secrets */
    public function toConfig(): array
    {
        $config = [
            'host' => $this->host,
            'port' => $this->port,
            'user' => $this->user,
            'root' => $this->root,
            'auth_method' => $this->authMethod,
        ];
        if ($this->protocol === 'sftp') $config['host_key_fingerprint'] = $this->hostKeyFingerprint;
        if ($this->protocol === 'ftps') $config['tls_spki_pin'] = (new RemoteSecurityPolicy())->normalizeTlsSpkiPin($this->tlsSpkiPin);
        $credentials = new RemoteCredentialService();
        return $config + array_map($credentials->protect(...), $this->secrets);
    }

    /** The connection is opened by the first operation, or by connect(). */
    public function fileSystem(): RemoteFileSystem
    {
        if ($this->protocol !== 'sftp') {
            return new FtpAdapter($this->host, $this->user, $this->secrets['pass'], $this->port, $this->root, $this->protocol === 'ftps', $this->tlsSpkiPin);
        }
        $key = $this->authMethod === 'private_key';
        return new Ssh2Adapter($this->host, $this->user, $this->secrets['pass'], $this->port, $this->root, $this->hostKeyFingerprint,
            $key ? $this->secrets['private_key'] : '', $key ? $this->secrets['public_key'] : '', $key ? $this->secrets['private_key_passphrase'] : '');
    }

    private function sameEndpoint(self $other): bool
    {
        $security = new RemoteSecurityPolicy();
        return [$this->protocol, $this->host, $this->port, $this->user] === [$other->protocol, $other->host, $other->port, $other->user]
            && match ($this->protocol) {
                'sftp' => $security->normalizeFingerprint($this->hostKeyFingerprint) === $security->normalizeFingerprint($other->hostKeyFingerprint),
                'ftps' => $security->normalizeTlsSpkiPin($this->tlsSpkiPin) === $security->normalizeTlsSpkiPin($other->tlsSpkiPin),
                default => true,
            };
    }

    /** @param array<string, string> $saved */
    private function withMissingSecrets(#[\SensitiveParameter] array $saved): self
    {
        $secrets = [];
        foreach ($this->secrets as $key => $value) $secrets[$key] = $value !== '' ? $value : $saved[$key];
        return new self($this->protocol, $this->host, $this->port, $this->user, $this->root, $this->authMethod, $secrets, $this->hostKeyFingerprint, $this->tlsSpkiPin);
    }

    /** @param array<string, mixed> $values */
    private static function read(string $protocol, #[\SensitiveParameter] array $values): self
    {
        $protocol = self::normalizeProtocol($protocol);
        $secrets = [];
        foreach (self::SECRETS as $key) $secrets[$key] = self::text($values, $key);
        return new self(
            $protocol,
            strtolower(trim(self::text($values, 'host'))),
            (int)self::text($values, 'port', $protocol === 'sftp' ? '22' : '21'),
            trim(self::text($values, 'user')),
            trim(self::text($values, 'root')) ?: '/',
            strtolower(trim(self::text($values, 'auth_method'))),
            $secrets,
            trim(self::text($values, 'host_key_fingerprint')),
            trim(self::text($values, 'tls_spki_pin'))
        );
    }

    /** @param array<string, mixed> $values */
    private static function text(#[\SensitiveParameter] array $values, string $key, string $default = ''): string
    {
        $value = $values[$key] ?? $default;
        return is_scalar($value) ? (string)$value : '';
    }

    private static function normalizeProtocol(string $protocol): string
    {
        $protocol = strtolower(trim($protocol));
        return $protocol === 'ssh2' ? 'sftp' : $protocol;
    }
}
