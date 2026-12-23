<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Services\AuthenticationService;
use App\Services\DeviceSessionService;
use App\Services\BookmarkService;
use App\Services\FolderLabelService;
use App\Services\LogService;
use App\Services\PasswordPolicy;
use App\Services\SessionAccount;
use App\Services\StepUpAuthenticationService;
use App\Services\WebDavCredentialService;

class ProfileController extends BaseController
{
    use ApiResponseTrait;
    use StepUpTrait;
    use JsonInputTrait;

    private function externalSecurityDenied()
    {
        $user = (new UserModel())->getUser((string)SessionAccount::localUsername());
        return ($user['auth_source'] ?? 'local') === 'external'
            ? $this->fail(lang('ExternalAuth.managed'), 403, 'external_account_managed') : null;
    }

    private function webDavSecurityDenied()
    {
        $user = (new UserModel())->getUser((string)SessionAccount::localUsername());
        if (($user['auth_source'] ?? 'local') !== 'external') return null;
        return \App\Services\ExternalAuth\ExternalWebDavPolicy::forUser($user)['enabled']
            ? null : $this->fail(lang('ExternalAuth.webdav_disabled'), 403, 'external_webdav_disabled');
    }

    public function folderLabels()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $labels = (new FolderLabelService())->forUser($username);
        $this->response->setHeader('Cache-Control', 'no-store');
        // `stored` lets the browser hand over labels it kept before they were synchronized.
        return $this->respond(['stored' => $labels !== null, 'labels' => (object)($labels ?? [])]);
    }

    public function updateFolderLabels()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $json = $this->request->getJSON(true);
        if (!is_array($json) || !is_array($json['labels'] ?? null)) return $this->fail('Invalid value for: labels', 422);
        try {
            $labels = (new FolderLabelService())->update($username, $json['labels']);
        } catch (\RuntimeException | \InvalidArgumentException $exception) {
            return $this->failWith($exception, 422);
        }
        return $this->respond(['stored' => true, 'labels' => (object)$labels]);
    }

    public function bookmarks()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $this->response->setHeader('Cache-Control', 'no-store');
        return $this->respondBookmarks((new BookmarkService())->forUser($username));
    }

    public function updateBookmarks()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $json = $this->request->getJSON(true);
        if (!is_array($json) || !is_array($json['bookmarks'] ?? null)) return $this->fail('Invalid value for: bookmarks', 422);
        try {
            return $this->respondBookmarks((new BookmarkService())->update($username, $json['bookmarks']));
        } catch (\RuntimeException | \InvalidArgumentException $exception) {
            return $this->failWith($exception, 422);
        }
    }

    /** @param array<string, string>|null $bookmarks null until the account has stored bookmarks */
    private function respondBookmarks(?array $bookmarks)
    {
        $items = [];
        // A list keeps the order in the browser, also for names that are numbers.
        foreach (array_reverse($bookmarks ?? [], true) as $path => $type) $items[] = ['path' => (string)$path, 'type' => $type];
        return $this->respond(['stored' => $bookmarks !== null, 'items' => $items]);
    }

    /** Where the account is signed in. */
    public function sessions()
    {
        $username = SessionAccount::localUsername();
        $user = $username === null ? null : (new UserModel())->getUser($username);
        if ($user === null) return $this->failForbidden('Not logged in');
        $this->response->setHeader('Cache-Control', 'no-store');
        return $this->respond(['items' => (new DeviceSessionService())->forUser($username, (int)($user['auth_version'] ?? 1))]);
    }

    public function endSession(string $id)
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        if ($id === DeviceSessionService::currentId()) return $this->fail('Sign out to end the current session.', 409, 'current_session');
        if (!(new DeviceSessionService())->end($username, $id)) return $this->failNotFound('Session not found');
        LogService::log('End Session');
        return $this->respond(['status' => 'success']);
    }

    public function endOtherSessions()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        (new DeviceSessionService())->endOthers($username);
        LogService::log('End Other Sessions');
        return $this->respond(['status' => 'success']);
    }

    public function webDavCredentials()
    {
        if (($managed = $this->webDavSecurityDenied()) !== null) return $managed;
        $username = (string)SessionAccount::localUsername();
        if ($username === '') return $this->failForbidden('Not logged in');
        $this->response->setHeader('Cache-Control', 'no-store');
        return $this->respond(['items' => (new WebDavCredentialService())->listForUser($username)]);
    }

    public function createWebDavCredential()
    {
        if (($managed = $this->webDavSecurityDenied()) !== null) return $managed;
        if (($stepUp = $this->requireStepUp('webdav-credential.create')) !== true) return $stepUp;
        $username = (string)SessionAccount::localUsername();
        $json = $this->request->getJSON(true);
        try {
            $created = (new WebDavCredentialService())->create($username, (string)($json['label'] ?? ''));
            LogService::log('Create WebDAV credential', $created['credential']['label']);
            $this->response->setHeader('Cache-Control', 'no-store');
            return $this->respondCreated($created);
        } catch (\InvalidArgumentException $exception) {
            return $this->failWith($exception, 422);
        } catch (\RuntimeException $exception) {
            return $this->failWith($exception, 409);
        }
    }

    public function deleteWebDavCredential(?string $id = null)
    {
        if (($managed = $this->webDavSecurityDenied()) !== null) return $managed;
        if (($stepUp = $this->requireStepUp('webdav-credential.delete')) !== true) return $stepUp;
        if (!is_string($id) || preg_match('/\A[a-f0-9]{32}\z/', $id) !== 1) return $this->failNotFound();
        $username = (string)SessionAccount::localUsername();
        $credentials = new WebDavCredentialService();
        $label = array_column($credentials->listForUser($username), 'label', 'id')[$id] ?? $id;
        if (!$credentials->delete($username, $id)) return $this->failNotFound();
        LogService::log('Delete WebDAV credential', $label);
        return $this->respondDeleted(['status' => 'success']);
    }

    private function uploadLimits(): array
    {
        return [
            'upload_max_file_mb' => (int)(new \App\Services\SettingsService())->get('upload_max_file_mb', 0),
            'php_upload_max_filesize' => (string)ini_get('upload_max_filesize'),
            'php_post_max_size' => (string)ini_get('post_max_size'),
        ];
    }

    public function getDetails()
    {
        if (!SessionAccount::isLocal()) {
            // A direct remote login has no local profile. The upload dialog
            // still needs the application-wide filename policy.
            return $this->respond([
                'username' => (string)session('username'),
                'connection_mode' => SessionAccount::connectionMode(),
                '2fa_enabled' => false,
                'allowed_extensions' => '',
                'blocked_extensions' => '',
                'system_blocklist' => ['php', 'php3', 'php4', 'php5', 'phtml', 'phar', 'pl', 'py', 'rb', 'cgi', 'exe', 'sh', 'bat', 'cmd', 'htaccess', 'htpasswd'],
            ] + $this->uploadLimits());
        }

        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');

        $userModel = new UserModel();
        $user = $userModel->getUser($username);

        if (!$user) return $this->failNotFound('User not found');

        // Filter sensitive data
        return $this->respond([
            'username' => $user['username'],
            'role' => $user['role'],
            'auth_source' => $user['auth_source'] ?? 'local',
            'display_name' => $user['display_name'] ?? $user['username'],
            'webdav_enabled' => (new \App\Services\SettingsService())->get('webdav_enabled', true)
                && \App\Services\ExternalAuth\ExternalWebDavPolicy::forUser($user)['enabled'],
            'webdav_username' => $user['username'],
            'email' => $user['email'],
            'home_dir' => $user['home_dir'],
            '2fa_enabled' => $user['2fa_enabled'] ?? false,
            'recovery_codes_left' => empty($user['2fa_enabled']) ? 0 : count($userModel->getRecoveryCodes($username)),
            'allowed_extensions' => $user['allowed_extensions'] ?? '',
            'blocked_extensions' => $user['blocked_extensions'] ?? '',
            'system_blocklist' => ['php', 'php3', 'php4', 'php5', 'phtml', 'phar', 'pl', 'py', 'rb', 'cgi', 'exe', 'sh', 'bat', 'cmd', 'htaccess', 'htpasswd']
        ] + $this->uploadLimits());
    }

    public function setup2fa()
    {
        if (($managed = $this->externalSecurityDenied()) !== null) return $managed;
        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');
        // Asked first, so that the code of the new device does not run out meanwhile.
        if (($stepUp = $this->requireStepUp('two-factor.enable')) !== true) return $stepUp;

        $service = new \App\Services\TwoFactorService();
        $secret = $service->generateSecret();
        $qr = $service->getQrCodeUrl($username, $secret);
        session()->set('pending_2fa', [
            'secret' => $secret,
            'expires_at' => time() + 300,
        ]);

        return $this->respond([
            'secret' => $secret,
            'uri' => $service->provisioningUri($username, $secret),
            'qr' => $qr
        ]);
    }

    public function enable2fa()
    {
        if (($managed = $this->externalSecurityDenied()) !== null) return $managed;
        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');
        // Enrollment replaces the second factor and revokes other credentials;
        // a hijacked session must not be able to lock the owner out.
        if (($stepUp = $this->requireStepUp('two-factor.enable')) !== true) return $stepUp;

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['code'])) !== null) return $invalid;
        $code = trim((string)($json->code ?? ''));
        $pending = session('pending_2fa');
        $secret = is_array($pending) && (int)($pending['expires_at'] ?? 0) > time()
            ? (string)($pending['secret'] ?? '')
            : '';

        if (!$secret || !$code) return $this->fail('Two-factor setup expired. Start setup again.');

        $service = new \App\Services\TwoFactorService();
        if ($service->verifyCode($secret, $code)) {
            $userModel = new UserModel();
            $recoveryCodes = $service->generateRecoveryCodes();

            if (!$userModel->updateUser($username, [
                '2fa_secret' => $secret,
                '2fa_enabled' => true,
                'recovery_codes' => $recoveryCodes
            ])) {
                return $this->fail('Failed to enable two-factor authentication');
            }

            session()->remove('pending_2fa');
            $updatedUser = $userModel->getUser($username);
            if ($updatedUser) {
                session()->set('auth_version', (int)$updatedUser['auth_version']);
            }
            StepUpAuthenticationService::clearGrant();
            (new AuthenticationService($userModel))->revokeUserTokens($username);
            (new WebDavCredentialService())->revokeUser($username);
            LogService::log('Enable 2FA', '', 'Authenticator enrollment completed');

            return $this->respond([
                'status' => 'success',
                'recovery_codes' => $recoveryCodes
            ]);
        }

        return $this->fail('Invalid verification code');
    }

    /** Replaces the unused recovery codes. */
    public function renewRecoveryCodes()
    {
        if (($managed = $this->externalSecurityDenied()) !== null) return $managed;
        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');
        if (($stepUp = $this->requireStepUp('two-factor.recovery-codes')) !== true) return $stepUp;

        $userModel = new UserModel();
        if (empty($userModel->getUser($username)['2fa_enabled'])) return $this->fail('Two-factor authentication is not enabled');
        $codes = (new \App\Services\TwoFactorService())->generateRecoveryCodes();
        if (!$userModel->updateUser($username, ['recovery_codes' => $codes])) return $this->fail('Failed to save the recovery codes');
        session()->set('auth_version', (int)$userModel->getUser($username)['auth_version']);
        StepUpAuthenticationService::clearGrant();
        (new AuthenticationService($userModel))->revokeUserTokens($username);
        LogService::log('Renew recovery codes');

        return $this->respond(['status' => 'success', 'recovery_codes' => $codes]);
    }

    public function disable2fa()
    {
        if (($managed = $this->externalSecurityDenied()) !== null) return $managed;
        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');

        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['password', 'code'])) !== null) return $invalid;
        $password = (string)($json->password ?? '');
        $code = trim((string)($json->code ?? ''));

        if ($password === '' && $code === '') {
            return $this->fail('Password or authenticator code is required', 400, 'credentials_required');
        }

        $userModel = new UserModel();
        $reauthenticated = false;

        if ($password !== '') {
            $reauthenticated = (bool)(new AuthenticationService($userModel))->verifyPassword($this->request, $username, $password);
        }

        if (!$reauthenticated && $code !== '') {
            $secret = $userModel->get2faSecret($username);
            if (!$secret) {
                return $this->fail('Two-factor authentication is not enabled');
            }
            $service = new \App\Services\TwoFactorService();
            $reauthenticated = $service->verifyCode($secret, $code);
        }

        if (!$reauthenticated) {
            return $this->fail('Re-authentication failed');
        }

        if (!$userModel->updateUser($username, [
            '2fa_secret' => null,
            '2fa_enabled' => false,
            'recovery_codes' => []
        ])) {
            return $this->fail('Failed to disable two-factor authentication');
        }

        $updatedUser = $userModel->getUser($username);
        if ($updatedUser) {
            session()->set('auth_version', (int)$updatedUser['auth_version']);
        }
        StepUpAuthenticationService::clearGrant();
        (new AuthenticationService($userModel))->revokeUserTokens($username);
        (new WebDavCredentialService())->revokeUser($username);
        LogService::log('Disable 2FA', '', 'Authenticator enrollment removed');

        return $this->respond(['status' => 'success']);
    }

    /** Address for replies to sent files and for notifications. It is not used to sign in. */
    public function updateEmail()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $json = $this->request->getJSON(true);
        $email = is_array($json) ? UserModel::normalizeEmail($json['email'] ?? null) : null;
        if ($email === null) return $this->fail('Please enter a valid email address.', 400, 'email_invalid');
        if (!(new UserModel())->updateUser($username, ['email' => $email])) return $this->failNotFound('User not found');
        LogService::log('Update Email', $username);
        return $this->respond(['status' => 'success', 'email' => $email]);
    }

    /** Language of the interface on every device. */
    public function updateLocale()
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->failForbidden('Not logged in');
        $json = $this->request->getJSON(true);
        $locale = is_array($json) ? $json['locale'] ?? null : null;
        if (!in_array($locale, config('I18n')->supportedLocales(), true)) return $this->fail('Invalid value for: locale', 422);
        if (!(new UserModel())->updateUser($username, ['locale' => $locale])) return $this->failNotFound('User not found');
        return $this->respond(['status' => 'success', 'locale' => $locale]);
    }

    public function updatePassword()
    {
        if (($managed = $this->externalSecurityDenied()) !== null) return $managed;
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['password', 'old_password'])) !== null) return $invalid;
        $password = $json->password ?? '';
        $oldPassword = $json->old_password ?? '';

        if (!$password) return $this->fail('Password required', 400, 'credentials_required');
        if (!$oldPassword) return $this->fail('Current password required', 400, 'credentials_required');

        $passwordError = PasswordPolicy::validate((string)$password);
        if ($passwordError !== null) {
            return $this->fail($passwordError, 400, 'password_policy');
        }

        $username = SessionAccount::localUsername();
        if (!$username) return $this->failForbidden('Not logged in');

        $userModel = new UserModel();
        if (!(new AuthenticationService($userModel))->verifyPassword($this->request, $username, $oldPassword)) {
            return $this->fail('Current password is incorrect', 400, 'current_password_incorrect');
        }
        if (hash_equals((string)$oldPassword, (string)$password)) {
            return $this->fail('The new password must differ from the current one.', 400, 'password_unchanged');
        }
        if ($userModel->updateUser($username, [
            'password' => $password,
            'must_change_password' => false,
        ])) {
            $updatedUser = $userModel->getUser($username);
            if ($updatedUser) {
                session()->set('auth_version', (int)$updatedUser['auth_version']);
            }
            StepUpAuthenticationService::clearGrant();
            (new AuthenticationService($userModel))->revokeUserTokens($username);
            (new WebDavCredentialService())->revokeUser($username);
            LogService::log('Change password', '', 'Password changed');
            if (session('force_password_change')) {
                session()->remove('force_password_change');
            }
            return $this->respond(['status' => 'success']);
        } else {
            return $this->fail('Failed to update password');
        }
    }
}
