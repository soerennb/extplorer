<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\UserModel;

final class DavAuthenticationService
{
    public function __construct(
        private ?UserModel $users = null,
        private ?WebDavCredentialService $credentials = null,
    ) {
        $this->users ??= new UserModel();
        $this->credentials ??= new WebDavCredentialService();
    }

    /** @return array<string,mixed>|null */
    public function authenticate(string $username, string $password): ?array
    {
        $user = $this->users->getUser($username);
        if (!is_array($user) || !empty($user['must_change_password']) || !\App\Services\ExternalAuth\ExternalState::accountAllowed($user)) {
            return null;
        }

        if ($this->credentials->verify((string)$user['username'], $password)) {
            return $user;
        }

        if (!empty($user['2fa_enabled'])) {
            return null;
        }

        if (($user['auth_source'] ?? 'local') !== 'local') return null;

        $verified = $this->users->verifyUser($username, $password);
        return empty($verified['must_change_password']) ? $verified : null;
    }
}
