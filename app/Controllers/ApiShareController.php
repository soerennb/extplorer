<?php

namespace App\Controllers;

use App\Services\LogService;
use App\Services\SharePolicy;
use Exception;

final class ApiShareController extends ApiBaseController
{
    public function sharePolicy()
    {
        if (!can('share')) return $this->failForbidden();

        try {
            return $this->respond(SharePolicy::current()->describe());
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function shareCreate()
    {
        if (!can('share')) return $this->failForbidden();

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
            return $this->failWith($e);
        }

        if (!file_exists($absolutePath)) return $this->failNotFound('The file or folder to share does not exist.');

        try {
            $policy = SharePolicy::current();
            if (!in_array($mode, $policy->modes(), true)) {
                return $this->fail('Share mode is not allowed by policy.');
            }

            if ($mode === 'upload' && !is_dir($absolutePath)) {
                return $this->fail('Upload-mode shares must target a folder.');
            }

            if ($password !== null && $password !== '' && ($passwordError = SharePolicy::passwordError($password)) !== null) {
                return $this->fail($passwordError, 422, 'share_password_policy');
            }
            if ($policy->requiresPassword() && empty($password)) {
                return $this->fail('A password is required by policy for shared links.', 422, 'share_password_required');
            }

            $expiresAt = $policy->expiresAt($expires);
            $service = new \App\Services\ShareService();
            $maxDownloads = $this->downloadLimit($json->max_downloads ?? null, $mode);
            $share = $service->createShare($normalizedPath, session('username'), $password, $expiresAt, $mode, $maxDownloads === null ? [] : ['max_downloads' => $maxDownloads]);
            LogService::log('Create Share', $path);
            return $this->respond(['status' => 'success', 'share' => $service->ownerView($share)]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function shareUpdate()
    {
        if (!can('share')) return $this->failForbidden();

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['hash', 'password', 'expires', 'mode'])) !== null) return $invalid;
        $hash = isset($json->hash) && is_scalar($json->hash) ? (string)$json->hash : null;
        if (!$hash) return $this->fail('Hash required');

        try {
            $service = new \App\Services\ShareService();
            if (!$service->isValidHash($hash)) {
                return $this->failNotFound();
            }
            // Also an expired link, so that it can get a new expiry date.
            $share = $service->getShareRaw($hash);
            if (!$share) {
                return $this->fail('This share has expired or is no longer available.', 404);
            }
            if (!(new \App\Services\AdminDelegationPolicy())->mayActFor(
                (string)\App\Services\SessionAccount::localUsername(),
                (string)($share['created_by'] ?? '')
            )) {
                return $this->failForbidden();
            }

            $policy = SharePolicy::current();
            $mode = strtolower(trim((string)($json->mode ?? ($share['mode'] ?? 'read'))));
            if (!in_array($mode, $policy->modes(), true)) {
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
                : $policy->expiresAt($expiresInput);

            $data = [
                'mode' => $mode,
                'expires_at' => $normalizedExpiresAt,
            ];

            if ($mode === 'upload' || property_exists($json, 'max_downloads')) $data['max_downloads'] = $this->downloadLimit($json->max_downloads ?? null, $mode);

            $removePassword = !empty($json->remove_password);
            $newPassword = $json->password ?? null;
            if ($removePassword) {
                if ($policy->requiresPassword()) {
                    return $this->fail('A password is required by policy for shared links.', 422, 'share_password_required');
                }
                $data['password_hash'] = null;
            } elseif ($newPassword !== null && $newPassword !== '') {
                if (($passwordError = SharePolicy::passwordError($newPassword)) !== null) {
                    return $this->fail($passwordError, 422, 'share_password_policy');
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
            return $this->failWith($e);
        }
    }

    /** Null means no limit. Links that only receive files have none. */
    private function downloadLimit(mixed $value, string $mode): ?int
    {
        if ($mode === 'upload' || $value === null || $value === '' || $value === 0) return null;
        if (!is_int($value) || $value < 1 || $value > 9999) throw new \App\Services\PublicException('The number of downloads must be between 1 and 9999.', 'share_download_limit', null, 422);
        return $value;
    }

    /** Links can be stopped without the permission to create them. */
    public function shareDelete()
    {
        if (!can('read') && !can('admin_users')) return $this->failForbidden();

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
                (new \App\Services\TransferService($service))->delete($share, ($share['created_by'] ?? '') === session('username'));
                LogService::log('Delete Share', \App\Services\ShareService::auditName($share));
                return $this->respond(['status' => 'success']);
            }
            return $this->failForbidden();
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** Undo: bring back a link that was just stopped, with the same address, password and count. */
    public function shareRestore()
    {
        if (!can('share')) return $this->failForbidden();

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['hash'])) !== null) return $invalid;
        $hash = isset($json->hash) && is_scalar($json->hash) ? (string)$json->hash : '';

        try {
            $service = new \App\Services\ShareService();
            $share = $service->getStoppedShare($hash);
            // Only the own links; the rules may have changed in the meantime.
            if ($share === null || ($share['created_by'] ?? '') !== session('username')) {
                return $this->fail('This link can no longer be brought back.', 404, 'share_not_restorable');
            }
            $policy = SharePolicy::current();
            $mode = (string)($share['mode'] ?? 'read');
            if (!in_array($mode, $policy->modes(), true)) return $this->fail('Share mode is not allowed by policy.');
            if ($mode === 'upload' && !can('upload')) return $this->failForbidden('Upload permission is required for upload shares.');
            if ($policy->requiresPassword() && empty($share['password_hash'])) {
                return $this->fail('A password is required by policy for shared links.', 422, 'share_password_required');
            }
            $share = $service->restoreShare($hash);
            if ($share === null) return $this->fail('This link can no longer be brought back.', 404, 'share_not_restorable');
            LogService::log('Restore Share', (string)$share['path']);
            return $this->respond(['status' => 'success', 'share' => $service->ownerView($share)]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** Links of all accounts that the current account may manage. */
    public function shareListAll()
    {
        if (!can('admin_users')) return $this->failForbidden();

        try {
            $service = new \App\Services\ShareService();
            $shares = $service->getAllShares();
            $owners = array_values(array_unique(array_map(static fn(array $share): string => (string)($share['created_by'] ?? ''), $shares)));
            $allowed = (new \App\Services\AdminDelegationPolicy())->mayActForEach((string)\App\Services\SessionAccount::localUsername(), $owners);
            $items = [];
            foreach ($shares as $share) {
                $owner = (string)($share['created_by'] ?? '');
                if (!empty($allowed[$owner])) $items[] = ['owner' => $owner] + $service->adminView($share);
            }
            usort($items, static fn(array $a, array $b): int => $b['created_at'] <=> $a['created_at']);
            return $this->respond(['items' => $items]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function shareList()
    {
        if (!can('read')) return $this->failForbidden();

        try {
            $service = new \App\Services\ShareService();
            $shares = $service->listUserShareViews(session('username'));
            return $this->respond(['items' => $shares, 'accepts_uploads' => \App\Services\SharePolicy::current()->allowsUploads()]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }
}
