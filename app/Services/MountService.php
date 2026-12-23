<?php

namespace App\Services;

use App\Services\VFS\PathPolicy;

class MountService
{
    private string $mountsFile;

    public function __construct()
    {
        $this->mountsFile = config('Storage')->state . '/mounts.php';
    }

    private function getMounts(): array
    {
        if (!AtomicFileStore::exists($this->mountsFile)) return [];
        return AtomicFileStore::read($this->mountsFile);
    }

    /**
     * Encrypts legacy plaintext remote mount passwords during maintenance.
     */
    public function migrateSecrets(): void
    {
        if (!$this->canEncrypt()) {
            return;
        }

        AtomicFileStore::transaction($this->mountsFile, function (array &$mounts): void {
            $credentials = new RemoteCredentialService();
            foreach ($mounts as $id => $mount) {
                if (!RemoteConnection::isRemote((string)($mount['type'] ?? ''))) {
                    continue;
                }
                foreach (RemoteConnection::SECRETS as $secretName) {
                    $secret = $mount['config'][$secretName] ?? null;
                    if (is_string($secret) && $secret !== '' && !$credentials->isProtected($secret)) {
                        $mounts[$id]['config'][$secretName] = $credentials->protect($secret);
                    }
                }
            }
        });
    }

    public function getUserMounts(string $username, bool $includeSecrets = false): array
    {
        $all = $this->getMounts();
        $filtered = [];
        foreach ($all as $id => $mount) {
            if (!is_array($mount) || ($mount['user'] ?? null) !== $username) {
                continue;
            }

            // Preserve the storage key as the ID for old records that did not
            // persist it inside the record itself. This also lets VfsFactory
            // report malformed legacy mounts through the normal health API.
            $mount['id'] = (string)($mount['id'] ?? $id);
            $filtered[$id] = $mount;
        }
        if ($includeSecrets) {
            return $this->decryptMountSecrets($filtered);
        }
        return $this->stripMountSecrets($filtered);
    }

    public function getMountForUser(string $id, string $username, bool $includeSecrets = false): array
    {
        $mounts = $this->getMounts();
        if (!isset($mounts[$id])) {
            throw new \Exception("Mount not found.");
        }

        $mount = $mounts[$id];
        if (!$this->mayManage($mount, $username)) {
            throw new \Exception("Permission denied.");
        }

        if ($includeSecrets) {
            $decrypted = $this->decryptMountSecrets([$id => $mount]);
            return $decrypted[$id];
        }

        $stripped = $this->stripMountSecrets([$id => $mount]);
        return $stripped[$id];
    }

    /** Return the last observed mount state without contacting the endpoint. */
    public function getMountHealth(string $id, string $username): array
    {
        $mount = $this->getMountForUser($id, $username, false);
        $health = is_array($mount['health'] ?? null) ? $mount['health'] : [];
        return [
            'id' => $mount['id'] ?? $id,
            'name' => $mount['name'] ?? '',
            'type' => $mount['type'] ?? '',
            'status' => (string)($health['status'] ?? 'unknown'),
            'checked_at' => (int)($health['checked_at'] ?? 0),
            'error' => (string)($health['error'] ?? ''),
        ];
    }

    public function recordMountHealth(string $id, string $username, bool $healthy, string $error = ''): void
    {
        AtomicFileStore::transaction($this->mountsFile, function (array &$mounts) use ($id, $username, $healthy, $error): void {
            if (!isset($mounts[$id]) || !$this->mayManage($mounts[$id], $username)) {
                return;
            }
            $mounts[$id]['health'] = [
                'status' => $healthy ? 'healthy' : 'unhealthy',
                'checked_at' => time(),
                'error' => substr($error, 0, 500),
            ];
        });
    }

    /** @return array{local_paths: list<string>, endpoints: list<array{protocol: string, host: string, port: int}>, strict: bool} */
    public function getMountOptions(): array
    {
        return [
            'local_paths' => $this->allowedRoots(),
            'endpoints' => (new RemoteEndpointPolicy())->allowlistedEndpoints(),
            'strict' => (new RemoteSecurityPolicy())->mode() === RemoteSecurityPolicy::STRICT,
        ];
    }

    public function addMount(string $username, string $name, string $type, array $config): string
    {
        // Permission Check
        if (!can('mount_external') && !can('admin_users')) {
            throw new \Exception("Permission denied: Cannot mount external paths.");
        }

        $name = $this->sanitizeMountName($name);
        [$type, $config] = $this->verifiedStorage($type, $config);

        return AtomicFileStore::transaction($this->mountsFile, function (array &$mounts) use ($username, $name, $type, $config): string {
            $this->assertMountNameAvailable($mounts, $username, $name);
            $id = 'mnt_' . bin2hex(random_bytes(12));
            $mounts[$id] = [
                'id' => $id,
                'user' => $username,
                'name' => $name,
                'type' => $type,
                'config' => $config,
                'created_at' => time(),
                'health' => ['status' => 'healthy', 'checked_at' => time(), 'error' => ''],
            ];
            return $id;
        });
    }

    public function updateMount(string $id, string $username, string $name, string $type, array $config): array
    {
        if (!can('mount_external') && !can('admin_users')) {
            throw new \Exception("Permission denied: Cannot mount external paths.");
        }

        $mounts = $this->getMounts();
        if (!isset($mounts[$id])) {
            throw new \Exception("Mount not found.");
        }

        $existing = $mounts[$id];
        if (!$this->mayManage($existing, $username)) {
            throw new \Exception("Permission denied.");
        }

        $name = $this->sanitizeMountName($name);
        $this->assertMountNameAvailable($mounts, $existing['user'], $name, $id);
        [$type, $config] = $this->verifiedStorage($type, $config, $existing);

        $updated = AtomicFileStore::transaction($this->mountsFile, function (array &$mounts) use ($id, $username, $name, $type, $config, $existing): array {
            if (!isset($mounts[$id])) {
                throw new \Exception("Mount not found.");
            }
            $current = $mounts[$id];
            if (!$this->mayManage($current, $username)) {
                throw new \Exception("Permission denied.");
            }
            // Stored secrets were validated against the endpoint read above.
            if (($current['config'] ?? null) !== ($existing['config'] ?? null) || ($current['type'] ?? null) !== ($existing['type'] ?? null)) {
                throw new \Exception(lang('Remote.mount_changed'));
            }
            $this->assertMountNameAvailable($mounts, (string)$current['user'], $name, $id);
            $mounts[$id] = [
                'id' => $id,
                'user' => $current['user'],
                'name' => $name,
                'type' => $type,
                'config' => $config,
                'created_at' => $current['created_at'] ?? time(),
                'updated_at' => time(),
                'health' => ['status' => 'healthy', 'checked_at' => time(), 'error' => ''],
            ];
            return $mounts[$id];
        });
        $stripped = $this->stripMountSecrets([$id => $updated]);
        return $stripped[$id];
    }

    public function testMount(string $username, ?string $id, string $name, string $type, array $config): array
    {
        if (!can('mount_external') && !can('admin_users')) {
            throw new \Exception("Permission denied: Cannot mount external paths.");
        }

        $existing = $id ? $this->getStoredMountForUser($id, $username) : null;
        $name = $this->sanitizeMountName($name);
        $this->assertMountNameAvailable($this->getMounts(), (string)($existing['user'] ?? $username), $name, $id);
        [$type, $config] = $this->verifiedStorage($type, $config, $existing);

        if ($id !== null) {
            $this->recordMountHealth($id, $username, true);
        }

        return [
            'status' => 'success',
            'name' => $name,
            'type' => $type,
            'config' => array_diff_key($config, array_flip(RemoteConnection::SECRETS)),
            'has_pass' => !empty($config['pass']),
            'has_private_key' => !empty($config['private_key']),
            'has_public_key' => !empty($config['public_key']),
        ];
    }

    public function removeMount(string $id, string $username): bool
    {
        return AtomicFileStore::transaction($this->mountsFile, function (array &$mounts) use ($id, $username): bool {
            if (!isset($mounts[$id])) return false;

            $mount = $mounts[$id];
            if (!$this->mayManage($mount, $username)) {
                throw new \Exception("Permission denied.");
            }

            unset($mounts[$id]);
            return true;
        });
    }

    /** Owners manage their mounts; administrators only within their delegated authority. */
    private function mayManage(array $mount, string $username): bool
    {
        return (new AdminDelegationPolicy())->mayActFor($username, (string)($mount['user'] ?? ''));
    }

    private function canEncrypt(): bool
    {
        $key = (string)config('Encryption')->key;
        return $key !== '';
    }

    private function getStoredMountForUser(string $id, string $username): array
    {
        $mounts = $this->getMounts();
        if (!isset($mounts[$id])) {
            throw new \Exception('Mount not found.');
        }

        $mount = $mounts[$id];
        if (!$this->mayManage($mount, $username)) {
            throw new \Exception('Permission denied.');
        }

        return $mount;
    }

    private function decryptMountSecrets(array $mounts): array
    {
        foreach ($mounts as $id => $mount) {
            if (!RemoteConnection::isRemote((string)($mount['type'] ?? ''))) continue;
            foreach (RemoteConnection::SECRETS as $secretName) {
                $secret = $mount['config'][$secretName] ?? null;
                if (is_string($secret) && $secret !== '') {
                    $mounts[$id]['config'][$secretName] = (new RemoteCredentialService())->reveal($secret);
                }
            }
        }
        return $mounts;
    }

    private function stripMountSecrets(array $mounts): array
    {
        foreach ($mounts as $id => $mount) {
            $hasPass = isset($mounts[$id]['config']['pass']) && (string)$mounts[$id]['config']['pass'] !== '';
            $mounts[$id]['has_pass'] = $hasPass;
            if ($hasPass) {
                unset($mounts[$id]['config']['pass']);
            }
            $hasPrivateKey = isset($mounts[$id]['config']['private_key'])
                && (string)$mounts[$id]['config']['private_key'] !== '';
            $mounts[$id]['has_private_key'] = $hasPrivateKey;
            $hasPublicKey = isset($mounts[$id]['config']['public_key'])
                && (string)$mounts[$id]['config']['public_key'] !== '';
            $mounts[$id]['has_public_key'] = $hasPublicKey;
            foreach (['private_key', 'public_key', 'private_key_passphrase'] as $secretName) {
                unset($mounts[$id]['config'][$secretName]);
            }
        }
        return $mounts;
    }

    private function sanitizeMountName(string $name): string
    {
        $name = preg_replace('/[^a-zA-Z0-9 _-]/', '', $name) ?? '';
        $name = trim($name);
        if ($name === '') {
            throw new \Exception("Invalid mount name.");
        }

        try {
            PathPolicy::normalizeMountAlias($name);
        } catch (\RuntimeException $exception) {
            throw new \Exception($exception->getMessage(), 0, $exception);
        }

        return $name;
    }

    private function isReservedMountName(string $name): bool
    {
        if (FolderShareService::idOf($name) !== null) return true;
        $reserved = ['Home', 'Shared', 'Public'];
        foreach ($reserved as $item) {
            if (strcasecmp($name, $item) === 0) {
                return true;
            }
        }
        return false;
    }

    private function assertMountNameAvailable(array $mounts, string $username, string $name, ?string $ignoreId = null): void
    {
        if ($this->isReservedMountName($name)) {
            throw new \Exception("This mount name is reserved.");
        }

        foreach ($mounts as $id => $mount) {
            if ($ignoreId !== null && $id === $ignoreId) {
                continue;
            }
            if (($mount['user'] ?? '') !== $username) {
                continue;
            }
            if (strcasecmp((string)($mount['name'] ?? ''), $name) === 0) {
                throw new \Exception("A mount with this name already exists.");
            }
        }
    }

    /**
     * Validate the settings and make sure that the storage can be reached.
     *
     * @param array<string, mixed>|null $existing Stored mount whose credentials may be kept
     * @return array{0: string, 1: array<string, mixed>}
     */
    private function verifiedStorage(string $type, array $config, ?array $existing = null): array
    {
        $type = strtolower($type);

        if ($type === 'local') {
            $path = trim((string)($config['path'] ?? ''));
            if ($path === '') {
                throw new \Exception("Local path is required.");
            }

            if (DIRECTORY_SEPARATOR === '\\' && preg_match('|^/mnt/([a-z])/(.*)|i', $path, $matches)) {
                $path = strtoupper($matches[1]) . ':/' . $matches[2];
            }

            $config['path'] = $this->assertLocalPathAllowed($path);
            return [$type, $config];
        }

        if (RemoteConnection::isRemote($type)) {
            if (!$this->canEncrypt()) {
                throw new \Exception("Encryption key not configured. Set Config\\Encryption::\$key before adding remote mounts.");
            }
            $existingType = (string)($existing['type'] ?? '');
            $saved = RemoteConnection::isRemote($existingType) ? RemoteConnection::fromStored($existingType, (array)($existing['config'] ?? [])) : null;
            $connection = RemoteConnection::fromInput($type, $config, $saved);
            $connection->fileSystem()->connect();
            return [$connection->protocol, $connection->toConfig()];
        }

        throw new \Exception("Unknown mount type.");
    }

    public function assertLocalPathAllowed(string $path): string
    {
        $path = trim($path);
        if ($path === '') {
            throw new \Exception('Local path is required.');
        }
        PrivateFileTree::assertNoSymlinks($path, 'Local mount path uses a symbolic link.');

        $realPath = realpath($path);
        if (!$realPath || !is_dir($realPath)) {
            throw new \Exception("Local path does not exist or is not readable: $path");
        }

        $this->assertLocalPathAllowlisted($realPath);
        return $realPath;
    }

    /** @return list<string> */
    private function allowedRoots(): array
    {
        $roots = array_merge(config('App')->mountRootAllowlist ?? [], (new SettingsService())->get('mount_root_allowlist', []));
        return array_values(array_unique(array_filter($roots, static fn($root) => is_string($root) && $root !== '')));
    }

    private function assertLocalPathAllowlisted(string $realPath): void
    {
        $allowedRoots = $this->allowedRoots();
        if (empty($allowedRoots)) {
            throw new \Exception("External mounts are disabled. Configure mountRootAllowlist.");
        }

        $storage = config('Storage');
        $protectedRoots = [
            $storage->root,
            $storage->fileManagerRoot,
            $storage->shared,
            $storage->uploads,
            $storage->state,
            $storage->runtime,
            ROOTPATH . 'public',
            ROOTPATH . 'app',
            ROOTPATH . 'system',
            ROOTPATH . 'vendor',
            ROOTPATH . 'tests',
        ];
        foreach ($protectedRoots as $protectedRoot) {
            $protectedReal = realpath((string)$protectedRoot);
            if ($protectedReal && $this->pathsOverlap($realPath, $protectedReal)) {
                throw new \Exception('Local mount path overlaps managed application storage or code.');
            }
        }
        // The allowlist is editable in the web settings. Kernel interfaces and
        // operator secrets stay out of reach regardless of what it contains.
        foreach ($this->protectedSystemPaths() as $protectedPath) {
            $protectedReal = realpath($protectedPath);
            if ($protectedReal && $this->pathsOverlap($realPath, $protectedReal)) {
                throw new PublicException('Local mount path overlaps a protected system or secret path.', 'mount_path_protected');
            }
        }

        foreach ($allowedRoots as $root) {
            $rootReal = realpath($root);
            if (!$rootReal) {
                continue;
            }
            if ($this->isWithin($realPath, $rootReal)) {
                return;
            }
        }

        throw new \Exception("Local path is not within an allowlisted mount root.");
    }

    private function isWithin(string $path, string $root): bool
    {
        $path = rtrim(str_replace('\\', '/', $path), '/') . '/';
        $root = rtrim(str_replace('\\', '/', $root), '/') . '/';
        if (DIRECTORY_SEPARATOR === '\\') {
            $path = strtolower($path);
            $root = strtolower($root);
        }
        return str_starts_with($path, $root) || rtrim($path, '/') === rtrim($root, '/');
    }

    /** @return list<string> */
    private function protectedSystemPaths(): array
    {
        $paths = ['/proc', '/sys', '/dev', '/run/secrets'];
        foreach (['EXTPLORER_ENCRYPTION_KEY_FILE', 'EXTPLORER_ADMIN_PASSWORD_FILE', 'EXTPLORER_DB_PASSWORD_FILE',
            'EXTPLORER_REDIS_PASSWORD_FILE', 'EXTPLORER_SMTP_PASSWORD_FILE'] as $key) {
            $file = getenv($key);
            if (is_string($file) && trim($file) !== '') $paths[] = trim($file);
        }
        return $paths;
    }

    private function pathsOverlap(string $left, string $right): bool
    {
        return $this->isWithin($left, $right) || $this->isWithin($right, $left);
    }
}
