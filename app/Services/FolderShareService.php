<?php

namespace App\Services;

use App\Services\VFS\PathPolicy;
use App\Services\VFS\SharedFolderAdapter;
use App\Services\VFS\VfsFactory;

/** Folders that an account shares with other accounts and groups. Public links are in ShareService. */
final class FolderShareService
{
    public const READ = 'read';
    public const WRITE = 'write';
    private const PREFIX = 'shared-';
    private const MAX_RECIPIENTS = 100;

    private string $file;
    /** @var array{users: array<mixed>, roles: array<mixed>, groups: array<mixed>}|null */
    private ?array $accounts = null;

    public function __construct()
    {
        $this->file = config('Storage')->state . '/folder_shares.php';
    }

    /** @return array<string, array<string, mixed>> */
    private function all(): array
    {
        return AtomicFileStore::exists($this->file) ? AtomicFileStore::read($this->file) : [];
    }

    /** The name of the storage that the recipients see. The name of the folder may contain characters that storages cannot have. */
    public static function alias(string $id): string
    {
        return self::PREFIX . $id;
    }

    public static function idOf(string $alias): ?string
    {
        return preg_match('/\A' . self::PREFIX . '([0-9a-f]{12})\z/i', $alias, $match) === 1 ? strtolower($match[1]) : null;
    }

    /**
     * Set who may use a folder. An empty list ends sharing it.
     *
     * @param array<mixed> $recipients
     * @return array<string, mixed>|null
     */
    public function save(string $owner, string $path, array $recipients): ?array
    {
        $path = PathPolicy::normalizeRelative($path);
        if (preg_match('#\AHome/.#s', $path) !== 1) throw new PublicException('Only folders in your own files can be shared with other accounts.', 'folder_share_place', null, 422);
        return AtomicFileStore::transaction($this->file, function (array &$shares) use ($owner, $path, $recipients): ?array {
            $this->accounts = null;
            $recipients = $this->recipients($owner, $recipients);
            $identity = $recipients === [] ? null : $this->identity($this->root($owner, $path));
            if ($recipients !== [] && $identity === null) {
                throw new PublicException('Only existing folders can be shared with other accounts.', 'folder_share_place', null, 422);
            }
            $id = null;
            foreach ($shares as $key => $share) if ($share['owner'] === $owner && $share['path'] === $path) $id = (string)$key;
            if ($recipients === []) {
                if ($id !== null) unset($shares[$id]);
                return null;
            }
            if ($id !== null && ($shares[$id]['identity'] ?? null) !== $identity) {
                unset($shares[$id]);
                $id = null;
            }
            while ($id === null || $id === '') {
                $id = bin2hex(random_bytes(6));
                // Only digits would become a number as an array key.
                if (isset($shares[$id]) || ctype_digit($id)) $id = null;
            }
            $before = $shares[$id] ?? ['id' => $id, 'owner' => $owner, 'path' => $path, 'created_at' => time(), 'recipients' => [], 'seen' => [], 'left' => []];
            $named = static fn(array $list): array => array_column(array_filter($list, static fn(array $entry): bool => $entry['type'] === 'user'), 'name');
            // Naming an account again brings the folder back to someone who had removed it.
            $added = array_diff($named($recipients), $named($before['recipients']));
            $shares[$id] = ['recipients' => $recipients, 'identity' => $identity, 'left' => array_values(array_diff($before['left'], $added)),
                'seen' => array_values(array_diff($before['seen'], $added))] + $before;
            return $shares[$id];
        });
    }

    /**
     * @param array<mixed> $recipients
     * @return list<array{type: string, name: string, level: string}>
     */
    private function recipients(string $owner, array $recipients): array
    {
        if (count($recipients) > self::MAX_RECIPIENTS) throw new PublicException('Too many recipients.', 'folder_share_recipient', null, 422);
        $state = $this->accounts();
        $valid = [];
        foreach ($recipients as $entry) {
            $entry = (array)$entry;
            [$type, $name, $level] = [$entry['type'] ?? null, $entry['name'] ?? null, $entry['level'] ?? null];
            $known = is_string($name) && ($type === 'user' ? $name !== $owner && in_array($name, array_column($state['users'], 'username'), true)
                : $type === 'group' && isset($state['groups'][$name]));
            if (!$known || !in_array($level, [self::READ, self::WRITE], true)) {
                throw new PublicException('Unknown account or group.', 'folder_share_recipient', null, 422);
            }
            $valid[$type . '/' . $name] = ['type' => $type, 'name' => $name, 'level' => $level];
        }
        return array_values($valid);
    }

    /**
     * Folders that others share with this account and that it can open right now.
     *
     * @return array<string, array{id: string, alias: string, name: string, owner: string, path: string, level: string, new: bool, root: string}>
     */
    public function incoming(string $username): array
    {
        $found = [];
        [$this->accounts, $shares] = (new AuthorizationState())->snapshotWithFolderShares();
        foreach ($shares as $id => $share) {
            $entry = $this->access((string)$id, $share, $username);
            if ($entry !== null) $found[(string)$id] = $entry;
        }
        uasort($found, static fn(array $a, array $b): int => strnatcasecmp($a['name'], $b['name']) ?: strcmp($a['owner'], $b['owner']));
        return $found;
    }

    /** @return array{id: string, alias: string, name: string, owner: string, path: string, level: string, new: bool, root: string}|null */
    public function incomingFrom(string $alias, string $username): ?array
    {
        $id = self::idOf($alias);
        if ($id === null) return null;
        [$this->accounts, $shares] = (new AuthorizationState())->snapshotWithFolderShares();
        return isset($shares[$id]) ? $this->access($id, $shares[$id], $username) : null;
    }

    /** @return array{id: string, alias: string, name: string, owner: string, path: string, level: string, new: bool, root: string}|null */
    private function access(string $id, array $share, string $username): ?array
    {
        $owner = (string)$share['owner'];
        if ($owner === $username || in_array($username, $share['left'], true)) return null;
        $groups = array_map('strval', (array)($this->user($username)['groups'] ?? []));
        $levels = [];
        foreach ($share['recipients'] as $entry) {
            if ($entry['type'] === 'user') {
                if ($entry['name'] === $username) $levels[] = $entry['level'];
                continue;
            }
            $name = $entry['name'];
            if (in_array($name, $groups, true) && isset($this->accounts()['groups'][$name])) {
                $levels[] = $entry['level'];
            }
        }
        if ($levels === [] || $this->user($username) === null) return null;
        // Nobody can give more than the own account still has.
        $rights = $this->rights($owner);
        if (array_diff(['read', 'share'], $rights) !== [] && !in_array('*', $rights, true)) return null;
        $root = $this->root($owner, $share['path']);
        if ($root === null || !isset($share['identity']) || $this->identity($root) !== $share['identity']) return null;
        $writable = in_array(self::WRITE, $levels, true) && array_intersect(['*', 'write'], $rights) !== [];
        return ['id' => $id, 'alias' => self::alias($id), 'name' => basename($share['path']), 'owner' => $owner, 'path' => $share['path'],
            'level' => $writable ? self::WRITE : self::READ, 'new' => !in_array($username, $share['seen'], true), 'root' => $root];
    }

    /** @param array{root: string, owner: string, path: string, level: string} $incoming */
    public static function fileSystem(array $incoming): SharedFolderAdapter
    {
        return new SharedFolderAdapter($incoming['root'], $incoming['owner'], $incoming['path'], $incoming['level'] === self::WRITE);
    }

    /** @return list<array<string, mixed>> */
    public function ownedBy(string $owner): array
    {
        return array_values(array_map($this->ownerView(...), array_filter($this->all(), static fn(array $share): bool => $share['owner'] === $owner)));
    }

    /** @return list<array<string, mixed>> */
    public function everything(): array
    {
        return array_values(array_map(fn(array $share): array => ['owner' => $share['owner']] + $this->ownerView($share), $this->all()));
    }

    /** @return array<string, mixed> */
    public function ownerView(array $share): array
    {
        $root = $this->root($share['owner'], $share['path']);
        return ['id' => $share['id'], 'path' => $share['path'], 'created_at' => $share['created_at'], 'recipients' => $share['recipients'],
            'missing' => !isset($share['identity']) || $this->identity($root) !== $share['identity']];
    }

    public function find(string $id): ?array
    {
        return $this->all()[$id] ?? null;
    }

    public function end(string $id): void
    {
        AtomicFileStore::transaction($this->file, static function (array &$shares) use ($id): void { unset($shares[$id]); });
    }

    /** A recipient takes a folder off the own list. */
    public function leave(string $username, string $id): void
    {
        $this->note($username, [$id], 'left');
    }

    /** @param list<string> $ids */
    public function markSeen(string $username, array $ids): void
    {
        $this->note($username, $ids, 'seen');
    }

    private function note(string $username, array $ids, string $list): void
    {
        $ids = array_intersect($ids, array_map('strval', array_keys($this->incoming($username))));
        if ($ids === []) return;
        AtomicFileStore::transaction($this->file, static function (array &$shares) use ($username, $ids, $list): void {
            foreach ($ids as $id) {
                if (isset($shares[$id]) && !in_array($username, $shares[$id][$list], true)) $shares[$id][$list][] = $username;
            }
        });
    }

    /**
     * Accounts and groups to choose from. Without the name search only an exact name is confirmed.
     *
     * @return list<array{type: string, name: string}>
     */
    public function candidates(string $query, string $actor): array
    {
        $query = trim($query);
        if ($query === '') return [];
        $search = (bool)(new SettingsService())->get('share_find_accounts', true);
        $matches = static fn(string $name): bool => $search ? mb_stripos($name, $query) !== false : $name === $query;
        $state = $this->accounts();
        $found = [];
        foreach ($state['users'] as $user) {
            $name = (string)($user['username'] ?? '');
            if ($name !== $actor && empty($user['disabled']) && $matches($name)) $found[] = ['type' => 'user', 'name' => $name];
        }
        foreach (array_keys($state['groups']) as $name) if ($matches((string)$name)) $found[] = ['type' => 'group', 'name' => (string)$name];
        usort($found, static fn(array $a, array $b): int => strnatcasecmp($a['name'], $b['name']));
        return array_slice($found, 0, 10);
    }

    /** A later account with the same name must not inherit anything. */
    public function deleteUser(string $username): void
    {
        $this->forgetUser($username);
    }

    /** Group removal and grant cleanup commit as a single authorization mutation. */
    public static function removeGroupRecipients(array &$shares, string $name): void
    {
        foreach ($shares as $id => $share) {
            $kept = array_values(array_filter($share['recipients'],
                static fn(array $entry): bool => $entry['type'] !== 'group' || $entry['name'] !== $name));
            if ($kept === []) unset($shares[$id]);
            else $shares[$id]['recipients'] = $kept;
        }
    }

    private function forgetUser(string $name): void
    {
        if ($this->all() === []) return;
        AtomicFileStore::transaction($this->file, static function (array &$shares) use ($name): void {
            foreach ($shares as $id => $share) {
                $kept = array_values(array_filter($share['recipients'], static fn(array $entry): bool => $entry['type'] !== 'user' || $entry['name'] !== $name));
                if ($kept === [] || $share['owner'] === $name) { unset($shares[$id]); continue; }
                $shares[$id]['recipients'] = $kept;
                foreach (['seen', 'left'] as $list) $shares[$id][$list] = array_values(array_diff($share[$list], [$name]));
            }
        });
    }

    /** @param callable(string, string): ?string $newPath Receives owner and path */
    public function movePaths(callable $newPath): void
    {
        $changes = [];
        foreach ($this->all() as $id => $share) {
            $path = $newPath($share['owner'], $share['path']);
            // Outside the own files a folder cannot be shared; the entry then waits for it to come back.
            if ($path !== null && $path !== $share['path'] && str_starts_with($path, 'Home/')) $changes[$id] = [$share['path'], $path];
        }
        if ($changes === []) return;
        AtomicFileStore::transaction($this->file, static function (array &$shares) use ($changes): void {
            foreach ($changes as $id => [$old, $new]) if (($shares[$id]['path'] ?? null) === $old) $shares[$id]['path'] = $new;
        });
    }

    /** Replace the technical names of shared folders by owner and path, for the audit log. */
    public static function readable(string $text): string
    {
        if (!str_contains($text, self::PREFIX)) return $text;
        $shares = null;
        return (string)preg_replace_callback('/\b' . self::PREFIX . '([0-9a-f]{12})\b/', static function (array $match) use (&$shares): string {
            $share = ($shares ??= (new self())->all())[$match[1]] ?? null;
            return $share === null ? $match[0] : $share['owner'] . ':' . $share['path'];
        }, $text);
    }

    /** Revoke grants before a managed directory can be destroyed and its inode reused. */
    public function forgetDirectory(string $path): void
    {
        $identity = $this->identity($path);
        if ($identity === null || !in_array($identity, array_column($this->all(), 'identity'), true)) return;
        AtomicFileStore::transaction($this->file, static function (array &$shares) use ($identity): void {
            foreach ($shares as $id => $share) {
                if (($share['identity'] ?? null) === $identity) unset($shares[$id]);
            }
        });
    }

    /** @return array{device: int, inode: int}|null */
    private function identity(?string $path): ?array
    {
        if ($path === null) return null;
        clearstatcache(true, $path);
        $stat = @lstat($path);
        if ($stat === false || ($stat['mode'] & 0170000) !== 0040000 || $stat['ino'] === 0) return null;
        return ['device' => $stat['dev'], 'inode' => $stat['ino']];
    }

    private function root(string $owner, string $path): ?string
    {
        $user = $this->user($owner);
        if ($user === null || !str_starts_with($path, 'Home/')) return null;
        try { return VfsFactory::createLocalAdapter('Home', $user)->resolvePath(substr($path, 5)); }
        catch (\Throwable) { return null; }
    }

    /** @return array<string, mixed>|null An account that can sign in */
    private function user(string $username): ?array
    {
        foreach ($this->accounts()['users'] as $user) {
            if (($user['username'] ?? null) === $username) return ExternalAuth\ExternalState::accountAllowed($user) ? $user : null;
        }
        return null;
    }

    /** @return list<string> */
    private function rights(string $username): array
    {
        $user = $this->user($username);
        return $user === null ? [] : AuthorizationState::permissions($user, $this->accounts()['roles'], $this->accounts()['groups']);
    }

    private function accounts(): array
    {
        return $this->accounts ??= (new AuthorizationState())->snapshot();
    }
}
