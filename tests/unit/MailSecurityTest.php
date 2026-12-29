<?php

namespace Tests\Unit;

use App\Services\EmailService;
use App\Services\MailConfigPolicy;
use App\Services\MailConfigurationException;
use App\Services\SendmailPolicy;
use App\Services\SettingsInputPolicy;
use App\Services\SettingsService;
use App\Services\SettingsValidationException;
use CodeIgniter\Email\Email;
use CodeIgniter\Test\CIUnitTestCase;
use Config\Services;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Support\StorageSandbox;

final class MailSecurityTest extends CIUnitTestCase
{
    private StorageSandbox $sandbox;
    private string|false $originalPath;

    protected function setUp(): void
    {
        parent::setUp();
        $this->sandbox = new StorageSandbox();
        $this->originalPath = getenv('EXTPLORER_SENDMAIL_PATH');
        putenv('EXTPLORER_SENDMAIL_PATH');
    }

    protected function tearDown(): void
    {
        putenv($this->originalPath === false ? 'EXTPLORER_SENDMAIL_PATH' : 'EXTPLORER_SENDMAIL_PATH=' . $this->originalPath);
        Services::resetSingle('email');
        $this->sandbox->close();
        parent::tearDown();
    }

    public static function invalidMailFields(): iterable
    {
        yield 'protocol injection' => [['email_protocol' => 'smtp;mail']];
        yield 'protocol type' => [['email_protocol' => []]];
        yield 'null protocol' => [['email_protocol' => null]];
        yield 'TLS typo' => [['smtp_crypto' => 'tlss']];
        yield 'port zero' => [['smtp_port' => 0]];
        yield 'port overflow' => [['smtp_port' => 65536]];
        yield 'fractional port' => [['smtp_port' => 1.5]];
        yield 'stream wrapper' => [['smtp_host' => 'unix:///tmp/socket']];
        yield 'host includes port' => [['smtp_host' => 'server:25']];
        yield 'bracketed wrapper' => [['smtp_host' => '[unix:///tmp/socket]']];
        yield 'bracketed hostname' => [['smtp_host' => '[smtp.example.test]']];
        yield 'IPv6 with port' => [['smtp_host' => '[::1]:25']];
        yield 'header in sender' => [['email_from' => "test@example.com\r\nBcc:other@example.com"]];
        yield 'header in name' => [['email_from_name' => "Name\r\nBcc: other@example.com"]];
    }

    #[DataProvider('invalidMailFields')]
    public function testInvalidMailFieldsNeverReachDelivery(array $fields): void
    {
        $this->expectException(MailConfigurationException::class);
        (new MailConfigPolicy())->transportConfig(array_replace($this->smtp(), $fields));
    }

    public function testNormalizationIsSharedByFingerprintAndActualTransport(): void
    {
        $settings = $this->smtp();
        $variant = array_replace($settings, ['email_protocol' => ' SMTP ', 'smtp_crypto' => ' TLS ',
            'smtp_host' => ' smtp.example.test ', 'smtp_port' => '587']);
        $canonical = (new SettingsInputPolicy())->normalize($variant, []);
        $this->assertSame('tls', $canonical['smtp_crypto']);
        $config = (new MailConfigPolicy())->transportConfig($variant);
        $this->assertSame('tls', $config['SMTPCrypto']);
        $this->assertSame('smtp', $config['protocol']);
        $this->assertSame((new EmailService())->configFingerprint($settings), (new EmailService())->configFingerprint($variant));
        $this->assertSame(' sensitive password ', $config['SMTPPass']);
    }

    public function testPhpMailRemainsAnExplicitTransport(): void
    {
        $config = (new MailConfigPolicy())->transportConfig(array_replace($this->smtp(), ['email_protocol' => 'mail']));
        $this->assertSame('mail', $config['protocol']);
        $this->assertArrayNotHasKey('mailPath', $config);
        $this->assertArrayNotHasKey('SMTPHost', $config);
    }

    public function testIpv6LiteralsHaveOneIdentityAndUseSocketBracketsOnlyInTransport(): void
    {
        $bare = array_replace($this->smtp(), ['smtp_host' => '0:0:0:0:0:0:0:1']);
        $bracketed = array_replace($bare, ['smtp_host' => '[::1]']);
        $policy = new MailConfigPolicy();
        $this->assertSame('::1', $policy->normalize($bracketed)['smtp_host']);
        $this->assertSame('[::1]', $policy->transportConfig($bare)['SMTPHost']);
        $this->assertSame((new EmailService())->configFingerprint($bare), (new EmailService())->configFingerprint($bracketed));
    }

    public function testActualIpv6SmtpDelivery(): void
    {
        Services::resetSingle('email');
        $this->assertInstanceOf(\App\Services\PolicyEmail::class, Services::email());
        $capture = $this->sandbox->root . '/smtp-message';
        $process = proc_open([PHP_BINARY, ROOTPATH . 'tests/Support/smtp-fixture.php', $capture],
            [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
        $this->assertIsResource($process);
        try {
            stream_set_timeout($pipes[1], 5);
            $address = trim((string)fgets($pipes[1]));
            $this->assertMatchesRegularExpression('/^\[::1\]:[0-9]+$/', $address, 'The real IPv6 loopback fixture must start.');
            $port = (int)substr($address, strrpos($address, ':') + 1);
            $settings = array_replace($this->smtp(), ['smtp_host' => '::1', 'smtp_port' => $port,
                'smtp_crypto' => '', 'smtp_user' => '', 'smtp_pass' => '']);
            $previous = getenv('EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS');
            putenv('EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS');
            try {
                // A loopback relay needs explicit operator approval.
                $denied = (new EmailService())->sendTestEmailWithConfig('recipient@example.test', $settings);
                $this->assertSame(['ok' => false, 'error' => 'smtp_target_denied'], $denied);
                $this->assertFileDoesNotExist($capture);

                putenv('EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS=1');
                $result = (new EmailService())->sendTestEmailWithConfig('recipient@example.test', $settings);
            } finally {
                putenv($previous === false ? 'EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS' : 'EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS=' . $previous);
            }
            $this->assertTrue($result['ok']);
            $this->assertStringContainsString('recipient@example.test', (string)file_get_contents($capture));
        } finally {
            proc_terminate($process);
            foreach ($pipes as $pipe) fclose($pipe);
            proc_close($process);
        }
    }

    public function testAReadOnlyPathCannotBeWrittenEvenUsingNull(): void
    {
        $this->expectException(SettingsValidationException::class);
        $this->expectExceptionCode(422);
        (new SettingsInputPolicy())->normalize(['sendmail_path' => null], $this->smtp());
    }

    public static function blockedSendmailPrograms(): iterable
    {
        yield 'legacy uploaded program' => [false, 'uploaded-program', 'sendmail_migration_required'];
        yield 'operator points to writable program' => [true, 'uploaded-program', 'sendmail_unavailable'];
        yield 'shell metacharacters in filename' => [true, 'mailer;echo injected', 'sendmail_unavailable'];
        yield 'read-only file still owned by PHP' => [true, 'readonly-program', 'sendmail_unavailable'];
        yield 'symlink through writable directory' => [true, 'linked-program', 'sendmail_unavailable'];
    }

    #[DataProvider('blockedSendmailPrograms')]
    public function testUploadedExecutablesAreBlockedOnEveryMailEntryPoint(bool $operator, string $name, string $reason): void
    {
        $program = $this->sandbox->root . '/files/' . $name;
        $marker = $this->sandbox->root . '/executed';
        if ($name === 'linked-program') {
            symlink('/usr/bin/true', $program);
        } else {
            file_put_contents($program, "#!/bin/sh\nprintf executed > " . escapeshellarg($marker) . "\n");
            chmod($program, $name === 'readonly-program' ? 0500 : 0700);
        }
        if ($operator) putenv('EXTPLORER_SENDMAIL_PATH=' . $program);
        $settings = array_replace($this->smtp(), ['email_protocol' => 'sendmail', 'sendmail_path' => $program]);
        (new SettingsService())->saveSettings($settings);
        $email = $this->createMock(Email::class);
        $email->expects($this->never())->method('initialize');
        $email->expects($this->never())->method('send');
        Services::injectMock('email', $email);
        $service = new EmailService();
        $this->assertFalse($service->isConfigured($settings));
        $this->assertSame($reason, $service->deliveryStatus($settings)['reason']);
        $this->assertSame($reason, $service->validateConfig($settings)['error']);
        $this->assertFalse($service->sendTestEmail('recipient@example.test'));
        $this->assertFalse($service->sendTestEmailWithConfig('recipient@example.test', $settings)['ok']);
        $this->assertFalse($service->sendTransferNotification([], 'https://example.test/s/test'));
        $this->assertFalse($service->sendDownloadNotification(['sender_email' => 'recipient@example.test']));
        $this->assertFalse($service->sendExpiryReminder(['sender_email' => 'recipient@example.test']));
        $this->assertFileDoesNotExist($marker);
    }

    public function testAnExplicitTrustedOperatorPathOverridesAnUntrustedPersistedValue(): void
    {
        if (!function_exists('posix_geteuid') || posix_geteuid() === 0 || !is_file('/usr/bin/true')) {
            $this->markTestSkipped('Requires a non-root POSIX runtime and a trusted system executable.');
        }
        putenv('EXTPLORER_SENDMAIL_PATH=/usr/bin/true');
        $settings = array_replace($this->smtp(), ['email_protocol' => 'sendmail', 'sendmail_path' => '/tmp/old-untrusted-program']);
        $config = (new MailConfigPolicy())->transportConfig($settings);
        $this->assertSame(escapeshellarg(realpath('/usr/bin/true')), $config['mailPath']);
        $this->assertTrue((new EmailService())->validateConfig($settings)['ok']);
        // Execute only this harmless, operator-selected system program.
        $this->assertTrue((new EmailService())->sendTestEmailWithConfig('recipient@example.test', $settings)['ok']);
    }

    public function testPreFixVerificationCannotAuthorizeTheNewMailTrustContract(): void
    {
        $settings = $this->smtp();
        $settings['email_delivery_verified_fingerprint'] = hash('sha256', json_encode($settings));
        $settings['email_delivery_verified_at'] = gmdate(DATE_ATOM);
        $this->assertFalse((new EmailService())->isDeliveryReady($settings));
    }

    public function testRawRemoteErrorsAreNotReturnedByValidation(): void
    {
        $email = $this->getMockBuilder(Email::class)->disableOriginalConstructor()
            ->onlyMethods(['initialize', 'SMTPConnect', 'SMTPEnd', 'printDebugger'])->getMock();
        $email->method('SMTPConnect')->willThrowException(new \RuntimeException('password=secret internal-host'));
        $email->expects($this->once())->method('SMTPEnd');
        $email->expects($this->never())->method('printDebugger');
        Services::injectMock('email', $email);
        // A public address literal keeps the test independent of DNS.
        $this->assertSame(['ok' => false, 'error' => 'email_validation_failed'],
            (new EmailService())->validateConfig(array_replace($this->smtp(), ['smtp_host' => '192.0.2.25'])));
    }

    public static function deliveryLogs(): iterable
    {
        yield 'refused' => ['fsockopen(): Unable to connect to mail.example.test:587 (Connection refused)', 'email_failed_connection'];
        yield 'unknown host' => ['fsockopen(): php_network_getaddresses: getaddrinfo for mail.example.test failed', 'email_failed_connection'];
        yield 'certificate' => ['stream_socket_enable_crypto(): SSL operation failed with code 1. certificate verify failed', 'email_failed_encryption'];
        yield 'login' => ["hello: 250-STARTTLS\n250 AUTH LOGIN\nFailed to authenticate password. Error: 535 5.7.8 rejected", 'email_failed_login'];
        yield 'recipient' => ["hello: 250-STARTTLS\nfrom: 250 ok\nto: 550 no such user", 'email_failed_recipient'];
        yield 'sender' => ["hello: 250-STARTTLS\nfrom: 553 not allowed", 'email_failed_address'];
        yield 'something else' => ["hello: 250-STARTTLS\n250 AUTH LOGIN\ndata: 451 try later", 'email_delivery_failed'];
    }

    #[DataProvider('deliveryLogs')]
    public function testAFailedDeliveryNamesTheStepWithoutTheReply(string $log, string $expected): void
    {
        $class = new \ReflectionMethod(EmailService::class, 'failureClass');
        $this->assertSame($expected, $class->invoke(new EmailService(), new Email(), new \RuntimeException($log), 'email_delivery_failed'));
        $this->assertNotSame('Mail.' . $expected, lang('Mail.' . $expected));
    }

    public function testMessagesUseTheLanguageOfTheSender(): void
    {
        $settings = new \App\Services\SettingsService();
        // A public address literal keeps the test independent of DNS.
        $settings->saveSettings(array_replace($this->smtp(), ['smtp_host' => '192.0.2.25']));
        $email = $this->getMockBuilder(Email::class)->onlyMethods(['send', 'setSubject', 'setMessage'])->getMock();
        $email->method('send')->willReturn(true);
        $sent = [];
        foreach (['setSubject', 'setMessage'] as $method) {
            $email->method($method)->willReturnCallback(function (string $text) use (&$sent, $email): Email { $sent[] = $text; return $email; });
        }
        Services::injectMock('email', $email);
        $service = new EmailService();
        $service->markDeliveryVerified($settings->getSettings());
        $transfer = ['sender_name' => 'erin', 'recipient_email' => 'recipient@example.test', 'subject' => '', 'message' => '', 'locale' => 'de', 'expires_at' => 1798000000];
        $this->assertTrue($service->sendTransferNotification($transfer, 'https://example.test/s/1'));
        $this->assertSame('Dateien für Sie', $sent[0]);
        $this->assertStringContainsString('erin hat Ihnen Dateien gesendet.', $sent[1]);
        $this->assertStringContainsString('2026', $sent[1]);
        $this->assertStringNotContainsString('Nachricht', $sent[1]);
        $this->assertTrue($service->sendExpiryReminder(['sender_email' => 'erin@example.test', 'subject' => 'Fotos', 'locale' => 'xx']));
        $this->assertStringContainsString('subject “Fotos”', $sent[3]);
    }

    private function smtp(): array
    {
        return ['email_protocol' => 'smtp', 'smtp_host' => 'smtp.example.test', 'smtp_port' => 587,
            'smtp_user' => 'test-user', 'smtp_pass' => ' sensitive password ', 'smtp_crypto' => 'tls',
            'email_from' => 'test@example.test', 'email_from_name' => 'Test'];
    }
}
