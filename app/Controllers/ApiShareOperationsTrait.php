<?php

namespace App\Controllers;

use App\Services\LogService;
use App\Services\ShareService;
use Exception;

trait ApiShareOperationsTrait
{
    public function sharePolicy()
    {
        if (!can('read')) return $this->failForbidden();

        try {
            $settingsService = new \App\Services\SettingsService();
            $settings = $settingsService->getSettings();
            return $this->respond($this->buildSharePolicy($settings));
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }
    }

    public function shareCreate()
    {
        if (!can('read')) return $this->failForbidden();

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path', 'password', 'expires', 'mode'])) !== null) return $invalid;
        $path = $json->path ?? null;
        $password = $json->password ?? null;
        $expires = $json->expires ?? null; // Timestamp or ISO string? Let's assume timestamp from frontend
        $mode = strtolower(trim((string)($json->mode ?? 'read')));

        if (!$path) return $this->fail('Path required');

        try {
            $normalizedPath = \App\Services\VFS\PathPolicy::normalizeRelative((string)$path);
        } catch (\Throwable) {
            return $this->fail('Invalid share path.', 422);
        }
        $mount = explode('/', $normalizedPath, 2)[0];
        if (!in_array($mount, ['Home', 'Shared'], true)) {
            return $this->fail('Only Home and Shared paths can be published.', 422);
        }

        if ($mode === 'upload' && !can('upload')) {
            return $this->failForbidden('Upload permission is required for upload shares.');
        }

        // Verify existence within user jail
        try {
            $absolutePath = \App\Services\VFS\FileCapabilities::localPath($this->fs, $path) ?? throw new Exception('Publishing is unavailable for this storage.'); // Throws if invalid/traversal
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }

        try {
            $settingsService = new \App\Services\SettingsService();
            $settings = $settingsService->getSettings();
            $policy = $this->buildSharePolicy($settings);

            $allowedModes = $policy['available_modes'] ?? ['read'];
            if (!in_array($mode, $allowedModes, true)) {
                return $this->fail('Share mode is not allowed by policy.');
            }

            if ($mode === 'upload' && !empty($absolutePath) && !is_dir($absolutePath)) {
                return $this->fail('Upload-mode shares must target a folder.');
            }

            if ($password !== null && $password !== '') {
                // Public links are guessed online from many addresses; the
                // per-address throttle alone does not protect trivial values.
                if (!is_string($password) || trim($password) === '' || mb_strlen($password) < ShareService::MIN_PASSWORD_LENGTH) {
                    return $this->fail(lang('Files.share_password_too_short', [ShareService::MIN_PASSWORD_LENGTH]), 422);
                }
            }
            if (!empty($settings['share_require_password']) && empty($password)) {
                return $this->fail('A password is required by policy for shared links.');
            }

            $expiresAt = $this->normalizeShareExpiry($expires, $settings);
            $service = new \App\Services\ShareService();
            $share = $service->createShare($normalizedPath, session('username'), $password, $expiresAt, $mode);
            LogService::log('Create Share', $path);
            return $this->respond(['status' => 'success', 'share' => $service->ownerView($share)]);
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }
    }

    public function shareUpdate()
    {
        if (!can('read')) return $this->failForbidden();

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['hash', 'password', 'expires', 'mode'])) !== null) return $invalid;
        $hash = isset($json->hash) && is_scalar($json->hash) ? (string)$json->hash : null;
        if (!$hash) return $this->fail('Hash required');

        try {
            $service = new \App\Services\ShareService();
            if (!$service->isValidHash($hash)) {
                return $this->failNotFound();
            }
            $share = $service->getShare($hash);
            if (!$share) {
                return $this->fail('This share has expired or is no longer available.', 404);
            }
            if (!(new \App\Services\AdminDelegationPolicy())->mayActFor(
                (string)\App\Services\SessionAccount::localUsername(),
                (string)($share['created_by'] ?? '')
            )) {
                return $this->failForbidden();
            }

            $settings = (new \App\Services\SettingsService())->getSettings();
            $policy = $this->buildSharePolicy($settings);
            $allowedModes = $policy['available_modes'] ?? ['read'];
            $mode = strtolower(trim((string)($json->mode ?? ($share['mode'] ?? 'read'))));
            if (!in_array($mode, $allowedModes, true)) {
                return $this->fail('Share mode is not allowed by policy.');
            }
            if ($mode === 'upload' && ($share['type'] ?? '') !== 'dir') {
                return $this->fail('Upload mode is only available for folders.');
            }
            if ($mode === 'upload' && !can('upload')) {
                return $this->failForbidden('Upload permission is required for upload shares.');
            }

            $expiresInput = property_exists($json, 'expires') ? $json->expires : ($share['expires_at'] ?? null);
            $existingExpiresAt = isset($share['expires_at']) ? (int)$share['expires_at'] : null;
            $unchangedExpiry = ($existingExpiresAt !== null && $expiresInput !== null && (int)$expiresInput === $existingExpiresAt);
            $normalizedExpiresAt = $unchangedExpiry
                ? $existingExpiresAt
                : $this->normalizeShareExpiry($expiresInput, $settings);

            $data = [
                'mode' => $mode,
                'expires_at' => $normalizedExpiresAt,
            ];

            $removePassword = !empty($json->remove_password);
            $newPassword = $json->password ?? null;
            if ($removePassword) {
                if (!empty($settings['share_require_password'])) {
                    return $this->fail('A password is required by policy for shared links.', 422);
                }
                $data['password_hash'] = null;
            } elseif ($newPassword !== null && $newPassword !== '') {
                if (!is_string($newPassword) || trim($newPassword) === '' || mb_strlen($newPassword) < ShareService::MIN_PASSWORD_LENGTH) {
                    return $this->fail(lang('Files.share_password_too_short', [ShareService::MIN_PASSWORD_LENGTH]), 422);
                }
                $data['password_hash'] = password_hash($newPassword, PASSWORD_DEFAULT);
            }

            $service->updateShare($hash, $data);
            LogService::log('Update Share', (string)($share['path'] ?? $hash));
            return $this->respond([
                'status' => 'success',
                'share' => $service->ownerView((array)$service->getShareRaw($hash)),
            ]);
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }
    }

    public function shareDelete()
    {
        if (!can('read')) return $this->failForbidden();

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['hash'])) !== null) return $invalid;
        $hash = isset($json->hash) && is_scalar($json->hash) ? (string)$json->hash : null;
        if (!$hash) return $this->fail('Hash required');

        try {
            $service = new \App\Services\ShareService();
            if (!$service->isValidHash($hash)) {
                return $this->failNotFound();
            }
            $share = $service->getShareRaw($hash);

            // Owners delete their shares; administrators only within their delegated authority.
            if ($share && (new \App\Services\AdminDelegationPolicy())->mayActFor(
                (string)\App\Services\SessionAccount::localUsername(),
                (string)($share['created_by'] ?? '')
            )) {
                // If it is a transfer, delete the physical directory as well.
                if (isset($share['source']) && $share['source'] === 'transfer') {
                    $dir = $service->resolveTransferDirectory((string)($share['path'] ?? ''), true);
                    $this->rrmdir($dir);
                }
                $service->deleteShare($hash);
                LogService::log('Delete Share', $hash);
                return $this->respond(['status' => 'success']);
            }
            return $this->failForbidden();
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }
    }

    public function shareList()
    {
        if (!can('read')) return $this->failForbidden();

        try {
            $service = new \App\Services\ShareService();
            $shares = $service->listUserShareViews(session('username'));
            return $this->respond(['items' => $shares]);
        } catch (\Throwable $e) {
            return $this->fail($e->getMessage());
        }
    }

    /**
     * Normalizes and enforces share expiry policies.
     *
     * @param mixed $expires A timestamp or strtotime-compatible string.
     * @param array $settings Settings array from SettingsService.
     */
    private function normalizeShareExpiry($expires, array $settings): ?int
    {
        $now = time();
        $maxDays = (int)($settings['share_max_expiry_days'] ?? 30);
        if ($maxDays < 1) {
            $maxDays = 1;
        }
        if ($maxDays > 365) {
            $maxDays = 365;
        }

        $defaultDays = (int)($settings['share_default_expiry_days'] ?? 7);
        if ($defaultDays < 1) {
            $defaultDays = 1;
        }
        if ($defaultDays > $maxDays) {
            $defaultDays = $maxDays;
        }

        $requireExpiry = !empty($settings['share_require_expiry']);

        $expiresAt = null;
        if ($expires !== null && $expires !== '') {
            if (is_numeric($expires)) {
                $expiresAt = (int)$expires;
            } else {
                $ts = strtotime((string)$expires);
                if ($ts === false) {
                    throw new Exception('Share expiry is not a valid date.');
                }
                $expiresAt = $ts;
            }
        }

        if ($expiresAt === null && $requireExpiry) {
            $expiresAt = $now + ($defaultDays * 86400);
        }

        if ($expiresAt !== null && $expiresAt <= $now) {
            throw new Exception('Share expiry must be in the future.');
        }

        if ($expiresAt !== null) {
            $maxTimestamp = $now + ($maxDays * 86400);
            if ($expiresAt > $maxTimestamp) {
                throw new Exception("Share expiry exceeds the maximum allowed of {$maxDays} days.");
            }
        }

        return $expiresAt;
    }

    private function buildSharePolicy(array $settings): array
    {
        $maxDays = (int)($settings['share_max_expiry_days'] ?? 30);
        if ($maxDays < 1) {
            $maxDays = 1;
        }
        if ($maxDays > 365) {
            $maxDays = 365;
        }

        $defaultDays = (int)($settings['share_default_expiry_days'] ?? 7);
        if ($defaultDays < 1) {
            $defaultDays = 1;
        }
        if ($defaultDays > $maxDays) {
            $defaultDays = $maxDays;
        }

        $allowUploadMode = !empty($settings['allow_public_uploads']);
        $availableModes = ['read'];
        if ($allowUploadMode) {
            $availableModes[] = 'upload';
        }

        $allowedExtensions = $this->normalizeAllowedExtensions($settings['share_upload_allowed_extensions'] ?? []);
        $allowedExtensionsLabel = '';
        if (!empty($allowedExtensions)) {
            $allowedExtensionsLabel = implode(', ', array_map(static fn (string $ext): string => '.' . $ext, $allowedExtensions));
        }

        return [
            'require_password' => !empty($settings['share_require_password']),
            'require_expiry' => !empty($settings['share_require_expiry']),
            'default_expiry_days' => $defaultDays,
            'max_expiry_days' => $maxDays,
            'allow_upload_mode' => $allowUploadMode,
            'available_modes' => $availableModes,
            'upload_policy' => [
                'max_file_mb' => (int)($settings['upload_max_file_mb'] ?? 0),
                'allowed_extensions' => $allowedExtensions,
                'allowed_extensions_label' => $allowedExtensionsLabel,
                'quota_mb' => (int)($settings['share_upload_quota_mb'] ?? 0),
                'max_files' => (int)($settings['share_upload_max_files'] ?? 0),
            ],
        ];
    }

    /**
     * Normalize allowed extensions from settings input.
     *
     * @param mixed $raw
     * @return array<int, string>
     */
    private function normalizeAllowedExtensions($raw): array
    {
        $extensions = [];

        if (is_string($raw)) {
            $extensions = preg_split('/[\s,;]+/', $raw) ?: [];
        } elseif (is_array($raw)) {
            $extensions = $raw;
        }

        $normalized = [];
        foreach ($extensions as $ext) {
            $ext = strtolower(trim((string)$ext));
            $ext = ltrim($ext, '.');
            if ($ext === '') {
                continue;
            }
            if (!preg_match('/^[a-z0-9]+$/', $ext)) {
                continue;
            }
            $normalized[] = $ext;
        }

        $normalized = array_values(array_unique($normalized));
        sort($normalized);

        return $normalized;
    }

    private function rrmdir(string $dir): void
    {
        if (!is_dir($dir) || is_link($dir)) {
            return;
        }

        foreach (scandir($dir) as $object) {
            if ($object === '.' || $object === '..') {
                continue;
            }

            $path = $dir . DIRECTORY_SEPARATOR . $object;
            if (is_dir($path) && !is_link($path)) {
                $this->rrmdir($path);
                continue;
            }

            @unlink($path);
        }

        @rmdir($dir);
    }


}
