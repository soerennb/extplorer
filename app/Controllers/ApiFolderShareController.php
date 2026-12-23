<?php

namespace App\Controllers;

use App\Services\AdminDelegationPolicy;
use App\Services\FolderShareService;
use App\Services\LogService;
use App\Services\SessionAccount;
use App\Services\SettingsService;

/** Folders shared with other accounts and groups */
final class ApiFolderShareController extends ApiBaseController
{
    /** The own shared folders and those of others that this account can open */
    public function index()
    {
        if (!can('read')) return $this->failForbidden();
        $username = SessionAccount::localUsername();
        if ($username === null) return $this->respond(['owned' => [], 'incoming' => []]);
        try {
            $service = new FolderShareService();
            // Where the folder is on the server concerns nobody else.
            $incoming = array_map(static fn(array $entry): array => array_diff_key($entry, ['root' => true, 'path' => true]), array_values($service->incoming($username)));
            return $this->respond(['owned' => $service->ownedBy($username), 'incoming' => $incoming]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function all()
    {
        if (!can('admin_users')) return $this->failForbidden();
        try {
            $shares = (new FolderShareService())->everything();
            $allowed = (new AdminDelegationPolicy())->mayActForEach((string)SessionAccount::localUsername(), array_values(array_unique(array_column($shares, 'owner'))));
            return $this->respond(['items' => array_values(array_filter($shares, static fn(array $share): bool => !empty($allowed[$share['owner']])))]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function candidates()
    {
        if (!can('share') || ($username = SessionAccount::localUsername()) === null) return $this->failForbidden();
        $query = $this->request->getGet('q');
        try {
            return $this->respond([
                'items' => (new FolderShareService())->candidates(is_string($query) ? $query : '', $username),
                'exact' => !(new SettingsService())->get('share_find_accounts', true),
            ]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function save()
    {
        if (!can('share') || ($username = SessionAccount::localUsername()) === null) return $this->failForbidden();
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['path'])) !== null) return $invalid;
        $path = (string)($json->path ?? '');
        $recipients = $json->recipients ?? null;
        if ($path === '' || !is_array($recipients)) return $this->fail('Path and recipients required');
        try {
            foreach ($recipients as $entry) {
                if (is_object($entry) && ($entry->level ?? '') === FolderShareService::WRITE && !can('write')) return $this->failForbidden();
            }
            $service = new FolderShareService();
            $share = $service->save($username, $path, $recipients);
            LogService::log($share === null ? 'End Folder Share' : 'Share Folder', $path, $share === null ? '' : self::summary($share['recipients']));
            return $this->respond(['status' => 'success', 'share' => $share === null ? null : $service->ownerView($share)]);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** Owners end sharing without the permission to share; administrators within their delegated authority. */
    public function end()
    {
        if (!can('read') && !can('admin_users')) return $this->failForbidden();
        if (is_object($id = $this->requestedId())) return $id;
        try {
            $service = new FolderShareService();
            $share = $service->find($id);
            if ($share === null || !(new AdminDelegationPolicy())->mayActFor((string)SessionAccount::localUsername(), $share['owner'])) return $this->failForbidden();
            $service->end($id);
            LogService::log('End Folder Share', $share['path'], 'Owner: ' . $share['owner']);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function leave()
    {
        if (!can('read') || ($username = SessionAccount::localUsername()) === null) return $this->failForbidden();
        if (is_object($id = $this->requestedId())) return $id;
        try {
            LogService::log('Leave Folder Share', FolderShareService::alias($id));
            (new FolderShareService())->leave($username, $id);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    public function seen()
    {
        if (!can('read') || ($username = SessionAccount::localUsername()) === null) return $this->failForbidden();
        if (is_object($id = $this->requestedId())) return $id;
        try {
            (new FolderShareService())->markSeen($username, [$id]);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }
    }

    /** @return string|\CodeIgniter\HTTP\ResponseInterface */
    private function requestedId()
    {
        $json = $this->request->getJSON();
        if (($invalid = $this->invalidJsonInput($json, ['id'])) !== null) return $invalid;
        $id = $json->id ?? null;
        return is_string($id) && preg_match('/\A[0-9a-f]{12}\z/', $id) === 1 ? $id : $this->fail('ID required');
    }

    private static function summary(array $recipients): string
    {
        return implode(', ', array_map(static fn(array $entry): string => $entry['type'] . ' ' . $entry['name'] . ' (' . $entry['level'] . ')', $recipients));
    }
}
