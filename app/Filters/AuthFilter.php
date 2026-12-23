<?php

namespace App\Filters;

use App\Services\SettingsService;
use App\Services\DeviceSessionService;
use App\Services\RememberMeService;
use App\Services\RemoteEndpointPolicy;
use App\Services\SessionAccount;
use App\Services\StepUpAuthenticationService;
use App\Models\UserModel;
use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\IncomingRequest;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Config\Services;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        if (\App\Services\ExternalAuth\ExternalEventRoutes::matches($request)) return null;
        if (!session()->get('isLoggedIn')) {
            $remember = new RememberMeService();
            if ($remember->restore($request, Services::response())) {
                if ((bool)session('force_password_change') && !$this->isPasswordChangeRoute($request)) {
                    return $this->handlePasswordChangeRequired($request);
                }
                return null;
            }

            return $this->handleExpiredSession($request, false);
        }

        if (!$this->isCurrentSessionValid()) {
            $this->terminateSession($request);
            return $this->handleExpiredSession($request, true);
        }

        $settingsService = new SettingsService();
        $timeoutMinutes = (int)$settingsService->get('session_idle_timeout_minutes', 0);
        $now = time();
        $lastActivity = (int)(session('last_activity_ts') ?? 0);
        $timeoutSeconds = $timeoutMinutes * 60;

        if ($timeoutMinutes > 0 && $lastActivity > 0 && ($now - $lastActivity) > $timeoutSeconds) {
            $this->terminateSession($request);
            return $this->handleExpiredSession($request, true);
        }

        if ((bool)session('force_password_change') && !$this->isPasswordChangeRoute($request)) {
            return $this->handlePasswordChangeRequired($request);
        }

        if (!SessionAccount::isLocal() && !$this->isRemoteSessionRoute($request)) {
            return $this->handleRemoteSessionUnsupported();
        }

        $this->touchLastActivity();
        return null;
    }

    /**
     * Direct remote logins only operate on the remote filesystem. Every other
     * route addresses local account state and is denied by default.
     */
    private function isRemoteSessionRoute(RequestInterface $request): bool
    {
        $path = $this->routePath($request);
        if (in_array($path, ['', 'logout', 'api/profile/details'], true)) {
            return true;
        }

        $fileRoutes = ['ls', 'content', 'save', 'rm', 'mkdir', 'mv', 'cp', 'upload', 'upload_chunk',
            'download', 'download/selection', 'search', 'dirsize', 'archive', 'extract', 'chmod'];
        if (preg_match('#\Aapi/(?:' . implode('|', array_map('preg_quote', $fileRoutes)) . ')\z#', $path) === 1) {
            return true;
        }

        return preg_match('#\Aapi/upload/session(?:/[^/]+(?:/complete|/chunk/\d+)?)?\z#', $path) === 1;
    }

    private function handleRemoteSessionUnsupported()
    {
        return Services::response()
            ->setStatusCode(403)
            ->setHeader('X-CSRF-HASH', csrf_hash())
            ->setJSON([
                'status' => 'error',
                'code' => 'remote_session_unsupported',
                'message' => lang('Remote.session_unsupported'),
            ]);
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        return null;
    }

    private function touchLastActivity(): void
    {
        session()->set('last_activity_ts', time());
    }

    private function isCurrentSessionValid(): bool
    {
        $connection = session('connection');
        if (($connection['mode'] ?? 'local') !== 'local') {
            try {
                if (!empty($connection['direct_login'])) {
                    (new RemoteEndpointPolicy())->assertDirectLoginEnabled();
                }
                (new RemoteEndpointPolicy())->authorize(
                    (string)$connection['mode'],
                    (string)($connection['host'] ?? ''),
                    (int)($connection['port'] ?? 0),
                    (string)($connection['host_key_fingerprint'] ?? '')
                );
                return true;
            } catch (\Throwable $exception) {
                log_message('warning', 'Remote session rejected by current endpoint policy: {message}', [
                    'message' => $exception->getMessage(),
                ]);
                return false;
            }
        }

        $username = (string)session('username');
        if ($username === '') {
            return false;
        }

        $user = (new UserModel())->getUser($username);
        if (!$user || !empty($user['disabled'])) {
            return false;
        }

        if (($user['auth_source'] ?? 'local') === 'external' || session('external_auth') !== null) {
            if (($user['auth_source'] ?? '') !== 'external' || !\App\Services\ExternalAuth\ExternalSessionPolicy::isValid($user)) return false;
        }

        $sessionVersion = (int)session('auth_version');
        $currentVersion = (int)($user['auth_version'] ?? 1);
        if ($sessionVersion <= 0) {
            session()->set('auth_version', $currentVersion);
            $sessionVersion = $currentVersion;
        }

        // Sessions from before the permission `share` existed do not contain it yet.
        $permissions = (array)(session('permissions') ?? []);
        if (in_array('read', $permissions, true) && array_intersect(['*', 'share'], $permissions) === [] && $sessionVersion === $currentVersion) {
            session()->set('permissions', (new UserModel())->getPermissions($username));
        }

        return $sessionVersion === $currentVersion && (new DeviceSessionService())->touch($username, $currentVersion);
    }

    private function terminateSession(RequestInterface $request): void
    {
        $remember = new RememberMeService();
        $remember->forget($request, Services::response());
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
            'external_auth',
            'external_auth_transactions',
        ]);
        session()->destroy();
    }

    private function handleExpiredSession(RequestInterface $request, bool $expired)
    {
        $path = '';
        $query = '';
        if ($request instanceof IncomingRequest) {
            $uri = $request->getUri();
            $path = trim($uri->getPath(), '/');
            $query = $uri->getQuery();
        }

        if (str_starts_with($this->routePath($request), 'api/') || $this->expectsJson($request)) {
            $response = Services::response();
            $response->setStatusCode(401);
            $response->setJSON([
                'status' => 'error',
                'code' => $expired ? 'session_expired' : 'auth_required',
                'message' => $expired ? 'Session expired due to inactivity.' : 'Authentication required.',
                'login_url' => $this->loginUrl($expired, $this->returnPath($path, $query)),
                'return_url' => $this->returnPath($path, $query),
            ]);
            return $response;
        }

        return redirect()->to($this->loginUrl($expired, $this->returnPath($path, $query)));
    }

    private function expectsJson(RequestInterface $request): bool
    {
        if (!$request instanceof IncomingRequest) {
            return false;
        }

        $requestedWith = strtolower((string)$request->getHeaderLine('X-Requested-With'));
        if ($requestedWith === 'xmlhttprequest') {
            return true;
        }

        $accept = strtolower((string)$request->getHeaderLine('Accept'));
        return str_contains($accept, 'application/json') || str_contains($accept, 'text/json');
    }

    private function isPasswordChangeRoute(RequestInterface $request): bool
    {
        $path = $this->routePath($request);
        return $path === ''
            || $path === 'api/profile/details'
            || $path === 'api/profile/password'
            || $path === 'logout';
    }

    private function handlePasswordChangeRequired(RequestInterface $request)
    {
        if ($this->expectsJson($request) || str_starts_with($this->routePath($request), 'api/')) {
            return Services::response()
                ->setStatusCode(403)
                ->setJSON([
                    'status' => 'error',
                    'code' => 'password_change_required',
                    'message' => 'Password change is required before continuing.',
                    'message_key' => 'password_change_required_api',
                ]);
        }

        return redirect()->to(site_url('/?password_change_required=1'));
    }

    private function returnPath(string $path, string $query = ''): string
    {
        $return = '/' . ltrim($path, '/');
        if ($return === '/') {
            return '/';
        }

        return $query !== '' ? $return . '?' . $query : $return;
    }

    private function routePath(RequestInterface $request): string
    {
        return $request instanceof IncomingRequest ? trim($request->getPath(), '/') : '';
    }

    private function loginUrl(bool $expired, string $returnPath): string
    {
        $params = ['return' => $returnPath];
        if ($expired) {
            $params['expired'] = '1';
        }

        return site_url('login') . '?' . http_build_query($params);
    }
}
