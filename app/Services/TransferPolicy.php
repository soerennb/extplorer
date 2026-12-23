<?php

namespace App\Services;

use RuntimeException;

/** Normalizes the existing transfer request and its configured limits. */
final class TransferPolicy
{
    public const MAX_RECIPIENTS = 25;
    private const MAX_FILES = 10000;

    private array $settings;

    public function __construct(?SettingsService $settings = null)
    {
        $this->settings = ($settings ?? new SettingsService())->getSettings();
    }

    public function sessionId(string $id): string
    {
        $id = preg_replace('/[^a-zA-Z0-9]/', '', $id) ?? '';
        return strlen($id) >= 16 && strlen($id) <= 64 ? $id : '';
    }

    public function filename(string $filename): string
    {
        return (new FileNamePolicy())->assertSafe(basename(str_replace('\\', '/', $filename)));
    }

    /** Path of a file inside the transfer. Folders keep their structure. */
    public function path(string $path): string
    {
        $names = explode('/', trim(str_replace('\\', '/', $path), '/'));
        if (count($names) > 32) throw new RuntimeException('Invalid filename.');
        $policy = new FileNamePolicy();
        foreach ($names as $name) $policy->assertSafe($name);
        // Names of files that are still being received
        if (str_starts_with($names[0], '.extplorer-')) throw new RuntimeException('Invalid filename.');
        return implode('/', $names);
    }

    public function recipients(mixed $values): array
    {
        if (!is_array($values)) return [];
        $result = [];
        foreach ($values as $value) {
            if (!is_scalar($value)) continue;
            $email = self::address((string)$value);
            if (filter_var($email, FILTER_VALIDATE_EMAIL)) $result[$email] = true;
            if (count($result) === self::MAX_RECIPIENTS) break;
        }
        return array_keys($result);
    }

    /** Mail servers know a domain such as müller.de only in its ASCII form. */
    private static function address(string $value): string
    {
        $email = mb_strtolower(trim($value));
        $at = strrpos($email, '@');
        $domain = $at === false ? '' : substr($email, $at + 1);
        if (preg_match('/[^\x00-\x7F]/', $domain) !== 1) return $email;
        $ascii = idn_to_ascii($domain, IDNA_NONTRANSITIONAL_TO_ASCII, INTL_IDNA_VARIANT_UTS46);
        return $ascii === false ? $email : substr($email, 0, $at + 1) . $ascii;
    }

    public function expiryDays(int $days): int
    {
        $maximum = max(1, min(365, (int)($this->settings['transfer_max_expiry_days'] ?? 30)));
        return max(1, min($maximum, $days > 0 ? $days : (int)($this->settings['default_transfer_expiry'] ?? 7)));
    }

    public function maxFileBytes(): int
    {
        return max(0, min(10240, (int)($this->settings['upload_max_file_mb'] ?? 0))) * 1024 * 1024;
    }

    public function quotaBytes(): int
    {
        return max(0, min(102400, (int)($this->settings['quota_per_user_mb'] ?? 0))) * 1024 * 1024;
    }

    public function notifiesByDefault(): bool
    {
        return (bool)($this->settings['transfer_default_notify_download'] ?? false);
    }

    public function request(array $input, ?string $sender): array
    {
        $id = $this->sessionId(is_scalar($input['sessionId'] ?? null) ? (string)$input['sessionId'] : '');
        $given = is_array($input['recipients'] ?? null) ? $input['recipients'] : [];
        // Nobody may be left out without the sender noticing.
        foreach ($given as $value) {
            if ($this->recipients([$value]) === []) throw new RuntimeException('Invalid recipient address: ' . (is_scalar($value) ? mb_substr(trim((string)$value), 0, 200) : '?'));
        }
        if (count(array_unique(array_map(static fn($value) => self::address((string)$value), $given))) > self::MAX_RECIPIENTS) {
            throw new RuntimeException('A transfer can have at most ' . self::MAX_RECIPIENTS . ' recipients.');
        }
        $recipients = $this->recipients($given);
        if ($id === '' || $recipients === []) throw new RuntimeException('Missing parameters');
        $files = null;
        if (isset($input['files'])) {
            if (!is_array($input['files']) || $input['files'] === [] || count($input['files']) > self::MAX_FILES) throw new RuntimeException('Missing parameters');
            $files = array_values(array_unique(array_map(fn($name): string => $this->path(is_string($name) ? $name : ''), $input['files'])));
        }
        if (!is_string($input['subject'] ?? '') || !is_string($input['message'] ?? '')) throw new RuntimeException('Invalid transfer message.');
        $subject = trim((string)preg_replace('/[\r\n\x00-\x1F\x7F]+/', ' ', $input['subject'] ?? ''));
        $message = trim($input['message'] ?? '');
        if (mb_strlen($subject) > 200) throw new RuntimeException('Email subject is too long.');
        if (mb_strlen($message) > 20000) throw new RuntimeException('Email message is too long.');
        $sender = filter_var($sender, FILTER_VALIDATE_EMAIL) ? $sender : null;
        return [
            'session_id' => $id, 'files' => $files, 'recipients' => $recipients, 'subject' => $subject, 'message' => $message,
            'expires_at' => time() + 86400 * $this->expiryDays((int)($input['expiresIn'] ?? 0)),
            // Without an address there is nobody to notify.
            'notify_download' => $sender !== null && (bool)($input['notifyDownload'] ?? $this->notifiesByDefault()),
            'sender_email' => $sender,
            'sender_name' => mb_substr(trim((string)preg_replace('/[\p{C}\s]+/u', ' ', is_string($input['senderName'] ?? null) ? $input['senderName'] : '')), 0, 100),
            // Messages use the language in which the sender works.
            'locale' => is_string($input['locale'] ?? null) && in_array($input['locale'], config('I18n')->supportedLocales(), true) ? $input['locale'] : null,
            'timezone' => is_string($input['timezone'] ?? null) && in_array($input['timezone'], \DateTimeZone::listIdentifiers(\DateTimeZone::ALL_WITH_BC), true) ? $input['timezone'] : null,
        ];
    }
}
