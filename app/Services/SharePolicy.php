<?php

namespace App\Services;

/** Administrator rules for public links, used when a link is created and when visitors open it. */
final class SharePolicy
{
    /**
     * @param array<string, mixed> $settings
     * @param int $serverUploadBytes Largest upload that PHP accepts; 0 means unlimited
     */
    public function __construct(private readonly array $settings, private readonly int $serverUploadBytes = 0)
    {
    }

    public static function current(): self
    {
        return new self((new SettingsService())->getSettings(), self::serverUploadBytes());
    }

    public static function uploadLock(string $base): string
    {
        return config('Storage')->runtime . '/share-upload-' . hash('sha256', realpath($base) ?: $base) . '.lock';
    }

    /** @return array<string, mixed> */
    public function uploadLimitsForPath(string $mode, string $base): array
    {
        return $this->uploadLimits($mode, $this->collectUsageStats($base));
    }

    /**
     * Collect recursive usage stats for a share directory.
     *
     * @return array{bytes: int, files: int}
     */
    private function collectUsageStats(string $basePath): array
    {
        if (!file_exists($basePath)) {
            return ['bytes' => 0, 'files' => 0];
        }

        if (is_file($basePath)) {
            return [
                'bytes' => (int)@filesize($basePath),
                'files' => 1,
            ];
        }

        $bytes = 0;
        $files = 0;
        $entries = 0;
        $resourcePolicy = new ResourcePolicy();
        $budget = $resourcePolicy->startOperation();

        try {
            $iterator = new \RecursiveIteratorIterator(
                new \RecursiveDirectoryIterator($basePath, \FilesystemIterator::SKIP_DOTS)
            );

            foreach ($iterator as $item) {
                $budget->tick();
                if (++$entries > $resourcePolicy->maxDirectoryEntries()) {
                    throw new \RuntimeException('Share usage exceeds the configured resource limit.');
                }
                if ($item->isLink()) {
                    throw new \RuntimeException('Share usage cannot be calculated for symbolic links.');
                }
                if (!$item->isFile()) {
                    continue;
                }
                $files++;
                $bytes += (int)$item->getSize();
            }
        } catch (\Throwable $e) {
            throw new \RuntimeException('Unable to verify share upload quota.', 0, $e);
        }

        return ['bytes' => $bytes, 'files' => $files];
    }

    private static function serverUploadBytes(): int
    {
        return self::smallest(
            ini_parse_quantity((string)ini_get('upload_max_filesize')),
            ini_parse_quantity((string)ini_get('post_max_size')),
        );
    }

    /** The smallest limit that applies. Zero and less mean no limit. */
    private static function smallest(int ...$limits): int
    {
        $limits = array_filter($limits, static fn(int $limit): bool => $limit > 0);
        return $limits === [] ? 0 : min($limits);
    }

    /** @return array<string, mixed> The rules shown in the sharing dialog */
    public function describe(): array
    {
        return [
            'require_password' => $this->requiresPassword(),
            'require_expiry' => !empty($this->settings['share_require_expiry']),
            'default_expiry_days' => $this->defaultExpiryDays(),
            'max_expiry_days' => $this->maxExpiryDays(),
            'allow_upload_mode' => $this->allowsUploads(),
            'available_modes' => $this->modes(),
            'upload_policy' => $this->uploadRules(),
        ];
    }

    public function requiresPassword(): bool
    {
        return !empty($this->settings['share_require_password']);
    }

    public function allowsUploads(): bool
    {
        return !empty($this->settings['allow_public_uploads']);
    }

    /** @return list<string> */
    public function modes(): array
    {
        return $this->allowsUploads() ? ['read', 'upload'] : ['read'];
    }

    /** Null means the password may be used. */
    public static function passwordError(mixed $password): ?string
    {
        // Public links are guessed online from many addresses; the
        // per-address throttle alone does not protect trivial values.
        $valid = is_string($password) && trim($password) !== '' && mb_strlen($password) >= ShareService::MIN_PASSWORD_LENGTH;
        return $valid ? null : lang('Files.share_password_too_short', [ShareService::MIN_PASSWORD_LENGTH]);
    }

    /** @param mixed $input Timestamp or date; empty selects the default when an expiry is required */
    public function expiresAt(mixed $input): ?int
    {
        $now = time();
        if ($input === null || $input === '') {
            return empty($this->settings['share_require_expiry']) ? null : $now + $this->defaultExpiryDays() * 86400;
        }
        $expiresAt = is_numeric($input) ? (int)$input : strtotime((string)$input);
        if ($expiresAt === false) throw new PublicException('Share expiry is not a valid date.', 'share_expiry_invalid');
        if ($expiresAt <= $now) throw new PublicException('Share expiry must be in the future.', 'share_expiry_invalid');
        $days = $this->maxExpiryDays();
        if ($expiresAt > $now + $days * 86400) {
            throw new PublicException("Share expiry exceeds the maximum allowed of {$days} days.", 'share_expiry_invalid');
        }
        return $expiresAt;
    }

    /**
     * @param array{bytes: int, files: int} $usage
     * @return array<string, mixed> The upload rules with what is left of them
     */
    public function uploadLimits(string $mode, array $usage): array
    {
        $rules = $this->uploadRules();
        $quota = max(0, $rules['quota_mb']) * 1024 * 1024;
        return ['mode' => $mode, 'accepts_uploads' => $this->allowsUploads()] + $rules + [
            'quota_bytes' => $quota,
            'quota_used_bytes' => $usage['bytes'],
            'quota_remaining_bytes' => $quota > 0 ? max(0, $quota - $usage['bytes']) : null,
            'files_used' => $usage['files'],
            'files_remaining' => $rules['max_files'] > 0 ? max(0, $rules['max_files'] - $usage['files']) : null,
        ];
    }

    /** @return array{max_file_mb: int, max_file_bytes: int, allowed_extensions: list<string>, allowed_extensions_label: string, quota_mb: int, max_files: int} */
    private function uploadRules(): array
    {
        $extensions = $this->allowedExtensions();
        $maxFileMb = (int)($this->settings['upload_max_file_mb'] ?? 0);
        return [
            'max_file_mb' => $maxFileMb,
            'max_file_bytes' => self::smallest($maxFileMb * 1024 * 1024, $this->serverUploadBytes),
            'allowed_extensions' => $extensions,
            'allowed_extensions_label' => implode(', ', array_map(static fn(string $extension): string => '.' . $extension, $extensions)),
            'quota_mb' => (int)($this->settings['share_upload_quota_mb'] ?? 0),
            'max_files' => (int)($this->settings['share_upload_max_files'] ?? 0),
        ];
    }

    /**
     * Unusual entries are kept: dropping them could empty the list, and an empty list allows every type.
     *
     * @return list<string>
     */
    private function allowedExtensions(): array
    {
        $raw = $this->settings['share_upload_allowed_extensions'] ?? [];
        $entries = is_array($raw) ? $raw : (preg_split('/[\s,;]+/', (string)$raw) ?: []);
        $extensions = array_map(static fn(mixed $entry): string => ltrim(strtolower(trim((string)$entry)), '.'), $entries);
        $extensions = array_values(array_unique(array_filter($extensions, static fn(string $extension): bool => $extension !== '')));
        sort($extensions);
        return $extensions;
    }

    private function maxExpiryDays(): int
    {
        return max(1, min(365, (int)($this->settings['share_max_expiry_days'] ?? 30)));
    }

    private function defaultExpiryDays(): int
    {
        return max(1, min($this->maxExpiryDays(), (int)($this->settings['share_default_expiry_days'] ?? 7)));
    }
}
