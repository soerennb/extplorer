<?php

namespace Tests\Unit;

use App\Services\PublicException;
use App\Services\RemoteConnection;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;

final class RemoteConnectionTest extends CIUnitTestCase
{
    private const INPUT = ['host' => ' Files.Example.test ', 'port' => '2222', 'user' => 'ann', 'pass' => 'secret',
        'host_key_fingerprint' => 'abababababababababababababababababababababababababababababababab'];

    private string $originalKey;

    protected function setUp(): void
    {
        parent::setUp();
        $this->originalKey = (string)config('Encryption')->key;
        config('Encryption')->key = random_bytes(32);
        Services::resetSingle('encrypter');
    }

    protected function tearDown(): void
    {
        config('Encryption')->key = $this->originalKey;
        Services::resetSingle('encrypter');
        parent::tearDown();
    }

    public function testStoredFormIsEncryptedAndReadsBackTheSameConnection(): void
    {
        $connection = RemoteConnection::fromInput('ssh2', self::INPUT);
        $config = $connection->toConfig();
        $this->assertSame(['files.example.test', 2222, 'ann', '/'], [$config['host'], $config['port'], $config['user'], $config['root']]);
        $this->assertStringStartsWith('enc:', $config['pass']);
        $this->assertSame('', $config['private_key']);
        $this->assertEquals($connection, RemoteConnection::fromStored('sftp', $config));
    }

    public function testStoredKeyIsNotUsedForPasswordAuthentication(): void
    {
        $keys = ['private_key' => 'private', 'public_key' => 'public'];
        $password = RemoteConnection::fromInput('sftp', $keys + self::INPUT);
        $this->assertSame('', $this->adapterKey(RemoteConnection::fromStored('sftp', $password->toConfig())));
        $this->assertSame('private', $this->adapterKey(RemoteConnection::fromInput('sftp', ['auth_method' => 'private_key'] + $keys + self::INPUT)));
        $this->assertSame('private', $this->adapterKey(RemoteConnection::fromStored('sftp', $keys + self::INPUT)), 'Older records name no method.');
    }

    public function testSavedCredentialsAreKeptOnlyForTheSameEndpoint(): void
    {
        $saved = RemoteConnection::fromInput('sftp', self::INPUT);
        $this->assertEquals($saved, RemoteConnection::fromInput('sftp', ['pass' => ''] + self::INPUT, $saved));
        foreach (['host' => 'other.example.test', 'port' => 22, 'user' => 'bob', 'host_key_fingerprint' => str_repeat('cd', 32)] as $field => $value) {
            try {
                RemoteConnection::fromInput('sftp', [$field => $value, 'pass' => ''] + self::INPUT, $saved);
                $this->fail("Saved credentials were reused after changing {$field}.");
            } catch (PublicException $error) { $this->assertSame('remote_credentials_required', $error->errorKey); }
        }
    }

    public static function invalidInput(): iterable
    {
        yield 'protocol' => ['local', [], 'remote_protocol_required'];
        yield 'host' => ['ftp', ['host' => ['x']], 'remote_credentials_required'];
        yield 'user' => ['ftp', ['user' => ' '], 'remote_credentials_required'];
        yield 'password' => ['ftp', ['pass' => ''], 'remote_credentials_required'];
        yield 'port' => ['ftp', ['port' => '70000'], 'remote_port_invalid'];
        yield 'empty port' => ['ftp', ['port' => ''], 'remote_port_invalid'];
        yield 'method' => ['sftp', ['auth_method' => 'none'], 'remote_credentials_required'];
        yield 'key for FTP' => ['ftp', ['auth_method' => 'private_key'], 'remote_key_invalid'];
        yield 'missing key' => ['sftp', ['auth_method' => 'private_key'], 'remote_credentials_required'];
        yield 'large key' => ['sftp', ['private_key' => str_repeat('x', 1024 * 1024 + 1)], 'remote_key_invalid'];
        yield 'certificate pin' => ['ftps', ['tls_spki_pin' => 'nonsense'], 'remote_certificate_failed'];
    }

    #[DataProvider('invalidInput')]
    public function testInvalidInputNamesTheProblem(string $protocol, array $change, string $key): void
    {
        try {
            RemoteConnection::fromInput($protocol, $change + self::INPUT);
            $this->fail('The input must be rejected.');
        } catch (PublicException $error) { $this->assertSame($key, $error->errorKey); }
    }

    private function adapterKey(RemoteConnection $connection): string
    {
        $adapter = $connection->fileSystem();
        return (new \ReflectionProperty($adapter, 'privateKey'))->getValue($adapter);
    }
}
