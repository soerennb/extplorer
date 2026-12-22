<?php

declare(strict_types=1);

namespace App\Services;

/**
 * Lists where an account is signed in and ends those sessions. The browser session holds the id of
 * its entry; without the entry it is no longer valid.
 */
final class DeviceSessionService
{
    private const SESSION_KEY = 'device_session';
    /** Seconds between two updates of the last activity. */
    private const TOUCH_INTERVAL = 300;
    private const DEFAULTS = ['devices' => [], 'signed_out' => []];

    private string $file;

    public function __construct()
    {
        $this->file = config('Storage')->state . '/device_sessions.php';
    }

    public static function currentId(): ?string
    {
        $id = session(self::SESSION_KEY);
        return is_string($id) && $id !== '' ? $id : null;
    }

    /** Record this browser. An earlier entry of the same browser is replaced and keeps its first sign-in. */
    public function register(string $username, int $version, ?string $previous = null): void
    {
        $previous ??= self::currentId();
        $id = bin2hex(random_bytes(16));
        $recorded = $this->tryUpdate(static function (array &$state) use ($id, $username, $version, $previous): bool {
            $state += self::DEFAULTS;
            $earlier = $state['devices'][$previous ?? ''] ?? null;
            unset($state['devices'][$previous ?? '']);
            self::prune($state);
            $state['devices'][$id] = ['username' => $username, 'auth_version' => $version, 'created_at' => time(), 'remembered_until' => 0]
                + self::client();
            if (is_array($earlier) && $earlier['username'] === $username) $state['devices'][$id]['created_at'] = $earlier['created_at'];
            return true;
        });
        // Without an entry the next request tries again.
        $recorded === true ? session()->set(self::SESSION_KEY, $id) : session()->remove(self::SESSION_KEY);
    }

    /** False when the session was ended from another device. */
    public function touch(string $username, int $version): bool
    {
        $id = self::currentId();
        $state = AtomicFileStore::read($this->file, self::DEFAULTS) + self::DEFAULTS;
        if ($id === null) {
            // Signed in before the list existed.
            if ((int)session('last_activity_ts') <= (int)($state['signed_out'][$username] ?? -1)) return false;
            $this->register($username, $version);
            return true;
        }
        $entry = $state['devices'][$id] ?? null;
        if (!is_array($entry) || $entry['username'] !== $username) return false;
        if ($entry['auth_version'] === $version && $entry['last_seen_at'] > time() - self::TOUCH_INTERVAL) return true;
        return $this->tryUpdate(static function (array &$state) use ($id, $version): bool {
            if (!isset($state['devices'][$id])) return false;
            $state['devices'][$id] = ['auth_version' => $version] + self::client() + $state['devices'][$id];
            return true;
        }) ?? true;
    }

    /** The browser stays signed in until this time, even when its session has ended. */
    public function remember(int $until): void
    {
        $id = self::currentId();
        if ($id === null) return;
        $this->tryUpdate(static function (array &$state) use ($id, $until): bool {
            if (isset($state['devices'][$id])) $state['devices'][$id]['remembered_until'] = $until;
            return true;
        });
    }

    /** @return list<array<string, mixed>> The current device first, then by last activity */
    public function forUser(string $username, int $version): array
    {
        $state = AtomicFileStore::read($this->file, self::DEFAULTS) + self::DEFAULTS;
        self::prune($state);
        $items = [];
        foreach ($state['devices'] as $id => $entry) {
            // A changed password or role has already ended the sessions of an older version.
            if ($entry['username'] !== $username || $entry['auth_version'] !== $version) continue;
            $items[] = ['id' => (string)$id, 'current' => (string)$id === self::currentId(), 'user_agent' => $entry['user_agent'], 'ip' => $entry['ip'],
                'created_at' => $entry['created_at'], 'last_seen_at' => $entry['last_seen_at'], 'remembered' => $entry['remembered_until'] > time()];
        }
        usort($items, static fn(array $a, array $b): int => [$b['current'], $b['last_seen_at']] <=> [$a['current'], $a['last_seen_at']]);
        return $items;
    }

    public function end(string $username, string $id): bool
    {
        $ended = AtomicFileStore::transaction($this->file, static function (array &$state) use ($username, $id): bool {
            if (($state['devices'][$id]['username'] ?? null) !== $username) return false;
            unset($state['devices'][$id]);
            return true;
        }, self::DEFAULTS);
        if ($ended) (new RememberMeService())->revokeDevice($username, $id);
        return $ended;
    }

    /** End every session of the account except the one of this browser, if it belongs to the account. */
    public function endOthers(string $username): void
    {
        $current = self::currentId();
        AtomicFileStore::transaction($this->file, static function (array &$state) use ($username, $current): void {
            $state += self::DEFAULTS;
            self::prune($state);
            $state['devices'] = array_filter($state['devices'],
                static fn(array $entry, string|int $id): bool => $entry['username'] !== $username || (string)$id === $current, ARRAY_FILTER_USE_BOTH);
            $state['signed_out'][$username] = time();
        }, self::DEFAULTS);
        (new RememberMeService())->revokeOtherDevices($username, $current);
    }

    /** The session of this browser ends by itself, for example when signing out. */
    public function endCurrent(): void
    {
        $id = self::currentId();
        if ($id === null) return;
        session()->remove(self::SESSION_KEY);
        $this->tryUpdate(static function (array &$state) use ($id): bool {
            unset($state['devices'][$id]);
            return true;
        });
    }

    /** Null when the list cannot be written: with a full disk people must still get in to delete files. */
    private function tryUpdate(callable $change): ?bool
    {
        try {
            return AtomicFileStore::transaction($this->file, $change, self::DEFAULTS);
        } catch (\Throwable $exception) {
            log_message('error', 'The list of signed-in devices could not be updated: {message}', ['message' => $exception->getMessage()]);
            return null;
        }
    }

    /** @return array{user_agent: string, ip: string, last_seen_at: int} */
    private static function client(): array
    {
        $request = service('request');
        $agent = $request instanceof \CodeIgniter\HTTP\IncomingRequest ? $request->getHeaderLine('User-Agent') : '';
        $agent = (string)preg_replace('/[^\x20-\x7E]+/', '', $agent);
        return ['user_agent' => substr($agent, 0, 300), 'ip' => $request->getIPAddress(), 'last_seen_at' => time()];
    }

    /** @param array<string, mixed> $state */
    private static function prune(array &$state): void
    {
        $lifetime = (int)config('Session')->expiration;
        $oldest = time() - ($lifetime > 0 ? $lifetime + 2 * self::TOUCH_INTERVAL : 30 * DAY);
        $state['devices'] = array_filter($state['devices'],
            static fn(array $entry): bool => $entry['last_seen_at'] > $oldest || $entry['remembered_until'] > time());
        $state['signed_out'] = array_filter($state['signed_out'], static fn(int $time): bool => $time > $oldest);
    }
}
