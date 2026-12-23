<?php

namespace App\Services;

use App\Models\UserModel;
use App\Services\VFS\LocalAdapter;
use App\Services\VFS\PathPolicy;
use Exception;

class ShareService
{
    public const MIN_PASSWORD_LENGTH = 8;

    private string $sharesFile;
    /** How long a stopped link can be brought back. */
    private const RESTORE_SECONDS = 900;

    private object $storage;

    public function __construct(?string $sharesFile = null)
    {
        $this->storage = config('Storage');
        $this->sharesFile = $sharesFile ?? ($this->storage->state . '/shares.php');

    }

    private function getShares(): array
    {
        return AtomicFileStore::read($this->sharesFile);
    }

    /**
     * Creates a new share link.
     */
    public function createShare(string $path, string $user, ?string $password = null, ?int $expiresAt = null, string $mode = 'read', array $meta = []): array
    {
        $path = PathPolicy::normalizeRelative($path);

        $targetPath = rtrim($this->storage->fileManagerRoot, '/\\') . DIRECTORY_SEPARATOR . $path;
        try {
            [, $targetPath] = $this->resolveSharePaths([
                'path' => $path,
                'source' => (string)($meta['source'] ?? ''),
                'created_by' => $user,
            ]);
        } catch (\Throwable) {
            // Keep creation compatible with legacy records whose owner no
            // longer exists; public access will fail closed for such records.
        }
        $type = is_dir($targetPath) ? 'dir' : (is_file($targetPath) ? 'file' : 'dir');

        return AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use (
            $path,
            $type,
            $user,
            $password,
            $expiresAt,
            $mode,
            $meta
        ): array {
            // Generate a 128-bit opaque identifier while holding the state lock.
            $hash = bin2hex(random_bytes(16));
            while (isset($shares[$hash])) {
                $hash = bin2hex(random_bytes(16));
            }

            $share = array_merge([
                'hash' => $hash,
                'path' => $path,
                'type' => $type,
                'created_by' => $user,
                'created_at' => time(),
                'expires_at' => $expiresAt,
                'password_hash' => $password ? password_hash($password, PASSWORD_DEFAULT) : null,
                'mode' => $mode,
                'downloads' => 0,
            ], $meta);
            $shares[$hash] = $share;
            return $share;
        });
    }

    /** Counts a download. False when the link has none left. */
    public function claimDownload(string $hash): bool
    {
        return AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($hash): bool {
            if (!isset($shares[$hash]) || self::isUsedUp($shares[$hash])) return false;
            $shares[$hash]['downloads'] = ($shares[$hash]['downloads'] ?? 0) + 1;
            return true;
        });
    }

    public function countUpload(string $hash): void
    {
        AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($hash): void {
            if (isset($shares[$hash])) $shares[$hash]['uploads'] = ($shares[$hash]['uploads'] ?? 0) + 1;
        });
    }

    /** Gives back a download that could not start. */
    public function releaseDownload(string $hash): void
    {
        AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($hash): void {
            if (isset($shares[$hash])) $shares[$hash]['downloads'] = max(0, ($shares[$hash]['downloads'] ?? 0) - 1);
        });
    }

    /** @param array<string, mixed> $share */
    public static function isUsedUp(array $share): bool
    {
        return !empty($share['max_downloads']) && ($share['mode'] ?? 'read') === 'read'
            && (int)($share['downloads'] ?? 0) >= (int)$share['max_downloads'];
    }

    /**
     * Retrieves a share by hash that visitors can still use.
     */
    public function getShare(string $hash): ?array
    {
        $share = $this->getShareRaw($hash);
        if (!$share) {
            return null;
        }

        // Check Expiration
        if (self::isExpired($share) || self::isUsedUp($share)) {
            return null;
        }

        return $share;
    }

    /** @param array<string, mixed> $share */
    public static function isExpired(array $share): bool
    {
        return !empty($share['expires_at']) && time() >= (int)$share['expires_at'];
    }

    /**
     * Retrieves a share by hash without expiration checks.
     */
    public function getShareRaw(string $hash): ?array
    {
        if (!$this->isValidHash($hash)) {
            return null;
        }
        $shares = $this->getShares();
        return $shares[$hash] ?? null;
    }

    public function isValidHash(string $hash): bool
    {
        return preg_match('/\A[a-f0-9]{32}\z/D', $hash) === 1;
    }

    /**
     * Deletes a share.
     */
    public function deleteShare(string $hash): bool
    {
        return AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($hash): bool {
            if (!isset($shares[$hash])) return false;
            unset($shares[$hash]);
            return true;
        });
    }

    /** Removes a link but keeps its record for a while, so that the owner can bring back the same address. */
    public function stopShare(string $hash): bool
    {
        $share = $this->getShareRaw($hash);
        if ($share === null) return false;
        AtomicFileStore::transaction($this->stoppedFile(), static function (array &$stopped) use ($hash, $share): void {
            $stopped = array_filter($stopped, self::isRestorable(...));
            $stopped[$hash] = ['stopped_at' => time(), 'share' => $share];
        });
        return $this->deleteShare($hash);
    }

    /** @return array<string, mixed>|null The record of a link that was stopped a short time ago */
    public function getStoppedShare(string $hash): ?array
    {
        $entry = $this->isValidHash($hash) ? AtomicFileStore::read($this->stoppedFile())[$hash] ?? null : null;
        return self::isRestorable($entry) ? $entry['share'] : null;
    }

    public function restoreShare(string $hash): ?array
    {
        $share = AtomicFileStore::transaction($this->stoppedFile(), static function (array &$stopped) use ($hash): ?array {
            $entry = $stopped[$hash] ?? null;
            unset($stopped[$hash]);
            return self::isRestorable($entry) ? $entry['share'] : null;
        });
        if ($share === null) return null;
        return AtomicFileStore::transaction($this->sharesFile, static fn(array &$shares): array => $shares[$hash] ??= $share);
    }

    /**
     * Removes everything an account has published, including files sent by email. A later account with the
     * same name must not bring the links back.
     */
    public function deleteOwner(string $username): int
    {
        $owned = static fn(array $share): bool => (string)($share['created_by'] ?? '') === $username;
        if (AtomicFileStore::exists($this->stoppedFile())) {
            AtomicFileStore::transaction($this->stoppedFile(), static function (array &$stopped) use ($owned): void {
                $stopped = array_filter($stopped, static fn($entry): bool => self::isRestorable($entry) && !$owned($entry['share']));
            });
        }
        if (array_filter($this->getShares(), $owned) === []) return 0;
        // The links go first: files that cannot be removed must not stay reachable.
        $removed = AtomicFileStore::transaction($this->sharesFile, static function (array &$shares) use ($owned): array {
            $removed = array_filter($shares, $owned);
            $shares = array_diff_key($shares, $removed);
            return $removed;
        });
        foreach ($removed as $share) {
            if (($share['source'] ?? '') !== 'transfer') continue;
            try { PrivateFileTree::remove($this->resolveTransferDirectory((string)$share['path'], true)); }
            catch (\Throwable $exception) { log_message('error', 'Unable to remove the files of a transfer: {message}', ['message' => $exception->getMessage()]); }
        }
        return count($removed);
    }

    private function stoppedFile(): string
    {
        return preg_replace('/\.php\z/', '', $this->sharesFile) . '_stopped.php';
    }

    private static function isRestorable(mixed $entry): bool
    {
        return is_array($entry) && is_array($entry['share'] ?? null) && (int)($entry['stopped_at'] ?? 0) > time() - self::RESTORE_SECONDS;
    }

    public function updateShare(string $hash, array $data): void
    {
        AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($hash, $data): void {
            if (isset($shares[$hash])) {
                $shares[$hash] = array_merge($shares[$hash], $data);
            }
        });
    }

    /**
     * Update links after their target was moved.
     * @param callable(string, string): ?string $newPath Gets the owner and the path of a link; null keeps the path
     */
    public function movePaths(callable $newPath): void
    {
        $changes = [];
        foreach ($this->getShares() as $hash => $share) {
            if (($share['source'] ?? '') === 'transfer') continue;
            $path = $newPath((string)($share['created_by'] ?? ''), (string)($share['path'] ?? ''));
            if ($path !== null && $path !== $share['path']) $changes[$hash] = [$share['path'], $path];
        }
        if ($changes === []) return;
        AtomicFileStore::transaction($this->sharesFile, function (array &$shares) use ($changes): void {
            foreach ($changes as $hash => [$old, $new]) {
                if (($shares[$hash]['path'] ?? null) === $old) $shares[$hash]['path'] = $new;
            }
        });
    }

    /** The owner can still see the link, but its file or folder is gone. */
    private function isTargetMissing(array $share): bool
    {
        try {
            return !file_exists($this->resolveSharePaths($share)[1]);
        } catch (\RuntimeException) {
            return false;
        }
    }

    public function getAllShares(): array
    {
        return $this->getShares();
    }

    /**
     * Processes cleanup of expired shares and sends warnings.
     * Returns an array with stats: ['expired' => int, 'warned' => int]
     */
    public function processCleanup(): array
    {
        return (new ShareMaintenanceService($this))->cleanup();
    }

    /**
     * Resolve a transfer share directory without accepting arbitrary persisted
     * paths. Transfer directories are generated opaque identifiers, not user
     * supplied relative paths.
     */
    public function resolveTransferDirectory(string $relativePath, bool $mustExist = false): string
    {
        if (preg_match('/\A[a-f0-9]{16}\z/D', $relativePath) !== 1) {
            throw new \RuntimeException('Invalid transfer storage.');
        }

        $root = rtrim($this->storage->uploads, '/\\') . DIRECTORY_SEPARATOR . 'shares';
        PrivateFileTree::assertNoSymlinks($root, 'Transfer storage uses a symbolic link.');
        if (is_link($root)) {
            throw new \RuntimeException('Transfer storage uses a symbolic link.');
        }
        if (!is_dir($root) && !mkdir($root, 0700, true) && !is_dir($root)) {
            throw new \RuntimeException('Unable to create transfer storage.');
        }
        PrivateFileTree::assertNoSymlinks($root, 'Transfer storage uses a symbolic link.');
        $rootReal = realpath($root);
        if ($rootReal === false || !is_dir($rootReal)) {
            throw new \RuntimeException('Invalid transfer storage.');
        }

        $candidate = rtrim($rootReal, '/\\') . DIRECTORY_SEPARATOR . $relativePath;
        if (is_link($candidate)) {
            throw new \RuntimeException('Transfer storage uses a symbolic link.');
        }
        if (file_exists($candidate)) {
            $real = realpath($candidate);
            if ($real === false || !is_dir($real) || !PathPolicy::isWithinRoot($rootReal, $real)) {
                throw new \RuntimeException('Invalid transfer storage.');
            }
            return $real;
        }
        if ($mustExist) {
            throw new \RuntimeException('Transfer storage was not found.');
        }

        return $candidate;
    }

    /**
     * Resolve a persisted share to its intended local root and target. The
     * public URL must follow the creator's virtual Home/Shared mount mapping;
     * concatenating the virtual path below fileManagerRoot would otherwise
     * point at a different user's data or an unrelated directory.
     *
     * @return array{0:string,1:string}
     */
    public function resolveSharePaths(array $share): array
    {
        $path = PathPolicy::normalizeRelative((string)($share['path'] ?? ''));
        if ($path === '') {
            throw new \RuntimeException('Share path is invalid.');
        }
        if (($share['source'] ?? '') === 'transfer') {
            $this->assertActiveOwner((string)($share['created_by'] ?? ''), (string)($share['mode'] ?? 'read') === 'upload');
            $root = rtrim($this->storage->uploads, '/\\') . DIRECTORY_SEPARATOR . 'shares';
            return [$root, $this->resolveTransferDirectory($path)];
        }

        $parts = explode('/', $path, 2);
        $mount = $parts[0];
        $relative = $parts[1] ?? '';
        $root = $this->storage->fileManagerRoot;

        if ($mount === 'Home') {
            $owner = (string)($share['created_by'] ?? '');
            $user = $this->assertActiveOwner($owner, (string)($share['mode'] ?? 'read') === 'upload');
            $root = (new LocalAdapter($root))->resolvePath((string)($user['home_dir'] ?? '/'));
        } elseif ($mount === 'Shared') {
            $this->assertActiveOwner((string)($share['created_by'] ?? ''), (string)($share['mode'] ?? 'read') === 'upload');
            $root = $this->storage->shared;
        } else {
            \Config\Services::logger()->warning('Rejected ambiguous legacy or external share path: {path}', ['path' => $path]);
            throw new \RuntimeException('This legacy share must be recreated.');
        }

        $resolver = new LocalAdapter($root);
        return [$root, $resolver->resolvePath($relative)];
    }

    /** @return array<string,mixed> */
    private function assertActiveOwner(string $owner, bool $upload): array
    {
        $model = new UserModel();
        $user = $owner !== '' ? $model->getUser($owner) : null;
        if (!is_array($user) || !\App\Services\ExternalAuth\ExternalState::accountAllowed($user)) {
            throw new \RuntimeException('Share owner is not active.');
        }

        $permissions = $model->getPermissions($owner);
        $allowed = in_array('*', $permissions, true) || in_array('read', $permissions, true);
        if ($upload) {
            $allowed = $allowed && (in_array('*', $permissions, true) || in_array('upload', $permissions, true));
        }
        if (!$allowed) {
            throw new \RuntimeException('Share owner no longer has the required permission.');
        }

        return $user;
    }

    /**
     * Lists shares created by a specific user.
     */
    public function listUserShares(string $user): array
    {
        $shares = $this->getShares();
        return array_values(array_filter($shares, fn($s) => $s['created_by'] === $user));
    }

    /**
     * Files and folders on the server that others share by a working link. Says nothing about who or how.
     *
     * @return array<string, true> Absolute paths
     */
    public function pathsSharedByOthers(string $user): array
    {
        $paths = [];
        foreach ($this->getShares() as $share) {
            $owner = (string)($share['created_by'] ?? '');
            if ($owner === $user || ($share['source'] ?? '') === 'transfer' || self::isExpired($share) || self::isUsedUp($share)) continue;
            try { $paths[$this->resolveSharePaths($share)[1]] = true; }
            catch (\Throwable) { continue; } // Visitors cannot open this one either.
        }
        return $paths;
    }

    /**
     * Projection for authenticated share-management clients.
     * Password hashes and transfer message/recipient metadata never leave the
     * server through this view.
     *
     * @param array<string, mixed> $share
     * @return array<string, mixed>
     */
    public function ownerView(array $share): array
    {
        $fields = [
            'hash', 'path', 'type', 'created_at', 'expires_at', 'mode',
            'downloads', 'uploads', 'max_downloads', 'source', 'is_transfer', 'subject', 'file_count', 'total_size',
        ];
        $view = [];
        foreach ($fields as $field) {
            if (array_key_exists($field, $share)) {
                $view[$field] = $share[$field];
            }
        }
        $view['password_protected'] = !empty($share['password_hash']);

        return $view;
    }

    /**
     * What an administrator needs to judge a link. `reachable` is false when visitors get an error page.
     *
     * @param array<string, mixed> $share
     * @return array<string, mixed>
     */
    public function adminView(array $share): array
    {
        $reachable = !self::isExpired($share) && !self::isUsedUp($share);
        if ($reachable) {
            try { $reachable = file_exists($this->resolveSharePaths($share)[1]); }
            catch (\Throwable) { $reachable = false; }
        }
        // The subject of an email is a matter between its sender and the recipients.
        return array_diff_key($this->ownerView($share), ['subject' => true]) + ['reachable' => $reachable];
    }

    /**
     * Projection for an unauthenticated/public share page.
     *
     * @param array<string, mixed> $share
     * @return array<string, mixed>
     */
    public function publicView(array $share): array
    {
        return [
            'hash' => (string)($share['hash'] ?? ''),
            'type' => (string)($share['type'] ?? 'dir'),
            'subject' => (string)($share['subject'] ?? ''),
            'mode' => (string)($share['mode'] ?? 'read'),
            'expires_at' => $share['expires_at'] ?? null,
            'source' => (string)($share['source'] ?? ''),
            // Previews would hand out the content without counting.
            'preview' => empty($share['max_downloads']),
            'downloads_left' => empty($share['max_downloads']) || ($share['mode'] ?? 'read') !== 'read' ? null
                : max(0, (int)$share['max_downloads'] - (int)($share['downloads'] ?? 0)),
            // A whole storage and a transfer have no name of their own that visitors would recognize.
            'display_name' => ($share['source'] ?? '') === 'transfer' || in_array($share['path'] ?? '', ['Home', 'Shared'], true) ? '' : basename((string)($share['path'] ?? '')),
        ] + (($share['source'] ?? '') === 'transfer' ? [
            'file_count' => (int)($share['file_count'] ?? 0),
            'total_size' => (int)($share['total_size'] ?? 0),
            // The recipients already know both from the email.
            'sender' => trim((string)($share['sender_name'] ?? '')) ?: (string)($share['sender_email'] ?? ''),
            'message' => (string)($share['message'] ?? ''),
        ] : (!empty((new SettingsService())->getSettings()['share_show_creator']) ? ['sender' => (string)($share['created_by'] ?? '')] : []));
    }

    /** What the audit log calls a link: its folder or file, for a transfer its subject. @param array<string, mixed> $share */
    public static function auditName(array $share): string
    {
        $name = trim((string)($share[($share['source'] ?? '') === 'transfer' ? 'subject' : 'path'] ?? ''));
        return $name !== '' ? $name : (string)($share['hash'] ?? '');
    }

    /** @return list<array<string, mixed>> */
    public function listUserShareViews(string $user): array
    {
        return array_map(fn(array $share): array => $this->ownerView($share) + ['missing' => $this->isTargetMissing($share)], $this->listUserShares($user));
    }

    /**
     * Minimal authenticated transfer history projection. Recipient addresses,
     * message text, sender identity and storage paths are intentionally not
     * returned by the history endpoint.
     *
     * @param array<string, mixed> $share
     * @return array<string, mixed>
     */
    public function transferView(array $share): array
    {
        return [
            'hash' => (string)($share['hash'] ?? ''),
            'subject' => (string)($share['subject'] ?? ''),
            'created_at' => (int)($share['created_at'] ?? 0),
            'expires_at' => $share['expires_at'] ?? null,
            'downloads' => (int)($share['downloads'] ?? 0),
            'file_count' => (int)($share['file_count'] ?? 0),
            'total_size' => (int)($share['total_size'] ?? 0),
            'recipient_count' => is_array($share['recipients'] ?? null)
                ? count($share['recipients'])
                : 0,
        ];
    }

    /**
     * Verifies the password for a share.
     */
    public function verifyPassword(string $hash, string $password): bool
    {
        $share = $this->getShare($hash);
        if (!$share) {
            return false;
        }
        if (!$share['password_hash']) {
            return true; // No password needed
        }

        return password_verify($password, $share['password_hash']);
    }
}
