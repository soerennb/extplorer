<?php

namespace App\Services\VFS;

use App\Models\UserModel;
use App\Services\RemoteConnection;

class VfsFactory
{
    public static function createFileSystem(?string $username = null, array $connection = []): IFileSystem
    {
        if ($username === null || trim($username) === '') {
            return new DeniedFileSystem();
        }

        $mode = $connection['mode'] ?? 'local';

        if ($mode !== 'local') return self::createAdapter($mode, $connection);

        // Local Mode
        $baseRoot = config('Storage')->fileManagerRoot;
        if (!is_dir($baseRoot)) mkdir($baseRoot, 0755, true);

        $userModel = new UserModel();
        $user = $userModel->getUser($username);
        
        if (!$user || !\App\Services\ExternalAuth\ExternalState::accountAllowed($user)) {
            return new DeniedFileSystem('Authenticated user no longer exists.');
        }

        $vfs = new VirtualAdapter();
        $vfs->mount('Home', self::createLocalAdapter('Home', $user));
        $vfs->mount('Shared', self::createLocalAdapter('Shared', $user));

        // --- Custom Mounts ---
        try {
            $mountService = new \App\Services\MountService();
            $mounts = $mountService->getUserMounts($username, true);
            foreach ($mounts as $mount) {
                $mountId = (string)($mount['id'] ?? '');
                $mountName = (string)($mount['name'] ?? '');
                try {
                    if ($mountName === '' || !isset($mount['type']) || !is_array($mount['config'] ?? null)) {
                        throw new \RuntimeException('Persisted mount record is malformed.');
                    }

                    $adapter = self::createMountAdapter($mount);
                    $vfs->mount($mountName, $adapter, ['is_external' => true, 'mount_id' => $mountId]);
                    if ($adapter instanceof RemoteFileSystem) {
                        $adapter->onConnection(static fn(?\Throwable $error) => self::recordMountHealth($mountService, $mount, $username, $error));
                    } else {
                        self::recordMountHealth($mountService, $mount, $username, null);
                    }
                } catch (\Throwable $e) {
                    self::recordMountHealth($mountService, $mount, $username, $e);
                }
            }
        } catch (\Exception $e) {
            log_message('error', 'Failed to load user mounts: ' . $e->getMessage());
        }

        foreach ((new \App\Services\FolderShareService())->incoming($username) as $share) {
            try {
                $vfs->mount($share['alias'], \App\Services\FolderShareService::fileSystem($share),
                    ['share_id' => $share['id'], 'shared_by' => $share['owner'], 'display_name' => $share['name'], 'share_level' => $share['level'], 'share_new' => $share['new']]);
            } catch (\Throwable $e) {
                log_message('error', 'Shared folder {id} is unavailable: {error}', ['id' => $share['id'], 'error' => $e->getMessage()]);
            }
        }

        // Common writable storage for every account; operators opt in explicitly.
        $publicPath = config('Storage')->root . '/public';
        if (self::publicMountEnabled() && is_dir($publicPath)) {
            $vfs->mount('Public', new LocalAdapter($publicPath));
        }

        return $vfs;
    }

    /** Remember the outcome for the mount overview. A healthy mount that stays healthy is not written again. */
    private static function recordMountHealth(\App\Services\MountService $mounts, array $mount, string $username, ?\Throwable $error): void
    {
        $id = (string)($mount['id'] ?? '');
        $label = (string)($mount['name'] ?? '') ?: ($id ?: '[unknown]');
        if ($error !== null) log_message('error', 'Mount {mount} is unavailable: {error}', ['mount' => $label, 'error' => $error->getMessage()]);
        if ($id === '' || ($error === null && ($mount['health']['status'] ?? '') === 'healthy')) return;
        try {
            $mounts->recordMountHealth($id, $username, $error === null, $error?->getMessage() ?? '');
        } catch (\Throwable $exception) {
            log_message('error', 'Health of mount {mount} was not recorded: {error}', ['mount' => $label, 'error' => $exception->getMessage()]);
        }
    }

    public static function publicMountEnabled(): bool
    {
        return filter_var(getenv('EXTPLORER_PUBLIC_MOUNT') ?: '0', FILTER_VALIDATE_BOOLEAN);
    }

    public static function localRoot(string $alias, array $user): string
    {
        return match ($alias) {
            'Home' => (new LocalAdapter(config('Storage')->fileManagerRoot))->resolvePath((string)($user['home_dir'] ?? '/')),
            'Shared' => config('Storage')->shared,
            'Public' => self::publicMountEnabled() ? config('Storage')->root . '/public'
                : throw new \RuntimeException('The Public mount is not enabled.'),
            default => throw new \RuntimeException('Unknown local storage namespace.'),
        };
    }

    public static function createLocalAdapter(string $alias, array $user): LocalAdapter
    {
        $root = self::localRoot($alias, $user);
        if ($alias !== 'Public' && !is_dir($root) && !mkdir($root, 0755, true) && !is_dir($root)) throw new \RuntimeException('Unable to create local storage.');
        return new LocalAdapter($root);
    }

    public static function createMountAdapter(array $mount): IFileSystem
    {
        $type = strtolower((string)($mount['type'] ?? ''));
        $config = $mount['config'] ?? [];
        if (!is_array($config)) throw new \RuntimeException('Persisted mount record is malformed.');
        if ($type === 'local') return new LocalAdapter((new \App\Services\MountService())->assertLocalPathAllowed((string)($config['path'] ?? '')));
        return self::createAdapter($type, $config);
    }

    public static function createAdapter(string $type, array $config): RemoteFileSystem
    {
        return RemoteConnection::fromStored($type, $config)->fileSystem();
    }
}
