<?php

namespace App\Controllers;

use App\Services\AdminDelegationPolicy;
use App\Services\EmailService;
use App\Services\MailRatePolicy;
use App\Services\SessionAccount;
use App\Services\ShareService;
use App\Services\TransferPolicy;
use App\Services\TransferService;
use App\Services\TransferStagingService;
use App\Services\VFS\VfsFactory;
use RuntimeException;

class TransferController extends BaseController
{
    use ApiResponseTrait;

    private ShareService $shareService;
    private EmailService $emailService;
    private TransferStagingService $staging;
    private TransferPolicy $policy;

    public function __construct()
    {
        $this->shareService = new ShareService();
        $this->emailService = new EmailService();
        $this->staging = new TransferStagingService();
        $this->policy = new TransferPolicy();
    }

    public function capability()
    {
        if (!can('share')) return $this->failForbidden();
        $status = $this->emailService->deliveryStatus();
        return $this->respond(['available' => $status['ready'], 'has_history' => $this->hasHistory(), 'reason' => $status['reason'], 'settings_url' => null,
            'sender_email' => $this->senderEmail(), 'notify_default' => $this->policy->notifiesByDefault(),
            'default_expiry_days' => $this->policy->expiryDays(0), 'max_expiry_days' => $this->policy->expiryDays(365),
            'max_file_bytes' => $this->policy->maxFileBytes(), 'max_recipients' => TransferPolicy::MAX_RECIPIENTS]);
    }

    /** Sent files can be ended even while no email can be sent. */
    private function hasHistory(): bool
    {
        $shares = $this->shareService->listUserShares((string)session('username'));
        return array_filter($shares, static fn(array $share): bool => ($share['source'] ?? '') === 'transfer') !== [];
    }

    /** Address of the signed-in account; a direct FTP or SFTP sign-in has none. */
    private function senderEmail(): ?string
    {
        $username = SessionAccount::localUsername();
        if ($username === null) return null;
        $email = (new \App\Models\UserModel())->getUser($username)['email'] ?? '';
        return $email !== '' ? $email : null;
    }

    public function status()
    {
        if (!can('share')) return $this->failForbidden();
        try {
            $result = $this->staging->status((string)session('username'),
                $this->policy->sessionId((string)$this->request->getGet('sessionId')),
                (string)$this->request->getGet('fileName'));
            return $this->respond($result);
        } catch (\Throwable $exception) { return $this->failure($exception); }
    }

    public function stage()
    {
        if (!can('share')) return $this->failForbidden();
        if (($gate = $this->emailDeliveryGate()) !== null) return $gate;
        try {
            $input = $this->request->getJSON(true) ?? [];
            $paths = $input['files'] ?? $input['paths'] ?? [];
            if (!is_array($paths) || $paths === []) throw new RuntimeException('Missing parameters');
            $result = $this->staging->stage((string)session('username'),
                $this->policy->sessionId((string)($input['sessionId'] ?? '')),
                VfsFactory::createFileSystem((string)session('username'), (array)(session('connection') ?? ['mode' => 'local'])),
                $paths, $this->policy->maxFileBytes());
            return $this->respond($result);
        } catch (\Throwable $exception) { return $this->failure($exception); }
    }

    public function upload()
    {
        if (!can('upload') || !can('share')) return $this->failForbidden();
        if (($gate = $this->emailDeliveryGate()) !== null) return $gate;
        try {
            $file = $this->request->getFile('file');
            if (!$file || !$file->isValid()) throw new RuntimeException('Invalid transfer chunk.');
            $result = $this->staging->upload((string)session('username'),
                $this->policy->sessionId((string)$this->request->getPost('sessionId')),
                (string)$this->request->getPost('fileName'), $file->getTempName(),
                (int)$this->request->getPost('fileOffset'), (int)$this->request->getPost('fileSize'),
                (int)$this->request->getPost('chunkIndex'), (int)$this->request->getPost('totalChunks'), $this->policy->maxFileBytes());
            return $this->respond($result);
        } catch (\Throwable $exception) { return $this->failure($exception); }
    }

    public function send()
    {
        if (!can('share')) return $this->failForbidden();
        if (($gate = $this->emailDeliveryGate()) !== null) return $gate;
        $key = 'transfer-send-' . hash('sha256', (string)session('username')) . '-' . hash('sha256', $this->request->getIPAddress());
        if (\Config\Services::throttler()->check($key, 15, MINUTE) === false) return $this->fail('Too many requests. Please slow down.', 429);
        try {
            $request = $this->policy->request($this->request->getJSON(true) ?? [], $this->senderEmail());
            if (!(new MailRatePolicy())->allowTransferRecipients((string)session('username'), count($request['recipients']))) {
                return $this->fail(lang('Mail.transfer_recipient_limit'), 429);
            }
            $service = new TransferService($this->shareService, $this->emailService, $this->staging, $this->policy);
            return $this->respond($service->send((string)session('username'), $request));
        } catch (\Throwable $exception) { return $this->failure($exception); }
    }

    public function history()
    {
        if (!can('read')) {
            return $this->failForbidden();
        }

        $user = session('username');
        $shares = $this->shareService->listUserShares($user);
        
        // Filter only transfers
        $transfers = array_filter($shares, fn($s) => isset($s['is_transfer']) && $s['is_transfer']);
        
        // Sort by date desc
        usort($transfers, fn($a, $b) => $b['created_at'] <=> $a['created_at']);

        $now = time();
        $items = array_map(function (array $t) use ($now): array {
            $view = $this->shareService->transferView($t);
            $expiresAt = (int)($view['expires_at'] ?? 0);
            $downloads = (int)($view['downloads'] ?? 0);
            $expired = $expiresAt > 0 && $now > $expiresAt;
            $status = $expired ? 'expired' : ($downloads > 0 ? 'downloaded' : 'active');
            // Only the sender sees who received the files.
            $view['recipients'] = array_values(array_filter((array)($t['recipients'] ?? []), 'is_string'));
            $view['status'] = $status;
            $view['is_expired'] = $expired;
            $view['expires_in'] = $expiresAt > 0 ? max(0, $expiresAt - $now) : null;
            return $view;
        }, $transfers);

        return $this->respond($items);
    }

    public function delete($hash)
    {
        // Stopping withdraws what the own account has published. mayActFor() protects the transfers of others.
        if (!can('read') && !can('admin_users')) return $this->failForbidden();
        $hash = is_scalar($hash) ? (string)$hash : '';
        $share = $this->shareService->getShareRaw($hash);
        if (!$share) return $this->failNotFound();
        if (!(new AdminDelegationPolicy())->mayActFor((string)SessionAccount::localUsername(), (string)($share['created_by'] ?? ''))) return $this->failForbidden();
        try {
            (new TransferService($this->shareService, $this->emailService, $this->staging, $this->policy))->delete($share);
            return $this->respond(['status' => 'success']);
        } catch (\Throwable $exception) { return $this->failure($exception); }
    }

    /** Gives the recipients more time. The new end counts from today and keeps to the configured maximum. */
    public function extend($hash)
    {
        if (!can('share')) return $this->failForbidden();
        $share = $this->shareService->getShare(is_scalar($hash) ? (string)$hash : '');
        if (!$share || ($share['source'] ?? '') !== 'transfer' || ($share['created_by'] ?? '') !== (string)session('username')) return $this->failNotFound();
        $input = $this->request->getJSON(true);
        $days = is_array($input) && is_int($input['days'] ?? null) ? $input['days'] : 0;
        // Never sooner than before
        $expiresAt = max((int)($share['expires_at'] ?? 0), time() + 86400 * $this->policy->expiryDays($days));
        $this->shareService->updateShare($share['hash'], ['expires_at' => $expiresAt, 'warning_sent' => false]);
        \App\Services\LogService::log('Transfer Extended', ShareService::auditName($share));
        return $this->respond(['status' => 'success', 'expires_at' => $expiresAt]);
    }

    private function emailDeliveryGate()
    {
        return $this->emailService->isDeliveryReady() ? null
            : $this->fail('Email delivery must be configured and tested before sending files.', 503);
    }

    private function failure(\Throwable $exception)
    {
        $status = $exception->getCode();
        return $this->failWith($exception, $status >= 400 && $status <= 599 ? $status : 400);
    }
}
