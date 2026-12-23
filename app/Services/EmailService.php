<?php

namespace App\Services;

use Config\Services;

class EmailService
{
    private const LISTED_FILES = 10;

    private $email;
    private SettingsService $settingsService;
    private ?string $lastError = null;
    private ?string $lastFailure = null;

    public function __construct()
    {
        $this->email = Services::email();
        $this->settingsService = new SettingsService();
    }

    private function prepare(array $settings): bool
    {
        $this->lastError = null;
        $this->lastFailure = null;
        try {
            $config = (new MailConfigPolicy())->deliveryConfig($settings);
        } catch (MailConfigurationException $error) {
            log_message('warning', 'Mail operation denied: {reason}', ['reason' => $error->reason]);
            $this->lastError = $this->lastFailure = $error->reason;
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

        if ($this->deliverTest($recipient, null)) {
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
        $name = trim((string)($transfer['sender_name'] ?? ''));
        $sender = $address === null ? $name : ($name !== '' ? $name . ' (' . $address . ')' : $address);
        $message = trim((string)($transfer['message'] ?? ''));
        $subject = trim((string)preg_replace('/[\r\n]+/', ' ', (string)($transfer['subject'] ?? '')));
        $parts = [['heading', $texts->get('mail_transfer_heading')], ['text', $texts->get('mail_transfer_intro', ['sender' => $sender])]];
        if ($message !== '') $parts[] = ['quote', $texts->get('mail_message'), $message];
        // The names show what the link is about before it is opened.
        $files = (array)($transfer['files'] ?? []);
        if ($files !== []) {
            $lines = [];
            foreach (array_slice($files, 0, self::LISTED_FILES, true) as $file => $size) $lines[] = $file . ' (' . $texts->bytes((int)$size) . ')';
            if (count($files) > self::LISTED_FILES) $lines[] = $texts->get('mail_more_files', ['count' => count($files) - self::LISTED_FILES]);
            $parts[] = ['list', $texts->get('shared_links_transfer_files', ['count' => count($files)]) . ', ' . $texts->bytes((int)array_sum($files)), $lines];
        }
        $parts[] = ['link', $texts->get('mail_download'), $link];
        if (!empty($transfer['expires_at'])) {
            $parts[] = ['note', $texts->get('mail_expires', ['date' => $texts->date((int)$transfer['expires_at'], $transfer['timezone'] ?? null)])];
        }

        if ($address !== null) $this->email->setReplyTo($address);
        $exception = null;
        try {
            if ($this->deliver($transfer['recipient_email'], $subject !== '' ? mb_substr($subject, 0, 200) : $texts->get('mail_transfer_subject'), $parts, $texts)) return true;
        } catch (\Throwable $exception) {
            log_message('error', 'Transfer email failed: {message}', ['message' => $exception->getMessage()]);
        }
        $this->lastFailure = $this->failureClass($this->email, $exception, 'email_delivery_failed');
        // The next recipient must not inherit the headers and the log of this one.
        $this->email->clear();
        return false;
    }

    /** Whether the last transfer email failed because of the mail settings or the server instead of the recipient. */
    public function lastFailureConcernsServer(): bool
    {
        // An SMTP server that is reached and lets us sign in can still refuse a single message, for example as spam.
        return $this->lastFailure !== 'email_failed_recipient'
            && !($this->lastFailure === 'email_delivery_failed' && $this->email->protocol === 'smtp');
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
        $parts = [['heading', $texts->get($key . '_subject')], ['text', $texts->get($key . '_text', ['subject' => $subject])]];
        if ($key === 'mail_reminder' && !empty($share['expires_at'])) {
            $parts[] = ['note', $texts->get('mail_expires', ['date' => $texts->date((int)$share['expires_at'], $share['timezone'] ?? null)])];
        }
        return $this->deliver((string)$share['sender_email'], $texts->get($key . '_subject'), $parts, $texts);
    }

    /** @param list<array{0: string, 1: string, 2?: string|list<string>}> $parts Kind of the part and its texts */
    private function deliver(string $recipient, string $subject, array $parts, BundleTranslations $texts): bool
    {
        $html = $plain = [];
        foreach ($parts as $part) {
            [$kind, $text] = $part;
            $more = $part[2] ?? '';
            $html[] = match ($kind) {
                'heading' => '<h1 style="margin:0 0 16px;font-size:20px;line-height:1.3">' . esc($text) . '</h1>',
                'quote' => '<p style="margin:0 0 16px"><strong>' . esc($text) . '</strong><br>' . nl2br(esc((string)$more)) . '</p>',
                'list' => '<p style="margin:0 0 4px"><strong>' . esc($text) . '</strong></p><ul style="margin:0 0 20px;padding-left:20px"><li>'
                    . implode('</li><li>', array_map(static fn($line): string => esc((string)$line), (array)$more)) . '</li></ul>',
                'link' => '<p style="margin:0 0 12px"><a href="' . esc((string)$more, 'attr') . '" style="display:inline-block;padding:10px 20px;background:#0b5ed7;color:#ffffff;text-decoration:none;border-radius:6px">'
                    . esc($text) . '</a></p><p style="margin:0 0 16px;font-size:13px;word-break:break-all">' . esc((string)$more) . '</p>',
                'note' => '<p style="margin:0 0 16px;font-size:13px;color:#4b5563">' . esc($text) . '</p>',
                default => '<p style="margin:0 0 16px">' . esc($text) . '</p>',
            };
            $plain[] = match ($kind) {
                'list' => $text . "\n- " . implode("\n- ", (array)$more),
                'quote', 'link' => $text . ":\n" . $more,
                default => $text,
            };
        }
        $this->email->setTo($recipient);
        $this->email->setSubject($subject);
        $this->email->setMessage('<!DOCTYPE html><html lang="' . esc($texts->locale) . '"><head><meta charset="utf-8"></head>'
            . '<body style="margin:0;padding:24px;background:#f3f6fb"><div style="max-width:560px;margin:0 auto;padding:24px;background:#ffffff;color:#1f2937;'
            . 'border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5">'
            . '<p style="margin:0 0 20px;font-weight:bold;color:#0b5ed7">eXtplorer</p>' . implode("\n", $html) . '</div></body></html>');
        $this->email->setAltMessage(implode("\n\n", $plain));
        return $this->email->send();
    }

    private function deliverTest(string $recipient, ?string $locale): bool
    {
        $texts = new BundleTranslations($locale);
        return $this->deliver($recipient, $texts->get('mail_test_subject'), [['heading', $texts->get('mail_test_subject')], ['text', $texts->get('mail_test_text')]], $texts);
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
            preg_match('/^from: [45]\d\d/m', $log) === 1 => 'email_failed_address',
            preg_match('/^to: [45]\d\d/m', $log) === 1 => 'email_failed_recipient',
            default => $fallback,
        };
    }

    public function getDebugger(): string
    {
        return lang('Mail.email_delivery_failed');
    }

    public function sendTestEmailWithConfig(string $recipient, array $settings, ?string $locale = null): array
    {
        if (filter_var($recipient, FILTER_VALIDATE_EMAIL) === false || !$this->prepare($settings)) {
            return ['ok' => false, 'error' => $this->lastError ?? $this->configurationError($settings) ?? 'invalid_email_settings'];
        }
        $exception = null;
        try {
            $ok = $this->deliverTest($recipient, $locale);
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
