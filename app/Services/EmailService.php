<?php

namespace App\Services;

use Config\Services;

class EmailService
{
    private $email;
    private SettingsService $settingsService;
    private ?string $lastError = null;

    public function __construct()
    {
        $this->email = Services::email();
        $this->settingsService = new SettingsService();
    }

    private function prepare(array $settings): bool
    {
        $this->lastError = null;
        try {
            $config = (new MailConfigPolicy())->deliveryConfig($settings);
        } catch (MailConfigurationException $error) {
            log_message('warning', 'Mail operation denied: {reason}', ['reason' => $error->reason]);
            $this->lastError = $error->reason;
            return false;
        }
        $this->email->initialize($config);
        $this->email->setFrom($config['fromEmail'], $config['fromName']);
        return true;
    }

    public function sendTestEmail(string $recipient): bool
    {
        if (!$this->prepare($this->settingsService->getSettings())) {
            log_message('warning', 'Email send skipped: email settings are not configured.');
            return false;
        }

        $this->email->setTo($recipient);
        $this->email->setSubject('eXtplorer Test Email');
        $this->email->setMessage('<h1>Test Email</h1><p>If you are reading this, your email settings are correct.</p>');

        if ($this->email->send()) {
            return true;
        } else {
            // Log error
            log_message('error', 'Test email delivery failed.');
            return false;
        }
    }

    public function sendTransferNotification(array $transfer, string $link): bool
    {
        $settings = $this->settingsService->getSettings();
        if (!$this->isDeliveryReady($settings) || !$this->prepare($settings)) {
            log_message('warning', 'Transfer email skipped: email delivery is not ready.');
            return false;
        }

        $texts = new BundleTranslations($transfer['locale'] ?? null);
        $address = filter_var($transfer['sender_email'] ?? '', FILTER_VALIDATE_EMAIL) ?: null;
        $message = trim((string)($transfer['message'] ?? ''));
        $subject = trim((string)preg_replace('/[\r\n]+/', ' ', (string)($transfer['subject'] ?? '')));
        $link = esc($link);
        $body = '<h2>' . esc($texts->get('mail_transfer_heading')) . '</h2>'
            . '<p>' . esc($texts->get('mail_transfer_intro', ['sender' => $address ?? (string)($transfer['sender_name'] ?? '')])) . '</p>';
        if ($message !== '') $body .= '<p><strong>' . esc($texts->get('mail_message')) . '</strong><br>' . nl2br(esc($message)) . '</p>';
        $body .= "<p><a href='{$link}' style='padding: 10px 20px; background: #0b5ed7; color: white; text-decoration: none; border-radius: 5px;'>"
            . esc($texts->get('mail_download')) . "</a></p><p><small>{$link}</small></p>";
        if (!empty($transfer['expires_at'])) {
            $body .= '<p><small>' . esc($texts->get('mail_expires', ['date' => $texts->date((int)$transfer['expires_at'])])) . '</small></p>';
        }

        if ($address !== null) $this->email->setReplyTo($address);
        return $this->deliver($transfer['recipient_email'], $subject !== '' ? mb_substr($subject, 0, 200) : $texts->get('mail_transfer_subject'), $body, $texts);
    }

    public function sendDownloadNotification(array $share): bool
    {
        $recipient = $share['sender_email'] ?? null;
        if (!$recipient) return false;

        if (!$this->prepare($this->settingsService->getSettings())) {
            log_message('warning', 'Download notification skipped: email settings are not configured.');
            return false;
        }
        return $this->notifySender($share, 'mail_downloaded');
    }

    public function sendExpiryReminder(array $share): bool
    {
        if (!$this->prepare($this->settingsService->getSettings())) return false;
        return $this->notifySender($share, 'mail_reminder');
    }

    /** @param string $key Prefix of the texts for the subject and the message */
    private function notifySender(array $share, string $key): bool
    {
        $texts = new BundleTranslations($share['locale'] ?? null);
        $subject = trim((string)($share['subject'] ?? '')) ?: $texts->get('mail_transfer_subject');
        $body = '<h2>' . esc($texts->get($key . '_subject')) . '</h2><p>' . esc($texts->get($key . '_text', ['subject' => $subject])) . '</p>';
        if ($key === 'mail_reminder' && !empty($share['expires_at'])) {
            $body .= '<p>' . esc($texts->get('mail_expires', ['date' => $texts->date((int)$share['expires_at'])])) . '</p>';
        }
        return $this->deliver((string)$share['sender_email'], $texts->get($key . '_subject'), $body, $texts);
    }

    private function deliver(string $recipient, string $subject, string $body, BundleTranslations $texts): bool
    {
        $this->email->setTo($recipient);
        $this->email->setSubject($subject);
        $this->email->setMessage('<!DOCTYPE html><html lang="' . esc($texts->locale) . '"><head><meta charset="utf-8"></head><body>' . $body . '</body></html>');
        return $this->email->send();
    }

    /**
     * Name the step at which an SMTP delivery failed. Only the class leaves this method: replies of the
     * server and exception messages can contain credentials or details of the internal network.
     */
    private function failureClass(object $email, ?\Throwable $exception, string $fallback): string
    {
        $log = (string)$exception?->getMessage();
        try {
            $log .= "\n" . implode("\n", (array)(new \ReflectionProperty(\CodeIgniter\Email\Email::class, 'debugMessageRaw'))->getValue($email));
        } catch (\Throwable) {
            // Without the log the exception alone decides.
        }
        return match (true) {
            preg_match('/certificate|SSL operation|SSL:|crypto|^starttls: [45]\d\d/mi', $log) === 1 => 'email_failed_encryption',
            preg_match('/fsockopen|stream_socket|getaddrinfo|Connection (?:refused|timed out)/i', $log) === 1 => 'email_failed_connection',
            preg_match('/Failed to (?:authenticate|send AUTH)|\b53[0458][ -]/i', $log) === 1 => 'email_failed_login',
            preg_match('/^(?:from|to): 5\d\d/m', $log) === 1 => 'email_failed_address',
            default => $fallback,
        };
    }

    public function getDebugger(): string
    {
        return lang('Mail.email_delivery_failed');
    }

    public function sendTestEmailWithConfig(string $recipient, array $settings): array
    {
        if (filter_var($recipient, FILTER_VALIDATE_EMAIL) === false || !$this->prepare($settings)) {
            return ['ok' => false, 'error' => $this->lastError ?? $this->configurationError($settings) ?? 'invalid_email_settings'];
        }
        $this->email->setTo($recipient);
        $this->email->setSubject('eXtplorer Test Email');
        $this->email->setMessage('<h1>Test Email</h1><p>If you are reading this, your email settings are correct.</p>');
        $exception = null;
        try {
            $ok = $this->email->send();
        } catch (\Throwable $exception) {
            $ok = false;
        }
        return ['ok' => $ok, 'error' => $ok ? null : $this->failureClass($this->email, $exception, 'email_delivery_failed')];
    }

    public function validateConfig(array $settings): array
    {
        if (($error = $this->configurationError($settings)) !== null) {
            return ['ok' => false, 'error' => $error];
        }
        try {
            $config = (new MailConfigPolicy())->deliveryConfig($settings);
        } catch (MailConfigurationException $error) {
            return ['ok' => false, 'error' => $error->reason];
        }
        if ($config['protocol'] !== 'smtp') return ['ok' => true];

        // Never return SMTP responses or exception messages: they may contain
        // credentials, remote-controlled text, or internal network details.
        $email = Services::email();
        $email->initialize($config);
        $end = $exception = null;
        try {
            $ref = new \ReflectionClass($email);
            $connect = $ref->getMethod('SMTPConnect');
            $auth = $ref->getMethod('SMTPAuthenticate');
            $end = $ref->getMethod('SMTPEnd');
            $ok = (bool)$connect->invoke($email) && (bool)$auth->invoke($email);
        } catch (\Throwable $exception) {
            $ok = false;
        } finally {
            if ($end !== null) {
                try { $end->invoke($email); } catch (\Throwable) {}
            }
        }
        return ['ok' => $ok, 'error' => $ok ? null : $this->failureClass($email, $exception, 'email_validation_failed')];
    }

    public function configurationError(array $settings): ?string
    {
        try {
            (new MailConfigPolicy())->transportConfig($settings);
            return null;
        } catch (MailConfigurationException $error) {
            return $error->reason;
        }
    }

    /**
     * Return the current delivery readiness state without exposing secrets.
     *
     * @return array{ready: bool, configured: bool, reason: string, verified_at: ?string}
     */
    public function deliveryStatus(?array $settings = null): array
    {
        $settings ??= $this->settingsService->getSettings();
        $configured = $this->isConfigured($settings);
        $verifiedAt = is_string($settings['email_delivery_verified_at'] ?? null)
            ? $settings['email_delivery_verified_at']
            : null;

        if (!$configured) {
            return [
                'ready' => false,
                'configured' => false,
                'reason' => $this->configurationError($settings) ?? 'email_not_configured',
                'verified_at' => $verifiedAt,
            ];
        }

        $fingerprint = (string)($settings['email_delivery_verified_fingerprint'] ?? '');
        $ready = $fingerprint !== ''
            && hash_equals($this->configFingerprint($settings), $fingerprint)
            && $verifiedAt !== null
            && $verifiedAt !== '';

        return [
            'ready' => $ready,
            'configured' => true,
            'reason' => $ready ? 'verified' : 'test_required',
            'verified_at' => $verifiedAt,
        ];
    }

    public function isDeliveryReady(?array $settings = null): bool
    {
        return $this->deliveryStatus($settings)['ready'];
    }

    /**
     * Hash only the effective mail configuration. The password is included in
     * the hash so credential changes invalidate verification, but the secret
     * itself is never persisted in the verification record.
     */
    public function configFingerprint(array $settings): string
    {
        // Version the trust contract so pre-fix tests cannot authorize delivery.
        $config = (new MailConfigPolicy())->transportConfig($settings);
        return hash('sha256', 'mail-v2:' . json_encode($config, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function markDeliveryVerified(array $settings): string
    {
        $verifiedAt = gmdate(DATE_ATOM);
        $this->settingsService->saveSettings([
            'email_delivery_verified_fingerprint' => $this->configFingerprint($settings),
            'email_delivery_verified_at' => $verifiedAt,
        ]);

        return $verifiedAt;
    }

    public function invalidateDeliveryVerification(): void
    {
        $this->settingsService->saveSettings([
            'email_delivery_verified_fingerprint' => '',
            'email_delivery_verified_at' => null,
        ]);
    }

    public function isConfigured(array $settings): bool
    {
        return $this->configurationError($settings) === null;
    }
}
