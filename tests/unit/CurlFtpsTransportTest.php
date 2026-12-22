<?php

namespace Tests\Unit;

use App\Services\VFS\CurlFtpsTransport;
use CodeIgniter\Test\CIUnitTestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use RuntimeException;

/** Runs the FTPS client against a disposable, deliberately hostile loopback server. */
final class CurlFtpsTransportTest extends CIUnitTestCase
{
    private const HOST = 'ftps.example.test';
    private static string $certificates;
    private static string $pin;
    /** @var resource|null */
    private $server = null;

    public static function setUpBeforeClass(): void
    {
        parent::setUpBeforeClass();
        self::$certificates = sys_get_temp_dir() . '/extplorer-ftps-' . bin2hex(random_bytes(6));
        mkdir(self::$certificates, 0700);
        $config = self::$certificates . '/openssl.cnf';
        file_put_contents($config, "[req]\ndistinguished_name=dn\n[dn]\n[ca]\nbasicConstraints=critical,CA:TRUE\n"
            . '[server]' . "\nsubjectAltName=DNS:" . self::HOST . "\n[other]\nsubjectAltName=DNS:other.example.test\n");
        $issue = static function (string $name, string $section, $ca = null, $caKey = null) use ($config): array {
            $options = ['config' => $config, 'x509_extensions' => $section, 'digest_alg' => 'sha256',
                'private_key_type' => OPENSSL_KEYTYPE_EC, 'curve_name' => 'prime256v1',
                // PHP before 8.4 checks the length even for EC keys.
                'private_key_bits' => 2048];
            $key = openssl_pkey_new($options);
            $certificate = openssl_csr_sign(openssl_csr_new(['commonName' => $name], $key, $options), $ca, $caKey ?? $key, 2, $options, random_int(1, PHP_INT_MAX));
            openssl_x509_export($certificate, $pem);
            openssl_pkey_export($key, $keyPem, null, $options);
            return [$certificate, $key, $pem, $keyPem];
        };
        [$ca, $caKey, $caPem] = $issue('Test CA', 'ca');
        [$rogue, $rogueKey] = $issue('Rogue CA', 'ca');
        file_put_contents(self::$certificates . '/ca.pem', $caPem);
        foreach (['server' => ['server', $ca, $caKey], 'other-host' => ['other', $ca, $caKey], 'untrusted' => ['server', $rogue, $rogueKey]] as $file => [$section, $issuer, $issuerKey]) {
            [, $key, $pem, $keyPem] = $issue($file, $section, $issuer, $issuerKey);
            file_put_contents(self::$certificates . "/$file.pem", $pem . $keyPem);
            if ($file === 'server') {
                $public = preg_replace('/-----[^-]+-----|\s+/', '', openssl_pkey_get_details($key)['key']);
                self::$pin = hash('sha256', base64_decode($public));
            }
        }
    }

    public static function tearDownAfterClass(): void
    {
        array_map('unlink', glob(self::$certificates . '/*'));
        rmdir(self::$certificates);
        parent::tearDownAfterClass();
    }

    protected function tearDown(): void
    {
        if ($this->server !== null) {
            proc_terminate($this->server);
            proc_close($this->server);
            foreach (['port', 'commands'] as $file) @unlink(self::$certificates . '/' . $file);
        }
        parent::tearDown();
    }

    public function testVerifiedConnectionTransfersFilesAndIgnoresPassiveRedirects(): void
    {
        $transport = $this->connect('normal', self::$pin);
        $this->assertCount(1, (array)$transport->listLines('/'));
        $this->assertSame('small payload', $this->download($transport, '/small.txt'));

        $source = tmpfile();
        fwrite($source, 'uploaded');
        $this->assertTrue($transport->upload('/new file #%2F.txt', $source));
        $this->assertTrue($transport->rename('/new file #%2F.txt', '/renamed.txt'));
        $this->assertSame('uploaded', $this->download($transport, '/renamed.txt'));
        $this->assertTrue($transport->delete('/renamed.txt'));
        $this->assertSame(1, substr_count($this->commands(), 'PASS '), 'All requests share one verified login.');
        $this->assertFalse($transport->delete('/renamed.txt'));
        $this->assertFalse($transport->rename('/missing', '/x'));
    }

    public static function identities(): iterable
    {
        yield 'unknown CA' => ['untrusted', null];
        yield 'other host name' => ['wrong-host', null];
        yield 'different pin' => ['normal', str_repeat('ab', 32)];
        yield 'no TLS offered' => ['no-tls', null];
    }

    #[DataProvider('identities')]
    public function testUnverifiedServersNeverReceiveCredentials(string $scenario, ?string $pin): void
    {
        try {
            $this->connect($scenario, $pin ?? '');
            $this->fail('The server must be refused.');
        } catch (RuntimeException $error) {
            $this->assertStringContainsString('certificate verification failed', $error->getMessage());
        }
        $this->assertStringContainsString('AUTH', $this->commands());
        $this->assertDoesNotMatchRegularExpression('/USER|PASS|secret/', $this->commands());
    }

    public function testDataConnectionIsVerifiedSeparately(): void
    {
        $transport = $this->connect('data-certificate');
        $source = tmpfile();
        fwrite($source, 'confidential');
        foreach ([fn() => $transport->listLines('/'), fn() => $this->download($transport, '/small.txt'), fn() => $transport->upload('/new.txt', $source)] as $operation) {
            try {
                $operation();
                $this->fail('An unverified data connection must be refused.');
            } catch (RuntimeException $error) {
                $this->assertStringContainsString('certificate verification failed', $error->getMessage());
            }
            // A late reply to the failed transfer must not be taken for the result of the next command.
            $this->assertFalse($transport->delete('/missing.txt'));
        }
    }

    public function testEndlessResponsesStopAtTheLimit(): void
    {
        $transport = $this->connect('endless');
        foreach ([fn() => $transport->listLines('/'), fn() => $this->download($transport, '/any')] as $operation) {
            try {
                $operation();
                $this->fail('The limit must apply.');
            } catch (RuntimeException $error) {
                $this->assertStringContainsString('exceeds the configured resource limit', $error->getMessage());
            }
        }
    }

    public function testLineBreaksCannotInjectCommands(): void
    {
        $transport = $this->connect('normal');
        $this->expectExceptionMessage('Invalid characters');
        $transport->delete("/a\r\nDELE /small.txt");
    }

    private function connect(string $scenario, string $pin = ''): CurlFtpsTransport
    {
        $directory = self::$certificates;
        $server = proc_open([PHP_BINARY, dirname(__DIR__) . '/Support/hostile-ftps-server.php', $directory, $scenario],
            [['file', '/dev/null', 'r'], ['file', '/dev/null', 'w'], ['file', '/dev/null', 'w']], $pipes);
        $this->assertIsResource($server);
        $this->server = $server;
        for ($i = 0; $i < 200 && !is_file($directory . '/port'); $i++) usleep(25000);
        return new CurlFtpsTransport(self::HOST, '127.0.0.1', (int)file_get_contents($directory . '/port'), 'alice', 'secret', 5, 100, $pin, $directory . '/ca.pem');
    }

    private function download(CurlFtpsTransport $transport, string $path): string
    {
        $target = tmpfile();
        $transport->download($path, $target, 65536);
        rewind($target);
        return (string)stream_get_contents($target);
    }

    private function commands(): string
    {
        return (string)file_get_contents(self::$certificates . '/commands');
    }
}
