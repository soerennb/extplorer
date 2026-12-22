<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Services\RememberMeService;
use App\Services\AuthenticationService;
use App\Services\DeviceTrustService;
use App\Services\LogService;
use App\Services\PublicException;
use App\Services\RemoteConnection;
use App\Services\RemoteEndpointPolicy;

class Login extends BaseController
{
    public function index()
    {
        if (session()->get('isLoggedIn')) {
            return redirect()->to(site_url('/'));
        }
        $locale = $this->preferredLoginLocale();
        $translations = $this->loginTranslations($locale);
        $remoteLoginEnabled = (new RemoteEndpointPolicy())->directLoginEnabled();
        $externalProviders = [];
        try {
            $configuration = new \App\Services\ExternalAuth\ExternalAuthConfiguration();
            foreach ($configuration->providers() as $id => $_provider) {
                $externalProviders[$id] = $configuration->provider($id)['label'];
            }
            $default = $configuration->defaultProvider();
            if ($default !== null && $this->request->getGet('local') !== '1'
                && $this->request->getGet('logged_out') !== '1' && $this->request->getGet('expired') !== '1') {
                $return = $this->request->getGet('return');
                return redirect()->to(site_url('login/external/' . $default) . '?' . http_build_query([
                    'return' => self::safeReturnPath(is_string($return) ? $return : self::defaultReturnPath()),
                ]));
            }
        } catch (\Throwable) {
            // Invalid operator SSO configuration must not lock out local recovery access.
            log_message('error', 'External authentication configuration is unavailable.');
        }

        return view('login', [
            'expired' => $this->request->getGet('expired') === '1',
            'return_to' => $this->safeReturnPath((string)($this->request->getGet('return') ?? self::defaultReturnPath())),
            'login_locale' => $locale,
            'login_t' => $translations,
            'remote_login_enabled' => $remoteLoginEnabled,
            'external_providers' => $externalProviders,
        ]);
    }

    public function auth()
    {
        $loginMessages = $this->loginTranslations($this->preferredLoginLocale());
        $throttler = \Config\Services::throttler();
        $ipKey = 'login_ip_' . hash('sha256', $this->request->getIPAddress());
        if ($throttler->check($ipKey, 5, 60) === false) {
            return redirect()->back()->with('error', $loginMessages['login_too_many_attempts']);
        }

        $modeValue = $this->request->getPost('mode');
        $usernameValue = $this->request->getPost('username');
        $passwordValue = $this->request->getPost('password');
        $mode = is_string($modeValue) ? trim($modeValue) : 'invalid';
        $username = is_string($usernameValue) ? $usernameValue : '';
        $password = is_string($passwordValue) ? $passwordValue : '';
        $rememberRequested = $this->request->getPost('remember_me') === '1';
        $returnTo = self::returnUrl((string)($this->request->getPost('return') ?? self::defaultReturnPath()));

        $usernameKey = trim((string)$username);
        // A trusted device has its own failure limit; anonymous guessing
        // against the account must not throttle its owner's browser.
        $trustedDevice = $usernameKey !== '' && (new DeviceTrustService())->isTrusted($this->request, $username);
        if ($usernameKey !== '' && !$trustedDevice) {
            $userKey = 'login_user_' . hash('sha256', strtolower($usernameKey));
            if ($throttler->check($userKey, 5, 300) === false) {
                return redirect()->back()->with('error', $loginMessages['login_too_many_attempts']);
            }
        }

        if (in_array($mode, ['ftp', 'ftps', 'sftp'], true)) {
            try {
                (new RemoteEndpointPolicy())->assertDirectLoginEnabled();
                $connection = $this->requestedConnection();
                $connection->fileSystem()->connect();
                (new AuthenticationService())->startRemoteSession(trim($username),
                    ['mode' => $connection->protocol, 'direct_login' => true] + $connection->toConfig());
                $remember = new RememberMeService();
                $response = redirect()->to($returnTo);
                $remember->forget($this->request, $response);
                return $response;
            } catch (\Throwable $e) {
                LogService::log('Remote Login Failed', '', 'Remote authentication or connection failed.');
                return redirect()->back()->with('error', $this->remoteConnectionErrorMessage($e, $loginMessages));
            }
        }

        $userModel = new UserModel();
        $user = (new AuthenticationService($userModel))->verifyPassword($this->request, $username, $password);

        if ($user) {
            // 2FA Check
            if (!empty($user['2fa_enabled'])) {
                $code = $this->request->getPost('2fa_code');
                if (!$code) {
                    return redirect()->back()->withInput()->with('2fa_required', '1');
                }

                $service = new \App\Services\TwoFactorService();
                $secret = $userModel->get2faSecret($username);

                if (!$service->verifyCode($secret, $code)) {
                     $validRecovery = $userModel->consumeRecoveryCode($username, trim((string)$code), (int)($user['auth_version'] ?? 1));
                     if ($validRecovery) {
                         $user['auth_version'] = (int)($user['auth_version'] ?? 1) + 1;
                         LogService::log('Use recovery code', '', 'Recovery code consumed', $username);
                     }

                     if (!$validRecovery) {
                         LogService::log('Login Failed', '', 'Wrong two-factor code', $username);
                         return redirect()->back()->withInput()->with('2fa_required', '1')->with('error', $loginMessages['login_invalid_2fa']);
                     }
                }
            }

            if (!(new AuthenticationService($userModel))->startLocalSession($user)) {
                return redirect()->back()->with('login_username', $username)->with('error', $loginMessages['login_invalid_credentials']);
            }

            $remember = new RememberMeService();
            $response = redirect()->to($returnTo);
            (new DeviceTrustService())->trust((string)$user['username'], $response, $this->request);
            if ($rememberRequested) {
                $remember->remember($user['username'], $response);
            } else {
                $remember->forget($this->request, $response);
            }

            return $response;
        } else {
            // An unknown name may be a password typed into the wrong field.
            $known = $userModel->getUser($username) !== null;
            LogService::log('Login Failed', '', $known ? 'Wrong password or blocked account' : 'Unknown username', $known ? $username : 'Public');
            return redirect()->back()->with('login_username', $username)->with('error', $loginMessages['login_invalid_credentials']);
        }
    }

    public function testRemote()
    {
        $loginMessages = $this->loginTranslations($this->preferredLoginLocale());
        $throttler = \Config\Services::throttler();
        $throttleKey = 'remote-test-ip-' . hash('sha256', $this->request->getIPAddress());
        if ($throttler->check($throttleKey, 5, MINUTE) === false) {
            return $this->response
                ->setStatusCode(429)
                ->setJSON([
                    'ok' => false,
                    'message' => $loginMessages['login_too_many_attempts'],
                ]);
        }

        try {
            (new RemoteEndpointPolicy())->assertDirectLoginEnabled();
            $this->requestedConnection()->fileSystem()->connect();

            return $this->response->setJSON([
                'ok' => true,
                'message' => $loginMessages['login_remote_success'],
                'csrf' => [
                    'name' => csrf_token(),
                    'hash' => csrf_hash(),
                ],
            ]);
        } catch (\Throwable $e) {
            return $this->response
                ->setStatusCode(422)
                ->setJSON([
                    'ok' => false,
                    'message' => $this->remoteConnectionErrorMessage($e, $loginMessages),
                    'csrf' => [
                        'name' => csrf_token(),
                        'hash' => csrf_hash(),
                    ],
                ]);
        }
    }

    public function logout()
    {
        $target = site_url('login');
        try {
            if ((new \App\Services\ExternalAuth\ExternalAuthConfiguration())->defaultProvider() !== null) {
                $target .= '?logged_out=1';
            }
        } catch (\Throwable) {
            // Local recovery remains available when operator configuration is broken.
        }
        $response = redirect()->to($target);
        (new AuthenticationService())->logout($this->request, $response);
        return $response;
    }

    public static function defaultReturnPath(): string
    {
        return parse_url(site_url('/'), PHP_URL_PATH) ?: '/';
    }

    /** RedirectResponse::to treats paths as application-relative; use a fixed origin for full return paths. */
    public static function returnUrl(string $returnTo): string
    {
        $parts = parse_url(base_url());
        $origin = $parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');
        return $origin . self::safeReturnPath($returnTo);
    }

    public static function safeReturnPath(string $returnTo): string
    {
        $returnTo = trim($returnTo);
        if ($returnTo === '' || $returnTo[0] !== '/') {
            return '/';
        }

        // Backslashes and control characters (browsers drop tabs and newlines
        // from URLs) could turn the path into a network-path reference.
        if (
            str_starts_with($returnTo, '//')
            || preg_match('/[\\\\\x00-\x1F\x7F]/', $returnTo)
            || preg_match('/%(?:25)*2f|%(?:25)*5c/i', (string)strtok($returnTo, '?#'))
        ) {
            return '/';
        }

        $parsed = parse_url($returnTo);
        if ($parsed === false || isset($parsed['scheme']) || isset($parsed['host'])
            || isset($parsed['user']) || isset($parsed['pass'])) {
            return '/';
        }

        return $returnTo;
    }

    private function preferredLoginLocale(): string
    {
        $i18n = config('I18n');
        $fallback = $i18n->fallbackLocale ?? 'en';
        $supported = $i18n->supportedLocales();
        $acceptLanguage = (string)$this->request->getHeaderLine('Accept-Language');

        foreach ($this->parseAcceptLanguage($acceptLanguage) as $candidate) {
            if (in_array($candidate, $supported, true)) {
                return $candidate;
            }

            $base = strtolower(strtok($candidate, '-'));
            if ($base !== '' && in_array($base, $supported, true)) {
                return $base;
            }
        }

        return in_array($fallback, $supported, true) ? $fallback : 'en';
    }

    /**
     * @return list<string>
     */
    private function parseAcceptLanguage(string $header): array
    {
        $locales = [];
        foreach (explode(',', $header) as $part) {
            $segments = array_map('trim', explode(';', $part));
            $locale = strtolower(str_replace('_', '-', $segments[0]));
            if ($locale === '' || !preg_match('/\A[a-z]{2,3}(?:-[a-z0-9]{2,8})?\z/', $locale)) {
                continue;
            }

            $quality = 1.0;
            foreach (array_slice($segments, 1) as $segment) {
                if (str_starts_with($segment, 'q=')) {
                    $quality = max(0.0, min(1.0, (float)substr($segment, 2)));
                }
            }

            $locales[] = ['locale' => $locale, 'quality' => $quality];
        }

        usort($locales, static fn(array $a, array $b): int => $b['quality'] <=> $a['quality']);
        return array_map(static fn(array $entry): string => $entry['locale'], $locales);
    }

    /**
     * @return array<string, string>
     */
    private function loginTranslations(string $locale): array
    {
        $fallbackMessages = $this->loadLocaleMessages('en');
        $messages = $locale === 'en'
            ? $fallbackMessages
            : array_merge($fallbackMessages, $this->loadLocaleMessages($locale));

        $keys = [
            'external_auth_sign_in',
            'app_name',
            'authenticator_code',
            'authenticator_code_hint',
            'login_title',
            'login_too_many_attempts',
            'login_invalid_2fa',
            'login_invalid_credentials',
            'login_welcome_back',
            'login_intro',
            'login_tag_versioned_edits',
            'login_tag_smart_sharing',
            'login_tag_mounts_webdav',
            'login_security_note',
            'login_sign_in',
            'login_subtitle',
            'login_subtitle_local',
            'username',
            'password',
            'login_connection_mode',
            'login_mode_local',
            'login_mode_ftp_hint',
            'login_remote_host',
            'login_remote_host_hint',
            'login_remote_host_placeholder',
            'login_remote_host_key_fingerprint',
            'login_remote_host_key_fingerprint_hint',
            'login_remote_port',
            'login_remote_auth_method',
            'login_remote_auth_password',
            'login_remote_auth_private_key',
            'login_remote_private_key',
            'login_remote_public_key',
            'login_remote_private_key_passphrase',
            'login_remote_tls_spki_pin',
            'login_remote_tls_spki_pin_hint',
            'test_connection',
            'login_remote_test_hint',
            'login_remote_testing',
            'login_remote_test_failed',
            'login_connection_test_failed',
            'login_remote_success',
            'login_remote_select_protocol',
            'login_remote_required',
            'login_remote_port_range',
            'login_remote_host_not_allowed',
            'login_remote_private_host',
            'login_remote_disabled',
            'login_remote_protocol_disabled',
            'login_remote_host_key_fingerprint_required',
            'login_remote_key_invalid',
            'login_remote_rejected',
            'login_remote_connect_failed',
            'login_remote_certificate_failed',
            'login_remote_test_failed_generic',
            'login_two_factor_code',
            'login_two_factor_hint',
            'remember_me',
            'remember_me_hint',
            'remember_me_local_only',
            'login_submit',
            'login_session_expired_hint',
        ];

        $translations = [];
        foreach ($keys as $key) {
            $translations[$key] = (string)($messages[$key] ?? $key);
        }

        return $translations;
    }

    /**
     * @return array<string, mixed>
     */
    private function loadLocaleMessages(string $locale): array
    {
        $path = FCPATH . 'assets/i18n/' . $locale . '.json';
        if (!is_file($path) || !is_readable($path)) {
            return [];
        }

        $raw = file_get_contents($path);
        if ($raw === false) {
            return [];
        }

        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }

    private function requestedConnection(): RemoteConnection
    {
        $fields = ['host' => 'remote_host', 'port' => 'remote_port', 'user' => 'username', 'pass' => 'password',
            'host_key_fingerprint' => 'remote_host_key_fingerprint', 'tls_spki_pin' => 'remote_tls_spki_pin', 'auth_method' => 'remote_auth_method',
            'private_key' => 'remote_private_key', 'public_key' => 'remote_public_key', 'private_key_passphrase' => 'remote_private_key_passphrase'];
        $mode = $this->request->getPost('mode');
        return RemoteConnection::fromInput(is_string($mode) ? $mode : '', array_map($this->request->getPost(...), $fields));
    }

    private function remoteConnectionErrorMessage(\Throwable $e, ?array $messages = null): string
    {
        $messages ??= $this->loginTranslations($this->preferredLoginLocale());
        return $messages[match ($e instanceof PublicException ? $e->errorKey : '') {
            'remote_protocol_required' => 'login_remote_select_protocol',
            'remote_credentials_required' => 'login_remote_required',
            'remote_port_invalid' => 'login_remote_port_range',
            'remote_not_allowlisted' => 'login_remote_host_not_allowed',
            'remote_private_target' => 'login_remote_private_host',
            'remote_login_disabled' => 'login_remote_disabled',
            'remote_protocol_disabled' => 'login_remote_protocol_disabled',
            'remote_certificate_failed' => 'login_remote_certificate_failed',
            'remote_fingerprint_required' => 'login_remote_host_key_fingerprint_required',
            'remote_key_invalid' => 'login_remote_key_invalid',
            'remote_login_rejected' => 'login_remote_rejected',
            'remote_connect_failed' => 'login_remote_connect_failed',
            default => 'login_remote_test_failed_generic',
        }];
    }
}
