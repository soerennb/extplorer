<?php

namespace App\Services;

use RuntimeException;

/** Validates and publishes a transfer while retaining retryable source payloads. */
final class TransferService
{
    private ShareService $shares;
    private EmailService $email;
    private TransferStagingService $staging;
    private TransferPolicy $policy;

    public function __construct(?ShareService $shares = null, ?EmailService $email = null, ?TransferStagingService $staging = null, ?TransferPolicy $policy = null)
    {
        $this->shares = $shares ?? new ShareService();
        $this->email = $email ?? new EmailService();
        $this->staging = $staging ?? new TransferStagingService();
        $this->policy = $policy ?? new TransferPolicy();
    }

    public function send(string $owner, array $request): array
    {
        if (!$this->email->isDeliveryReady()) throw new RuntimeException('Email delivery must be configured and tested before sending files.', 503);
        return $this->staging->withSession($owner, $request['session_id'], function (string $directory) use ($owner, $request): array {
            $files = $this->staging->completedFiles($directory);
            if (($request['files'] ?? null) !== null) {
                $wanted = array_intersect_key($files['files'], array_flip($request['files']));
                if (count($wanted) !== count($request['files'])) throw new RuntimeException('Not all files of the transfer have arrived.');
                $files = ['bytes' => array_sum($wanted), 'files' => $wanted];
            }
            if ($files['files'] === []) throw new RuntimeException('No files uploaded');
            foreach ($files['files'] as $name => $size) {
                $this->policy->path((string)$name);
                if ($this->policy->maxFileBytes() > 0 && $size > $this->policy->maxFileBytes()) throw new RuntimeException('One or more files exceed the configured upload size limit.');
            }
            $relative = bin2hex(random_bytes(8));
            $destination = $this->shares->resolveTransferDirectory($relative);
            if (!mkdir($destination, 0700)) throw new RuntimeException('Unable to create transfer storage.', 500);
            $destination = $this->shares->resolveTransferDirectory($relative, true);
            $share = null;
            $emailFailures = [];
            try {
                // Copy rather than consume the session: no failure below may
                // destroy the only copy of an already uploaded file.
                foreach ($files['files'] as $name => $size) {
                    $folder = dirname($destination . '/' . $name);
                    if (!is_dir($folder) && !mkdir($folder, 0700, true)) throw new RuntimeException('Unable to create transfer storage.', 500);
                    $input = fopen($directory . '/' . $name, 'rb');
                    $output = fopen($destination . '/' . $name, 'xb');
                    try {
                        $copied = (new ResourcePolicy())->copyStream($input, $output, max(1, $size));
                        if ($copied !== $size) throw new RuntimeException('Transfer source changed while finalizing.');
                    } finally {
                        if (is_resource($input)) fclose($input);
                        if (is_resource($output)) fclose($output);
                    }
                }
                $share = OperationLock::run(config('Storage')->uploads . '/.transfer-quota-' . hash('sha256', $owner) . '.lock', function () use ($owner, $request, $relative, $files): array {
                    if ($this->policy->quotaBytes() > 0 && $this->usage($owner) + $files['bytes'] > $this->policy->quotaBytes()) throw new RuntimeException('Transfer would exceed your configured storage quota.');
                    return $this->shares->createShare($relative, $owner, null, $request['expires_at'], 'read', [
                        'is_transfer' => true, 'source' => 'transfer', 'recipients' => $request['recipients'],
                        'sender_email' => $request['sender_email'], 'subject' => $request['subject'], 'message' => $request['message'], 'locale' => $request['locale'] ?? null,
                        'sender_name' => $request['sender_name'] ?? '', 'timezone' => $request['timezone'] ?? null,
                        'notify_download' => $request['notify_download'], 'file_count' => count($files['files']), 'total_size' => $files['bytes'],
                    ]);
                });
                $link = site_url('s/' . $share['hash']);
                $serverFailed = false;
                foreach ($request['recipients'] as $recipient) {
                    try {
                        $delivered = $this->email->sendTransferNotification([
                            'sender_email' => $request['sender_email'], 'sender_name' => ($request['sender_name'] ?? '') ?: $owner, 'recipient_email' => $recipient,
                            'subject' => $request['subject'], 'message' => $request['message'],
                            'locale' => $request['locale'] ?? null, 'expires_at' => $request['expires_at'],
                            'timezone' => $request['timezone'] ?? null, 'files' => $files['files'],
                        ], $link);
                    } catch (\Throwable $exception) {
                        log_message('error', 'Transfer notification failed: {message}', ['message' => $exception->getMessage()]);
                        $delivered = false;
                    }
                    if (!$delivered) {
                        $emailFailures[] = $recipient;
                        $serverFailed = $serverFailed || $this->email->lastFailureConcernsServer();
                    }
                }
                // An address that the server refuses says nothing about the mail settings. Others must still be able to send.
                if ($serverFailed) $this->email->invalidateDeliveryVerification();
                if (count($emailFailures) === count($request['recipients'])) throw !$serverFailed
                    ? new RuntimeException('The mail server did not accept: ' . implode(', ', $emailFailures), 422)
                    : new RuntimeException('Unable to send the transfer notification. Email delivery must be tested again.', 502);
            } catch (\Throwable $exception) {
                if ($share !== null) $this->shares->deleteShare($share['hash']);
                PrivateFileTree::remove($destination);
                throw $exception;
            }
            // Delivery is committed. Cleanup failure must not invalidate a link
            // recipients already received, or report a misleading send failure.
            try { $this->staging->finish($owner, $request['session_id']); }
            catch (\Throwable $exception) { log_message('error', 'Unable to remove committed transfer staging: {message}', ['message' => $exception->getMessage()]); }
            LogService::log('Transfer Sent', 'Hash: ' . $share['hash'] . ', Files: ' . count($files['files']), '', $owner);
            return ['status' => 'success', 'link' => $link, 'email_failures' => $emailFailures,
                'file_count' => count($files['files']), 'total_size' => $files['bytes'], 'recipients' => $request['recipients'], 'expires_at' => $request['expires_at']];
        });
    }

    /** @param bool $restorable Whether the owner can undo it; what an administrator stops stays stopped */
    public function delete(array $share, bool $restorable = false): void
    {
        if (($share['source'] ?? '') !== 'transfer') {
            $restorable ? $this->shares->stopShare($share['hash']) : $this->shares->deleteShare($share['hash']);
            return;
        }
        PrivateFileTree::remove($this->shares->resolveTransferDirectory((string)$share['path'], true));
        $this->shares->deleteShare($share['hash']);
    }

    private function usage(string $owner): int
    {
        $bytes = 0;
        foreach ($this->shares->getAllShares() as $share) {
            if (($share['created_by'] ?? '') === $owner && !empty($share['is_transfer'])
                && (empty($share['expires_at']) || (int)$share['expires_at'] > time())) $bytes += (int)($share['total_size'] ?? 0);
        }
        return $bytes;
    }
}
