<?php

namespace App\Services;

use App\Models\UserModel;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

/**
 * Owns the session shape and the account-level token revocation boundary.
 */
final class AuthenticationService
{
    public function __construct(private ?UserModel $userModel = null)
    {
        $this->userModel ??= new UserModel();
    }

    /**
     * Verify a local password. A device that previously completed a login
     * for this account is limited by its own failure counter instead of the
     * account-wide lock that anonymous guessing can trigger.
     */
    public function verifyPassword(?RequestInterface $request, string $username, string $password, ?DeviceTrustService $devices = null): ?array
    {
        $devices ??= new DeviceTrustService();
        $trusted = $devices->isTrusted($request, $username);
        $user = $this->userModel->verifyUser($username, $password, $trusted);
        if ($trusted) {
            $user === null ? $devices->recordFailure($request, $username) : $devices->recordSuccess($request, $username);
        }

        return $user;
    }

    public function startLocalSession(array $user, bool $remembered = false, ?string $device = null): bool
    {
        if (($user['auth_source'] ?? 'local') !== 'local') return false;
        return $this->startAccountSession($user, $remembered, $device);
    }

    public function startExternalSession(array $user, string $provider, string $fingerprint, int $ttl,
        ?\App\Services\ExternalAuth\ProviderSession $providerSession = null, ?int $cursor = null): bool
    {
        if (($user['auth_source'] ?? '') !== 'external' || ($user['external_identity']['provider'] ?? null) !== $provider) return false;
        $registration = (new \App\Services\ExternalAuth\ExternalSessionRegistry())->register($user, $fingerprint, $ttl, $providerSession, $cursor);
        if (!$this->startAccountSession($user, false)) return false;
        session()->set('external_auth', [
            'registration' => $registration,
            'provider' => $provider, 'fingerprint' => $fingerprint,
            'identity' => $user['external_identity'], 'expires_at' => time() + $ttl,
        ]);
        return true;
    }

    private function startAccountSession(array $user, bool $remembered, ?string $device = null): bool
    {
        $snapshot = $this->userModel->authorizationSnapshot((string)$user['username']);
        $current = $snapshot['user'] ?? null;
        if ($current === null || !empty($current['disabled'])
            || (int)($current['auth_version'] ?? 1) !== (int)($user['auth_version'] ?? 1)
            || ($current['password_hash'] ?? null) !== ($user['password_hash'] ?? null)) return false;
        $user = $current;
        StepUpAuthenticationService::clearGrant();
        session()->remove(['external_auth', 'external_auth_transactions']);
        SecondFactorStep::clear();
        session()->regenerate();
        session()->set([
            'isLoggedIn' => true,
            'username' => (string)$user['username'],
            'role' => (string)($user['role'] ?? 'user'),
            'home_dir' => (string)($user['home_dir'] ?? '/'),
            'allowed_extensions' => (string)($user['allowed_extensions'] ?? ''),
            'blocked_extensions' => (string)($user['blocked_extensions'] ?? ''),
            'permissions' => $snapshot['permissions'],
            'connection' => ['mode' => 'local'],
            'force_password_change' => !empty($user['must_change_password']),
            'auth_version' => max(1, (int)($user['auth_version'] ?? 1)),
            'remembered_login' => $remembered,
            'last_activity_ts' => time(),
        ]);
        (new DeviceSessionService())->register((string)$user['username'], max(1, (int)($user['auth_version'] ?? 1)), $device);
        LogService::log('Login', '', $remembered ? 'Remembered device' : '', (string)$user['username']);
        return true;
    }

    /**
     * Keep this session after its user has changed the own account, role or group, and give it the new rights.
     * Every other session of the account has ended with the change.
     *
     * @return bool False when the session ends as well: the account is blocked, belongs to a provider, or somebody else
     *              changed it at the same time
     */
    public function continueAfterOwnChange(RequestInterface $request): bool
    {
        $username = SessionAccount::localUsername();
        $before = (int)session('auth_version');
        if ($username === null || $before < 1 || SessionAccount::isExternal()) return false;
        $snapshot = $this->userModel->authorizationSnapshot($username);
        $user = $snapshot['user'] ?? null;
        if ($user === null || !empty($user['disabled']) || ($user['auth_source'] ?? 'local') !== 'local'
            || (int)($user['auth_version'] ?? 1) !== $before + 1) return false;
        session()->set([
            'role' => (string)($user['role'] ?? 'user'),
            'home_dir' => (string)($user['home_dir'] ?? '/'),
            'allowed_extensions' => (string)($user['allowed_extensions'] ?? ''),
            'blocked_extensions' => (string)($user['blocked_extensions'] ?? ''),
            'permissions' => $snapshot['permissions'],
            'auth_version' => $before + 1,
        ]);
        // The confirmation belonged to the rights before.
        StepUpAuthenticationService::clearGrant();
        (new DeviceSessionService())->touch($username, $before + 1);
        (new RememberMeService($this->userModel))->keepCurrent($request, $username, $before, $before + 1);
        return true;
    }

    public function startRemoteSession(string $username, array $connection): void
    {
        StepUpAuthenticationService::clearGrant();
        session()->remove(['external_auth', 'external_auth_transactions']);
        SecondFactorStep::clear();
        session()->regenerate();
        (new DeviceSessionService())->endCurrent();
        session()->set([
            'isLoggedIn' => true,
            'username' => $username,
            'role' => 'user',
            'home_dir' => '/',
            'allowed_extensions' => '',
            'blocked_extensions' => '',
            'auth_version' => 0,
            'force_password_change' => false,
            'permissions' => ['read', 'write', 'upload', 'delete', 'rename', 'chmod', 'share'],
            'connection' => $connection,
            'remembered_login' => false,
            'last_activity_ts' => time(),
        ]);
        LogService::log('Login', '', 'Remote connection', $username);
    }

    public function revokeUserTokens(string $username): void
    {
        (new RememberMeService($this->userModel))->revokeUser($username);
    }

    /** Turn off two-factor sign-in without its codes. Every session of the account ends. */
    public function resetTwoFactor(string $username, ?string $actor = null): void
    {
        $reset = $this->userModel->updateUser($username, ['2fa_secret' => null, '2fa_enabled' => false, 'recovery_codes' => []], $actor);
        if (!$reset) throw new \RuntimeException('User not found');
        $this->revokeUserTokens($username);
        (new WebDavCredentialService())->revokeUser($username);
    }

    public function logout(RequestInterface $request, ResponseInterface $response): void
    {
        if (session('isLoggedIn')) LogService::log('Logout');
        \App\Services\ExternalAuth\ExternalSessionRegistry::revokeCurrent();
        (new RememberMeService($this->userModel))->forget($request, $response);
        (new DeviceSessionService())->endCurrent();
        StepUpAuthenticationService::clearGrant();
        session()->remove([
            'isLoggedIn',
            'username',
            'role',
            'home_dir',
            'permissions',
            'connection',
            'auth_version',
            'force_password_change',
            'remembered_login',
            'last_activity_ts',
        ]);
        session()->destroy();
    }
}
