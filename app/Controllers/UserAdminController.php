<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Services\LogService;
use App\Services\PublicException;
use App\Services\AuthenticationService;
use App\Services\AuthorizationState;
use App\Services\ShareService;
use App\Services\AdminDelegationException;
use App\Services\FileNamePolicy;
use App\Services\AdminDelegationPolicy;
use App\Services\PasswordPolicy;
use App\Services\WebDavCredentialService;
use App\Services\VFS\PathPolicy;

class UserAdminController extends BaseController
{
    use ApiResponseTrait;
    use StepUpTrait;

    private UserModel $userModel;
    /**
     * System roles should not be removable via the UI/API.
     */
    private array $protectedRoles = ['admin', 'user'];

    public function __construct()
    {
        $this->userModel = new UserModel();
    }

    private function checkAdmin()
    {
        if (!can('admin_users')) {
            return $this->failForbidden('Access denied');
        }
        return true;
    }

    private function delegationDenied()
    {
        LogService::event('Administrative Delegation', 'denied');
        return $this->fail(lang('Admin.delegation_denied'), 403, 'admin_delegation_denied');
    }

    /**
     * After a change to the own account this session goes on with the new rights. Where that is not possible
     * it ends with the next request, and the client says so.
     */
    private function saved(int $linksBefore = PHP_INT_MAX)
    {
        $user = $this->userModel->getUser((string)session('username'));
        $ended = $user !== null && (int)session('auth_version') > 0 && (int)($user['auth_version'] ?? 1) !== (int)session('auth_version');
        $permissions = (array)session('permissions');
        if ($ended && (new \App\Services\AuthenticationService($this->userModel))->continueAfterOwnChange($this->request)) $ended = false;
        $changed = (array)session('permissions') !== $permissions;
        $links = count($this->linksWithoutRight());
        return $this->respond(['status' => 'success', 'sign_in_again' => $ended, 'own_rights_changed' => $changed,
            'admin_access' => can('admin_users') || can('admin_settings'), 'links_left' => $links > $linksBefore ? $links : 0]);
    }

    /**
     * Links that still work although their owner may no longer share. Only owners the current account may manage count.
     *
     * @return list<string>
     */
    private function linksWithoutRight(): array
    {
        $owners = [];
        foreach ((new ShareService())->getAllShares() as $hash => $share) {
            if (!ShareService::isExpired($share) && !ShareService::isUsedUp($share)) $owners[(string)($share['created_by'] ?? '')][] = (string)$hash;
        }
        $state = (new AuthorizationState())->snapshot();
        foreach ($state['users'] as $user) {
            // Links of disabled accounts do not open anyway.
            if (!empty($user['disabled']) || array_intersect(['*', 'share'], AuthorizationState::permissions($user, $state['roles'], $state['groups'])) !== []) {
                unset($owners[$user['username']]);
            }
        }
        $owners = array_intersect_key($owners, array_column($state['users'], null, 'username'));
        $allowed = array_filter((new AdminDelegationPolicy())->mayActForEach((string)session('username'), array_map('strval', array_keys($owners))));
        return array_merge(...array_values(array_intersect_key($owners, $allowed)));
    }

    public function stopLinksWithoutRight()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('share.stop')) !== true) return $stepUp;
        $service = new ShareService();
        $stopped = 0;
        foreach ($this->linksWithoutRight() as $hash) {
            $share = $service->getShareRaw($hash);
            if ($share === null || !$service->deleteShare($hash)) continue;
            $stopped++;
            LogService::log('Delete Share', ShareService::auditName($share));
        }
        return $this->respond(['status' => 'success', 'stopped' => $stopped]);
    }

    // --- Roles ---

    public function getRoles()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        return $this->respond($this->userModel->getRoles());
    }

    /** Letters with accents are stored in one form, so that the same name cannot exist twice. */
    private static function entryName(mixed $name): string
    {
        return is_string($name) ? trim(\Normalizer::normalize($name, \Normalizer::FORM_C) ?: '') : '';
    }

    public function saveRole()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('role.save')) !== true) return $stepUp;
        $json = $this->request->getJSON();
        $name = self::entryName($json->name ?? '');
        $permissions = $json->permissions ?? [];

        if ($name === '') return $this->fail('Role name required');
        if (preg_match('/\A[\p{L}\p{N}][\p{L}\p{N} _-]{0,31}\z/u', $name) !== 1) {
            return $this->fail('Invalid role name');
        }
        if (!is_array($permissions)) {
            return $this->fail('Role permissions must be an array');
        }
        $catalog = $this->getPermissionCatalog();
        foreach ($permissions as $permission) {
            if (!is_string($permission) || ($permission !== '*' && !in_array($permission, $catalog, true))) {
                return $this->fail('Role contains an unknown permission');
            }
            if ($permission === '*' && $name !== 'admin') {
                return $this->fail('Wildcard permissions are only allowed for the admin role');
            }
        }
        $permissions = array_values(array_unique($permissions));
        if ($name === 'admin' && !in_array('*', $permissions, true)) {
            return $this->fail('The admin role must retain wildcard permissions');
        }

        $links = count($this->linksWithoutRight());
        try { $this->userModel->saveRole($name, $permissions, (string)session('username'), ($json->create ?? false) === true); }
        catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (PublicException $exception) { return $this->failWith($exception); }
        LogService::log('Save Role', $name);
        return $this->saved($links);
    }

    public function deleteRole($name = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('role.delete')) !== true) return $stepUp;
        if (!$name) return $this->fail('Role name required');

        $roles = $this->userModel->getRoles();
        if (!isset($roles[$name])) {
            return $this->failNotFound('Role not found');
        }

        if (in_array($name, $this->protectedRoles, true)) {
            return $this->fail([
                'status' => 'blocked',
                'message' => 'This system role cannot be deleted.',
                'details' => [
                    'role' => $name,
                    'reason' => 'protected_role',
                ],
            ], 409);
        }

        $usage = $this->userModel->getRoleUsage($name);
        if (($usage['direct_users_count'] ?? 0) > 0 || ($usage['groups_count'] ?? 0) > 0) {
            return $this->fail([
                'status' => 'blocked',
                'message' => 'Role is still assigned to users or groups.',
                'details' => $usage,
            ], 409);
        }

        try { $this->userModel->deleteRole($name, (string)session('username')); }
        catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) { return $this->failWith($exception, 409); }
        LogService::log('Delete Role', $name);
        return $this->respond(['status' => 'success']);
    }

    public function roleUsage($name = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (!$name) return $this->fail('Role name required');

        $roles = $this->userModel->getRoles();
        if (!isset($roles[$name])) {
            return $this->failNotFound('Role not found');
        }

        $usage = $this->userModel->getRoleUsage($name);
        $usage['protected'] = in_array($name, $this->protectedRoles, true);
        return $this->respond($usage);
    }

    // --- Groups ---

    public function getGroups()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        return $this->respond($this->userModel->getGroups());
    }

    public function saveGroup()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('group.save')) !== true) return $stepUp;
        $json = $this->request->getJSON();
        $name = self::entryName($json->name ?? '');
        $roles = $json->roles ?? [];

        if ($name === '') return $this->fail('Group name required');
        if (preg_match('/\A[\p{L}\p{N}][\p{L}\p{N} _-]{0,63}\z/u', $name) !== 1) {
            return $this->fail('Invalid group name');
        }
        if (!is_array($roles) || array_filter($roles, 'is_string') !== $roles) {
            return $this->fail('Group roles must be an array');
        }
        $availableRoles = $this->userModel->getRoles();
        foreach ($roles as $role) {
            if (!isset($availableRoles[$role])) {
                return $this->fail('Group contains an unknown role');
            }
        }
        $roles = array_values(array_unique($roles));

        $links = count($this->linksWithoutRight());
        try { $this->userModel->saveGroup($name, $roles, (string)session('username'), ($json->create ?? false) === true); }
        catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) { return $this->failWith($exception, 409); }
        LogService::log('Save Group', $name);
        return $this->saved($links);
    }

    public function deleteGroup($name = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('group.delete')) !== true) return $stepUp;
        if (!$name) return $this->fail('Group name required');

        $groups = $this->userModel->getGroups();
        if (!isset($groups[$name])) {
            return $this->failNotFound('Group not found');
        }

        $usage = $this->userModel->getGroupUsage($name);
        if (($usage['assigned_users_count'] ?? 0) > 0) {
            return $this->fail([
                'status' => 'blocked',
                'message' => 'Group is still assigned to users.',
                'details' => $usage,
            ], 409);
        }

        try { $this->userModel->deleteGroup($name, (string)session('username')); }
        catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) { return $this->failWith($exception, 409); }
        // A later group with the same name must not inherit shared folders.
        (new \App\Services\FolderShareService())->deleteGroup((string)$name);
        LogService::log('Delete Group', $name);
        return $this->respond(['status' => 'success']);
    }

    public function groupUsage($name = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (!$name) return $this->fail('Group name required');

        $groups = $this->userModel->getGroups();
        if (!isset($groups[$name])) {
            return $this->failNotFound('Group not found');
        }

        return $this->respond($this->userModel->getGroupUsage($name));
    }

    public function index()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;

        $users = $this->userModel->getNormalizedUsers();
        // Remove sensitive data
        foreach ($users as &$user) {
            unset($user['password_hash']);
            unset($user['2fa_secret'], $user['recovery_codes']);
        }
        unset($user);
        $manageable = (new AdminDelegationPolicy())->mayActForEach((string)session('username'), array_column($users, 'username'));
        foreach ($users as &$user) $user['manageable'] = $manageable[$user['username']] ?? false;
        unset($user);
        return $this->respond($users);
    }

    public function create()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('user.create')) !== true) return $stepUp;

        $json = $this->request->getJSON();
        $username = $json->username ?? '';
        $password = $json->password ?? '';
        $role = $json->role ?? 'user';
        $homeDir = $json->home_dir ?? '/';
        $allowedExt = $json->allowed_extensions ?? '';
        $blockedExt = $json->blocked_extensions ?? '';
        $groups = $json->groups ?? [];
        $email = UserModel::normalizeEmail($json->email ?? '');

        if (!is_string($username) || !is_string($password) || $username === '' || $password === '') {
            return $this->fail('Username and Password required', 400, 'credentials_required');
        }
        if (!$this->userModel->isValidUsername($username)) {
            return $this->fail('Invalid username format');
        }

        $passwordError = PasswordPolicy::validate((string)$password);
        if ($passwordError !== null) {
            return $this->fail($passwordError, 400, 'password_policy');
        }
        if ($email === null) return $this->fail('Please enter a valid email address.', 400, 'email_invalid');
        $roles = $this->userModel->getRoles();
        if (!is_string($role) || !isset($roles[$role])) {
            return $this->fail('Invalid role');
        }
        if (!is_string($homeDir) || !is_string($allowedExt) || !is_string($blockedExt)) {
            return $this->fail('Invalid user settings');
        }
        foreach ([&$allowedExt, &$blockedExt] as &$extensions) {
            $list = (new FileNamePolicy())->parseExtensionList($extensions);
            if ($list['invalid'] !== []) return $this->fail('Invalid file extension: ' . $list['invalid'][0]);
            $extensions = implode(',', $list['extensions']);
        }
        unset($extensions);
        if (!is_array($groups) || array_filter($groups, 'is_string') !== $groups
            || array_diff($groups, array_map('strval', array_keys($this->userModel->getGroups()))) !== []) {
            return $this->fail('Invalid groups');
        }
        $groups = array_values(array_unique($groups));
        try {
            $homeDir = $this->normalizeHomeDir($homeDir);
        } catch (\Throwable $exception) {
            return $this->fail('Invalid home directory');
        }

        try {
            $created = $this->userModel->addUser($username, $password, $role, $homeDir, $groups, $allowedExt, $blockedExt, true, (string)session('username'), $email);
        } catch (AdminDelegationException) { return $this->delegationDenied(); }
        if ($created) {
            // Links that an earlier version left behind when it deleted an account with this name
            (new ShareService())->deleteOwner($username);
            (new \App\Services\FolderShareService())->deleteUser($username);
            LogService::log('Create User', $username);
            return $this->respondCreated(['status' => 'success']);
        } else {
            return $this->fail('User already exists');
        }
    }

    /** For users who lost their authenticator and recovery codes. */
    public function resetTwoFactor($username = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('user.reset_2fa')) !== true) return $stepUp;
        if (!is_string($username) || $this->userModel->getUser($username) === null) return $this->failNotFound('User not found');
        if ($username === session('username')) return $this->fail('Use your profile to turn off two-factor sign-in for your own account.', 409, 'reset_2fa_own_account');

        try {
            (new AuthenticationService($this->userModel))->resetTwoFactor($username, (string)session('username'));
        } catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) { return $this->failWith($exception, 409); }
        LogService::log('Reset 2FA', $username);
        return $this->respond(['status' => 'success']);
    }

    public function update($username = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('user.update')) !== true) return $stepUp;
        if (!$username) return $this->fail('Username required');
        if (!$this->userModel->isValidUsername($username)) return $this->fail('Invalid username format');

        $data = $this->request->getJSON(true);
        if (!is_array($data)) {
            return $this->fail('A JSON object is required');
        }

        $allowed = [
            'role',
            'home_dir',
            'groups',
            'allowed_extensions',
            'blocked_extensions',
            'disabled',
            'locked_until',
            'failed_login_count',
            'password',
            'email',
        ];
        $data = array_intersect_key($data, array_flip($allowed));
        $existingUser = $this->userModel->getUser($username);
        if (!$existingUser) {
            return $this->failNotFound('User not found');
        }
        if (array_key_exists('email', $data) && UserModel::normalizeEmail($data['email']) === null) {
            return $this->fail('Please enter a valid email address.', 400, 'email_invalid');
        }
        if (isset($data['role'])) {
            if (!is_string($data['role']) || !isset($this->userModel->getRoles()[$data['role']])) {
                return $this->fail('Invalid role');
            }
        }
        if (isset($data['home_dir'])) {
            if (!is_string($data['home_dir'])) {
                return $this->fail('Invalid home directory');
            }
            try {
                $data['home_dir'] = $this->normalizeHomeDir($data['home_dir']);
            } catch (\Throwable $exception) {
                return $this->fail('Invalid home directory');
            }
        }
        // Same field types as account creation; loose casts would turn the
        // string "false" into a disabled account or break later sign-ins.
        foreach (['allowed_extensions', 'blocked_extensions'] as $field) {
            if (!array_key_exists($field, $data)) continue;
            if (!is_string($data[$field])) return $this->fail('Invalid user settings');
            $list = (new FileNamePolicy())->parseExtensionList($data[$field]);
            if ($list['invalid'] !== []) return $this->fail('Invalid file extension: ' . $list['invalid'][0]);
            $data[$field] = implode(',', $list['extensions']);
        }
        if (array_key_exists('disabled', $data)) {
            if (!is_bool($data['disabled'])) return $this->fail('Invalid user settings');
        }
        foreach (['locked_until', 'failed_login_count'] as $field) {
            if (array_key_exists($field, $data) && (!is_int($data[$field]) || $data[$field] < 0)) return $this->fail('Invalid user settings');
        }
        if (isset($data['groups'])) {
            if (!is_array($data['groups']) || array_filter($data['groups'], 'is_string') !== $data['groups']) {
                return $this->fail('Invalid groups');
            }
            $data['groups'] = array_values(array_unique($data['groups']));
        }
        if (isset($data['password'])) {
            if (!is_string($data['password'])) {
                return $this->fail('Invalid password', 400, 'password_policy');
            }
            $passwordError = PasswordPolicy::validate($data['password']);
            if ($passwordError !== null) {
                return $this->fail($passwordError, 400, 'password_policy');
            }
            $data['must_change_password'] = true;
        }

        $links = count($this->linksWithoutRight());
        try {
            if ($this->userModel->updateUser($username, $data, (string)session('username'))) {
                $credentialAffectingFields = [
                    'password', 'disabled', 'locked_until', 'role', 'home_dir',
                    'groups', 'allowed_extensions', 'blocked_extensions',
                ];
                $changed = array_filter($credentialAffectingFields, static fn(string $field): bool => array_key_exists($field, $data)
                    && ($field === 'password' || ($existingUser[$field] ?? null) !== $data[$field]));
                if ($changed !== []) {
                    // The browser that makes a change to its own account stays signed in.
                    if ($username === \App\Services\SessionAccount::localUsername()) (new \App\Services\DeviceSessionService())->endOthers($username);
                    else (new AuthenticationService($this->userModel))->revokeUserTokens($username);
                }
                if (isset($data['password'])) {
                    (new WebDavCredentialService())->revokeUser($username);
                }
                LogService::log('Update User', $username);
                return $this->saved($links);
            }
        } catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) {
            return $this->failWith($exception, 409);
        }

        return $this->failNotFound('User not found');
    }

    public function delete($username = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (($stepUp = $this->requireStepUp('user.delete')) !== true) return $stepUp;
        if (!$username) return $this->fail('Username required');
        if (!$this->userModel->isValidUsername($username)) return $this->fail('Invalid username format');

        // Prevent deleting self
        if ($username === session('username')) {
            return $this->fail('Cannot delete yourself');
        }

        try {
            if ($this->userModel->deleteUser($username, (string)session('username'))) {
                // A later account with the same name must not inherit anything.
                (new ShareService())->deleteOwner($username);
                (new \App\Services\FolderShareService())->deleteUser($username);
                (new \App\Services\FolderLabelService())->deleteUser($username);
                (new \App\Services\BookmarkService())->deleteUser($username);
                (new \App\Services\DeviceSessionService())->endOthers($username);
                (new AuthenticationService($this->userModel))->revokeUserTokens($username);
                (new WebDavCredentialService())->revokeUser($username);
                LogService::log('Delete User', $username);
                return $this->respond(['status' => 'success']);
            }
        } catch (AdminDelegationException) { return $this->delegationDenied(); }
        catch (\RuntimeException $exception) {
            return $this->failWith($exception, 409);
        }

        return $this->failNotFound('User not found');
    }

    public function systemInfo()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;

        return $this->respond([
            'app_version' => config('App')->version,
            'php_version' => PHP_VERSION,
            'server_os' => PHP_OS,
            'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
            'memory_limit' => ini_get('memory_limit'),
            'upload_max_filesize' => ini_get('upload_max_filesize'),
            'post_max_size' => ini_get('post_max_size'),
            'extensions' => implode(', ', get_loaded_extensions()),
            'disk_free' => disk_free_space(config('Storage')->root),
            'disk_total' => disk_total_space(config('Storage')->root),
            'system_blocklist' => (new \App\Services\FileNamePolicy())->blockedNames()
        ]);
    }

    public function getLogs()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        return $this->respond(LogService::getLogs());
    }

    public function queryLogs()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;

        $page = (int)($this->request->getGet('page') ?? 1);
        $pageSize = (int)($this->request->getGet('pageSize') ?? 50);

        $filters = [
            'user' => $this->request->getGet('user'),
            'action' => $this->request->getGet('action'),
            'action_is' => $this->request->getGet('action_is'),
            'path_contains' => $this->request->getGet('path_contains'),
            'date_from' => $this->request->getGet('date_from'),
            'date_to' => $this->request->getGet('date_to'),
        ];

        return $this->respond(LogService::queryLogs($filters, $page, $pageSize));
    }

    public function permissionsCatalog()
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        return $this->respond($this->getPermissionCatalog());
    }

    public function userPermissions($username = null)
    {
        if (($check = $this->checkAdmin()) !== true) return $check;
        if (!$username) return $this->fail('Username required');
        if (!$this->userModel->isValidUsername($username)) return $this->fail('Invalid username format');

        $user = $this->userModel->getUser($username);
        if (!$user) {
            return $this->failNotFound('User not found');
        }

        return $this->respond([
            'username' => $username,
            'permissions' => $this->userModel->getPermissions($username),
            'catalog' => $this->getPermissionCatalog(),
        ]);
    }

    private function getPermissionCatalog(): array
    {
        return [
            'read',
            'write',
            'upload',
            'delete',
            'rename',
            'archive',
            'extract',
            'chmod',
            'share',
            'mount_external',
            'admin_users',
            'admin_settings',
        ];
    }

    private function normalizeHomeDir(string $homeDir): string
    {
        $normalized = PathPolicy::normalizeRelative($homeDir);
        return $normalized === '' ? '/' : '/' . $normalized;
    }
}
