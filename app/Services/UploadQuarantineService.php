<?php

namespace App\Services;

use RuntimeException;
use App\Services\VFS\UploadTarget;
use App\Services\VFS\DirectoryAnchor;
use App\Services\VFS\FileCapabilities;

/**
 * Holds uploaded content outside the served file tree until an external
 * scanner explicitly marks it clean. The scanner may be a native worker or a
 * separate container; it only needs to read pending manifests and call the
 * CLI result command.
 */
final class UploadQuarantineService
{
    public const MODE_OFF = 'off';
    public const MODE_EXTERNAL = 'external';

    /** @var list<string> */
    private const FINAL_STATUSES = ['clean', 'infected', 'error', 'expired'];

    private string $root;
    private string $lockPath;
    private ResourcePolicy $resourcePolicy;
    private UploadTargetResolver $targetResolver;

    public function __construct(?string $root = null, ?ResourcePolicy $resourcePolicy = null, ?UploadTargetResolver $targetResolver = null)
    {
        $this->root = rtrim($root ?? config('Storage')->uploads . DIRECTORY_SEPARATOR . 'quarantine', '/\\');
        $this->lockPath = $this->root . DIRECTORY_SEPARATOR . '.quarantine.lock';
        $this->resourcePolicy = $resourcePolicy ?? new ResourcePolicy();
        $this->targetResolver = $targetResolver ?? new UploadTargetResolver();
        $this->ensureRoot();
    }

    public function mode(): string
    {
        $mode = strtolower(trim((string)(getenv('EXTPLORER_UPLOAD_SCAN_MODE') ?: self::MODE_OFF)));
        if (!in_array($mode, [self::MODE_OFF, self::MODE_EXTERNAL], true)) {
            throw new RuntimeException('EXTPLORER_UPLOAD_SCAN_MODE must be off or external.');
        }

        return $mode;
    }

    public function enabled(): bool
    {
        return $this->mode() === self::MODE_EXTERNAL;
    }

    public function root(): string
    {
        return $this->root;
    }

    /** Return a private temporary path suitable for UploadedFile::move(). */
    public function incomingPath(): string
    {
        return $this->root . DIRECTORY_SEPARATOR . '.incoming-' . bin2hex(random_bytes(16));
    }

    /**
     * @param array<string, scalar|null> $metadata
     * @return array{id: string, status: string, size: int, payload_path: string}
     */
    public function stage(string $source, string|UploadTarget $target, array $metadata = []): array
    {
        $localPath = null;
        if ($target instanceof UploadTarget) {
            [$fs, $path] = $this->targetResolver->resolve($target);
            $localPath = FileCapabilities::localPath($fs, $path);
        } else {
            $this->assertTarget($target);
            $localPath = $target;
        }
        return $this->withLock(function () use ($source, $target, $localPath, $metadata): array {
            $this->assertSource($source);
            $size = (int)(filesize($source) ?: 0);
            $this->assertPendingBudget($size);

            $id = bin2hex(random_bytes(16));
            $payloadPath = $this->root . DIRECTORY_SEPARATOR . $id . '.payload';
            $manifestPath = $this->manifestPath($id);
            $temporary = $this->root . DIRECTORY_SEPARATOR . '.payload-' . bin2hex(random_bytes(16));
            try {
                $input = fopen($source, 'rb');
                $output = fopen($temporary, 'wb');
                if ($input === false || $output === false) {
                    throw new RuntimeException('Unable to open upload quarantine streams.');
                }
                try {
                    $copied = $this->resourcePolicy->copyStream($input, $output, $this->maxPendingBytes());
                } finally {
                    fclose($input);
                    fclose($output);
                }
                if ($copied !== $size || !chmod($temporary, 0600) || !rename($temporary, $payloadPath)) {
                    throw new RuntimeException('Unable to activate quarantined upload.');
                }

                $manifest = [
                    'id' => $id,
                    'status' => 'pending',
                    'owner' => $target instanceof UploadTarget ? $target->owner : (string)($metadata['owner'] ?? 'unknown'),
                    'target_path' => $localPath ?? '',
                    'format' => $target instanceof UploadTarget ? 2 : 1,
                    'filename' => (string)($metadata['filename'] ?? ($target instanceof UploadTarget ? basename($target->path) : basename($target))),
                    'conflict' => (string)($metadata['conflict'] ?? 'replace'),
                    'size' => $size,
                    'sha256' => hash_file('sha256', $payloadPath),
                    'created_at' => time(),
                    'expires_at' => time() + $this->ttl(),
                    'metadata' => $this->safeMetadata($metadata),
                ];
                if ($target instanceof UploadTarget) $manifest['target'] = $target->toArray();
                $this->writeManifest($manifestPath, $manifest);
                @unlink($source);

                return [
                    'id' => $id,
                    'status' => 'pending',
                    'size' => $size,
                    'payload_path' => $payloadPath,
                ];
            } catch (\Throwable $exception) {
                @unlink($temporary);
                @unlink($payloadPath);
                throw $exception;
            }
        });
    }

    /** @return array<string, mixed> */
    public function get(string $id): array
    {
        $this->assertId($id);
        $path = $this->manifestPath($id);
        if (!is_file($path)) {
            throw new RuntimeException('Upload quarantine item was not found.');
        }
        $raw = file_get_contents($path);
        $manifest = $raw === false ? null : json_decode($raw, true);
        if (!is_array($manifest) || ($manifest['id'] ?? '') !== $id) {
            throw new RuntimeException('Upload quarantine manifest is invalid.');
        }

        return $manifest;
    }

    /** @return list<array<string, mixed>> */
    public function pending(): array
    {
        $items = [];
        foreach (glob($this->root . DIRECTORY_SEPARATOR . '*.json') ?: [] as $path) {
            $id = basename($path, '.json');
            if (!preg_match('/\A[a-f0-9]{32}\z/', $id)) {
                continue;
            }
            try {
                $item = $this->get($id);
                if (($item['status'] ?? '') === 'pending') {
                    $item['payload_path'] = $this->payloadPath($id);
                    $items[] = $item;
                }
            } catch (\Throwable $exception) {
                log_message('error', 'Unable to inspect upload quarantine item: ' . $exception->getMessage());
            }
        }

        return $items;
    }

    /**
     * @return array{id: string, status: string, target_path?: string}
     */
    public function markResult(string $id, string $status, string $reason = ''): array
    {
        $this->assertId($id);
        $status = strtolower(trim($status));
        if (!in_array($status, self::FINAL_STATUSES, true)) throw new RuntimeException('Upload scan result must be clean, infected, error or expired.');
        return OperationLock::run($this->root . '/.item-' . $id . '.lock', function () use ($id, $status, $reason): array {
            $manifest = $this->get($id);
            if (($manifest['status'] ?? '') !== 'pending') throw new RuntimeException('Upload quarantine item has already been finalized.');
            $payload = $this->payloadPath($id);
            $this->assertSource($payload);
            $target = isset($manifest['target']) ? UploadTarget::fromArray($manifest['target']) : null;
            if ($status === 'clean') {
                if ((int)$manifest['expires_at'] <= time()) throw new RuntimeException('Upload scan deadline expired.');
                if ((int)filesize($payload) !== (int)$manifest['size'] || !hash_equals((string)$manifest['sha256'], (string)hash_file('sha256', $payload))) throw new RuntimeException('Quarantined payload changed after scanning.');
                if ($target !== null) {
                    $result = (new FileUploadService(null, $this->targetResolver))->activate($payload, $target, (string)$manifest['conflict']);
                    $manifest['activation_status'] = $result['status'];
                    $manifest['activated_path'] = $result['path'];
                    unlink($payload);
                } else {
                    $path = (string)($manifest['target_path'] ?? '');
                    $this->assertTarget($path);
                    $shareHash = (string)($manifest['metadata']['share_hash'] ?? '');
                    if ($shareHash === '') {
                        $manifest['activated_path'] = $this->promote($payload, $path, (string)$manifest['conflict']);
                    } else {
                        $base = $this->publicShareBase($shareHash, $path);
                        $activated = $base === null ? null : OperationLock::run(SharePolicy::uploadLock($base),
                            function () use ($shareHash, $path, $base, $payload, $manifest): ?string {
                                if ($this->publicShareBase($shareHash, $path) !== $base) return null;
                                $policy = SharePolicy::current();
                                if (!$policy->allowsUploads()) return null;
                                $limits = $policy->uploadLimitsForPath('upload', $base);
                                if (($limits['quota_bytes'] > 0 && $limits['quota_used_bytes'] + (int)$manifest['size'] > $limits['quota_bytes'])
                                    || ($limits['max_files'] > 0 && $limits['files_used'] + 1 > $limits['max_files'])) return null;
                                return $this->promote($payload, $path, 'keep_both');
                            });
                        if ($activated === null) {
                            unlink($payload);
                            $status = 'error';
                            $reason = 'Public share no longer accepts this upload.';
                        } else {
                            $manifest['activated_path'] = $activated;
                        }
                    }
                }
                if ($status === 'clean') $manifest['promoted_at'] = time();
            } else {
                unlink($payload);
            }
            $manifest['status'] = $status;
            $manifest['result_reason'] = substr($reason, 0, 500);
            $manifest['result_at'] = time();
            $this->writeManifest($this->manifestPath($id), $manifest);
            if ($target !== null) $this->targetResolver->release($target);
            return ['id' => $id, 'status' => $status, 'target_path' => $manifest['target_path'],
                'activation_status' => $manifest['activation_status'] ?? ($status === 'clean' ? 'success' : $status)];
        });
    }

    public function cleanupExpired(): int
    {
        $removed = 0;
        foreach (glob($this->root . '/*.json') ?: [] as $path) {
            $id = basename($path, '.json');
            if (preg_match('/\A[a-f0-9]{32}\z/', $id) !== 1) continue;
            $removed += OperationLock::run($this->root . '/.item-' . $id . '.lock', function () use ($id): int {
                try { $manifest = $this->get($id); }
                catch (RuntimeException) { return 0; }
                if (($manifest['status'] ?? '') !== 'pending') {
                    // Results stay readable for one more retention period.
                    if ((int)($manifest['result_at'] ?? 0) <= time() - $this->ttl()) unlink($this->manifestPath($id));
                    return 0;
                }
                if ((int)($manifest['expires_at'] ?? 0) > time()) return 0;
                $payload = $this->payloadPath($id);
                if (is_file($payload)) unlink($payload);
                $manifest['status'] = 'expired';
                $manifest['result_reason'] = 'Scan deadline expired.';
                $manifest['result_at'] = time();
                $this->writeManifest($this->manifestPath($id), $manifest);
                if (isset($manifest['target'])) $this->targetResolver->release(UploadTarget::fromArray($manifest['target']));
                return 1;
            });
        }
        $this->withLock(function (): void {
            $cutoff = time() - $this->ttl();
            foreach (['.incoming-*', '.payload-*', '.manifest-*'] as $pattern) {
                foreach (glob($this->root . '/' . $pattern) ?: [] as $path) {
                    if (is_file($path) && !is_link($path) && (int)filemtime($path) <= $cutoff) unlink($path);
                }
            }
        });
        OperationLock::removeUnused($this->root . '/.item-*.lock');
        (new RemoteUploadCredentials())->cleanupExpired();
        return $removed;
    }

    private function publicShareBase(string $hash, string $target): ?string
    {
        try {
            $shares = new ShareService();
            $share = $shares->getShare($hash);
            if ($share === null || ($share['mode'] ?? 'read') !== 'upload') return null;
            [, $base] = $shares->resolveSharePaths($share);
            $base = realpath($base);
            $parent = realpath(dirname($target));
            return $base !== false && $parent !== false && is_dir($base)
                && ($parent === $base || str_starts_with($parent, rtrim($base, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR)) ? $base : null;
        } catch (\Throwable) {
            return null;
        }
    }

    private function promote(string $payload, string $target, string $conflict = 'replace'): string
    {
        if ($conflict !== 'replace') {
            $target = $this->unusedTarget($target);
        }
        if (is_link($target) || (file_exists($target) && !is_file($target))) {
            throw new RuntimeException('Upload target is not a regular file.');
        }

        if ($conflict !== 'replace' && file_exists($target)) {
            throw new RuntimeException('Upload target appeared during activation.');
        }
        $input = fopen($payload, 'rb');
        if ($input === false) throw new RuntimeException('Unable to activate scanned upload.');
        try {
            // The previous file stays in place until the complete upload replaces it.
            $activated = DirectoryAnchor::replace($target, static function ($output) use ($input): void {
                if (stream_copy_to_stream($input, $output) !== fstat($input)['size']) throw new RuntimeException('Unable to activate scanned upload.');
            });
        } finally {
            fclose($input);
        }
        if (!$activated) throw new RuntimeException('Unable to activate scanned upload.');
        unlink($payload);

        return $target;
    }

    private function unusedTarget(string $target): string
    {
        if (!file_exists($target) && !is_link($target)) return $target;
        $info = pathinfo($target);
        $extension = isset($info['extension']) && $info['extension'] !== '' ? '.' . $info['extension'] : '';
        for ($number = 1; $number < 1000; $number++) {
            $candidate = $info['dirname'] . DIRECTORY_SEPARATOR . $info['filename'] . ' (' . $number . ')' . $extension;
            if (!file_exists($candidate) && !is_link($candidate)) return $candidate;
        }
        throw new RuntimeException('Unable to create a non-conflicting filename.');
    }

    private function assertSource(string $source): void
    {
        if (!is_file($source) || is_link($source)) {
            throw new RuntimeException('Upload source is not a regular file.');
        }
    }

    private function assertTarget(string $target): void
    {
        if ($target === '' || !str_starts_with($target, DIRECTORY_SEPARATOR)) {
            throw new RuntimeException('Upload target must be an absolute path.');
        }
        if (is_link($target)) {
            throw new RuntimeException('Upload target must not be a symbolic link.');
        }
        try {
            (new FileNamePolicy())->assertSafe(basename(str_replace('\\', '/', $target)));
        } catch (\Throwable $exception) {
            throw new RuntimeException('Upload target filename is not allowed.', 0, $exception);
        }
        PrivateFileTree::assertNoSymlinks(dirname($target), 'Upload target uses a symbolic link.');
        $parent = realpath(dirname($target));
        if ($parent === false || !$this->isAllowedTarget($parent)) {
            throw new RuntimeException('Upload target is outside the managed file roots.');
        }
    }

    private function isAllowedTarget(string $path): bool
    {
        $roots = [config('Storage')->fileManagerRoot, config('Storage')->uploads . DIRECTORY_SEPARATOR . 'shares'];
        $normalized = rtrim(str_replace('\\', '/', $path), '/');
        foreach ($roots as $root) {
            $root = realpath($root);
            if ($root === false) {
                continue;
            }
            $root = rtrim(str_replace('\\', '/', $root), '/');
            if (DIRECTORY_SEPARATOR === '\\') {
                $normalized = strtolower($normalized);
                $root = strtolower($root);
            }
            if ($normalized === $root || str_starts_with($normalized, $root . '/')) {
                return true;
            }
        }
        return false;
    }

    private function assertPendingBudget(int $additionalBytes): void
    {
        $pendingBytes = 0;
        $pendingCount = 0;
        foreach ($this->pending() as $item) {
            $pendingCount++;
            $pendingBytes += (int)($item['size'] ?? 0);
        }
        if ($pendingCount >= $this->maxPendingCount() || $pendingBytes + $additionalBytes > $this->maxPendingBytes()) {
            throw new RuntimeException('Upload quarantine capacity is exhausted.');
        }
    }

    private function maxPendingBytes(): int
    {
        return $this->resourcePolicy->maxConfiguredMegabytes('EXTPLORER_UPLOAD_QUARANTINE_MAX_MB', 2048, 1, 102400);
    }

    private function maxPendingCount(): int
    {
        return $this->resourcePolicy->configuredInteger('EXTPLORER_UPLOAD_QUARANTINE_MAX_FILES', 1000, 1, 100000);
    }

    private function ttl(): int
    {
        return $this->resourcePolicy->configuredInteger('EXTPLORER_UPLOAD_QUARANTINE_TTL_SECONDS', 86400, 60, 604800);
    }

    private function ensureRoot(): void
    {
        PrivateFileTree::assertNoSymlinks($this->root, 'Upload target uses a symbolic link.');
        if (!is_dir($this->root) && !mkdir($this->root, 0700, true) && !is_dir($this->root)) {
            throw new RuntimeException('Unable to create upload quarantine storage.');
        }
        PrivateFileTree::assertNoSymlinks($this->root, 'Upload target uses a symbolic link.');
        if (is_link($this->root) || !is_writable($this->root)) {
            throw new RuntimeException('Upload quarantine storage is not safe or writable.');
        }
        @chmod($this->root, 0700);
    }

    private function manifestPath(string $id): string
    {
        $this->assertId($id);
        return $this->root . DIRECTORY_SEPARATOR . $id . '.json';
    }

    private function payloadPath(string $id): string
    {
        $this->assertId($id);
        return $this->root . DIRECTORY_SEPARATOR . $id . '.payload';
    }

    /** @param array<string, mixed> $manifest */
    private function writeManifest(string $path, array $manifest): void
    {
        $json = json_encode($manifest, JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR);
        $temporary = tempnam($this->root, '.manifest-');
        if ($temporary === false || file_put_contents($temporary, $json, LOCK_EX) === false || !chmod($temporary, 0600) || !rename($temporary, $path)) {
            if (is_string($temporary)) {
                @unlink($temporary);
            }
            throw new RuntimeException('Unable to write upload quarantine manifest.');
        }
    }

    private function withLock(callable $callback): mixed
    {
        $lock = fopen($this->lockPath, 'c');
        if ($lock === false || !flock($lock, LOCK_EX)) {
            if (is_resource($lock)) fclose($lock);
            throw new RuntimeException('Unable to lock upload quarantine.');
        }
        try {
            return $callback();
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }
    }

    private function assertId(string $id): void
    {
        if (!preg_match('/\A[a-f0-9]{32}\z/', $id)) {
            throw new RuntimeException('Invalid upload quarantine ID.');
        }
    }

    /** @param array<string, scalar|null> $metadata */
    private function safeMetadata(array $metadata): array
    {
        $allowed = ['owner', 'filename', 'relative_path', 'share_hash', 'conflict', 'source'];
        $result = [];
        foreach ($allowed as $key) {
            if (array_key_exists($key, $metadata)) {
                $result[$key] = $metadata[$key];
            }
        }
        return $result;
    }
}
