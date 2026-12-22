<?php

namespace App\Controllers;

use App\Services\BundleTranslations;
use App\Services\InstallStateService;
use App\Services\LogService;
use App\Services\RequestLocale;
use Config\Services;
use Throwable;

class Install extends BaseController
{
    public const MIN_PHP = '8.2.0';
    private const REQUIRED_EXTENSIONS = ['intl', 'mbstring', 'json'];
    /** SHA-256 of a token that was correct while another field was not. */
    private const ACCEPTED_TOKEN = 'install_token_hash';

    private function noStore(): void
    {
        $this->response
            ->setHeader('Cache-Control', 'no-store, no-cache, must-revalidate')
            ->setHeader('Pragma', 'no-cache');
    }

    /** @return list<array{label: string, ok: bool, optional: bool, hint: string}> */
    private function getChecks(BundleTranslations $texts): array
    {
        $checks = [
            ['label' => $texts->get('install_check_php', ['version' => PHP_VERSION]), 'ok' => version_compare(PHP_VERSION, self::MIN_PHP, '>='),
                'optional' => false, 'hint' => $texts->get('install_check_php_hint', ['version' => '8.2'])],
            ['label' => $texts->get('install_check_writable'), 'ok' => is_writable(config('Storage')->root),
                'optional' => false, 'hint' => $texts->get('install_check_writable_hint')],
        ];
        foreach ([...self::REQUIRED_EXTENSIONS, 'gd'] as $extension) {
            $optional = !in_array($extension, self::REQUIRED_EXTENSIONS, true);
            $checks[] = ['label' => $texts->get('install_check_extension', ['name' => $extension]), 'ok' => extension_loaded($extension),
                'optional' => $optional, 'hint' => $texts->get($optional ? 'install_check_gd_hint' : 'install_check_extension_hint')];
        }
        return $checks;
    }

    /** @param list<array{label: string, ok: bool, optional: bool, hint: string}> $checks */
    private function checksReady(array $checks): bool
    {
        return array_filter($checks, static fn(array $check): bool => !$check['ok'] && !$check['optional']) === [];
    }

    private function texts(): BundleTranslations
    {
        return new BundleTranslations(RequestLocale::preferred($this->request));
    }

    private function unavailable(string $key): string
    {
        $texts = $this->texts();
        return view('install/error', ['texts' => $texts, 'error' => $texts->get($key)]);
    }

    private function form(InstallStateService $state, string $username, ?string $errorKey = null, ?string $errorField = null): string
    {
        $texts = $this->texts();
        $checks = $this->getChecks($texts);
        return view('install/index', [
            'texts' => $texts,
            'checks' => $checks,
            'claimTokenPath' => $state->publicTokenPath(),
            'tokenAccepted' => $state->tokenWithHash((string)session(self::ACCEPTED_TOKEN)) !== '',
            'formReady' => $this->checksReady($checks),
            'username' => $username,
            'error' => $errorKey === null ? '' : $texts->get($errorKey),
            'errorField' => $errorField,
        ]);
    }

    public function index()
    {
        $this->noStore();
        $state = new InstallStateService();

        try {
            $status = $state->status();
        } catch (Throwable $exception) {
            log_message('critical', 'Unable to load installation state: {message}', [
                'message' => $exception->getMessage(),
            ]);
            return $this->unavailable('install_error_state');
        }

        if ($status === InstallStateService::STATUS_INSTALLED) {
            return redirect()->to('/');
        }

        if ($status === InstallStateService::STATUS_REPAIR) {
            return $this->unavailable('install_error_repair');
        }

        if ($this->checksReady($this->getChecks($this->texts()))) {
            try {
                $state->ensureClaimToken();
            } catch (Throwable $exception) {
                log_message('error', 'Unable to prepare installation claim: {message}', [
                    'message' => $exception->getMessage(),
                ]);
                return $this->unavailable('install_error_prepare');
            }
        }

        return $this->form($state, trim((string)(getenv('EXTPLORER_ADMIN_USER') ?: 'admin')));
    }

    public function createAdmin()
    {
        $this->noStore();
        if ($this->request->getMethod() !== 'POST') {
            return redirect()->to('install');
        }

        $state = new InstallStateService();
        $username = $this->postString('username');
        $throttler = Services::throttler();
        $throttleKey = 'install-claim-' . hash('sha256', $this->request->getIPAddress());
        if ($throttler->check($throttleKey, 5, MINUTE) === false) {
            $this->response->setStatusCode(429);
            return $this->form($state, trim($username), 'install_error_throttled');
        }

        $username = trim($username);
        $password = $this->postString('password');
        $claimToken = trim($this->postString('claim_token'));
        if ($claimToken === '') $claimToken = $state->tokenWithHash((string)session(self::ACCEPTED_TOKEN));

        try {
            $state->claim($claimToken, $username, $password);
            session()->remove(self::ACCEPTED_TOKEN);
            LogService::log('Installation Claim', '', 'Initial administrator created.', $username);
            return redirect()->to('login')->with('login_username', $username)->with('message', $this->texts()->get('install_success'));
        } catch (Throwable $exception) {
            log_message('warning', 'Installation claim failed: {message}', [
                'message' => $exception->getMessage(),
            ]);
            LogService::log(
                'Installation Claim Failed',
                '',
                'Invalid or unsuccessful installation claim.',
                $username !== '' ? $username : 'Anonymous'
            );

            $hash = hash('sha256', $claimToken);
            if ($state->tokenWithHash($hash) !== '') {
                // A session id known to somebody else must not carry the accepted token.
                session()->regenerate(true);
                session()->set(self::ACCEPTED_TOKEN, $hash);
            }
            [$errorKey, $field] = $this->claimError($exception);
            return $this->form($state, $username, $errorKey, $field);
        }
    }

    private function postString(string $name): string
    {
        $value = $this->request->getPost($name);
        return is_string($value) ? $value : '';
    }

    /** @return array{string, string|null} Text key and the field it belongs to */
    private function claimError(Throwable $exception): array
    {
        $message = $exception->getMessage();
        return match (true) {
            $message === 'Invalid administrator username.' => ['error_username_invalid', 'username'],
            str_starts_with($message, 'Password must ') => ['install_password_hint', 'password'],
            $message === 'Invalid installation claim token.' => ['install_error_token', 'claim_token'],
            $message === 'Installation claim token is missing or expired.' => ['install_error_token_expired', 'claim_token'],
            $message === 'Installation is not available for a new claim.' => ['install_error_claimed', null],
            default => ['install_error_failed', null],
        };
    }
}
