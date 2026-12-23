<?php

namespace App\Services;

use App\Models\UserModel;

/**
 * Remembers for a few minutes that the password of a sign-in was correct, so that
 * the code can be entered in a step of its own. The password itself is never kept.
 */
final class SecondFactorStep
{
    private const KEY = 'login_second_step';
    private const LIFETIME = 300;
    private const MAX_ATTEMPTS = 5;

    public static function start(array $user, bool $remember, string $returnTo): void
    {
        session()->regenerate(true);
        session()->set(self::KEY, [
            'username' => (string)$user['username'],
            'auth_version' => (int)($user['auth_version'] ?? 1),
            'fingerprint' => self::fingerprint($user),
            'remember' => $remember,
            'return' => $returnTo,
            'attempts' => 0,
            'expires_at' => time() + self::LIFETIME,
        ]);
    }

    /** @return array{user: array, remember: bool, return: string}|null Null when there is no step or the account changed since. */
    public static function current(?UserModel $users = null): ?array
    {
        $step = session(self::KEY);
        if (!is_array($step)) return null;
        $user = $step['expires_at'] > time() ? ($users ?? new UserModel())->getUser($step['username']) : null;
        if ($user === null || !empty($user['disabled']) || empty($user['2fa_enabled'])
            || (int)($user['auth_version'] ?? 1) !== $step['auth_version']
            || !hash_equals($step['fingerprint'], self::fingerprint($user))) {
            self::clear();
            return null;
        }
        return ['user' => $user, 'remember' => $step['remember'], 'return' => $step['return']];
    }

    /** Whether another code may be tried without entering the password again. */
    public static function recordFailure(): bool
    {
        $step = session(self::KEY);
        if (!is_array($step) || ++$step['attempts'] >= self::MAX_ATTEMPTS) {
            self::clear();
            return false;
        }
        session()->set(self::KEY, $step);
        return true;
    }

    public static function clear(): void
    {
        session()->remove(self::KEY);
    }

    private static function fingerprint(array $user): string
    {
        return hash('sha256', (string)($user['password_hash'] ?? ''));
    }
}
