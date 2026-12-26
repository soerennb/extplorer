<?php

namespace App\Controllers;

use App\Services\BundleTranslations;
use App\Services\SharePolicy;
use App\Services\ShareService;
use App\Services\LogService;
use App\Services\StreamDownloadResponse;
use App\Services\VFS\DirectoryAnchor;
use App\Services\VFS\LocalAdapter;
use App\Services\VFS\PathPolicy;
use App\Services\DownloadHeaders;
use App\Services\FileNamePolicy;
use App\Services\OperationLock;
use App\Services\ResourcePolicy;
use CodeIgniter\HTTP\ResponseInterface;

class ShareController extends BaseController
{
    use ApiResponseTrait;

    private const VERIFIED_SESSION_TTL = 1800;

    public function index(string $hash)
    {
        $service = new ShareService();
        $supportedLocales = config('I18n')->supportedLocales();
        $locale = $this->detectLocale($supportedLocales);
        $translations = (new BundleTranslations($locale))->all();
        $sharePolicy = SharePolicy::current();

        if (!$service->isValidHash($hash)) {
            return $this->renderShareUnavailable('invalid', $locale, $translations);
        }
        $share = $service->getShare($hash);
        if (!$share) {
            $rawShare = $service->getShareRaw($hash);
            $reason = !$rawShare ? 'removed' : (ShareService::isExpired($rawShare) ? 'expired' : 'used_up');
            return $this->renderShareUnavailable($reason, $locale, $translations);
        }

        // Password Protection Check
        if (!$this->isShareVerified($hash, $share)) {
            return view('shared_password', [
                'hash' => $hash,
                'locale' => $locale,
                'translations' => $translations,
            ]);
        }

        $publicShare = $service->publicView($share);
        $displayName = (string)($publicShare['display_name'] ?? '');

        try {
            [, $basePath] = $this->resolveSharePaths($share);
        } catch (\CodeIgniter\Exceptions\PageNotFoundException) {
            return $this->renderShareUnavailable('missing', $locale, $translations);
        }
        $root = $basePath;

        $isUploadMode = ($share['mode'] ?? 'read') === 'upload';
        $uploadPolicy = $isUploadMode ? $this->uploadLimits($sharePolicy, $basePath, $share) : [];

        if (is_file($root)) {
            // Direct download/preview for single file share?
            // Usually showing a preview page is better UX
            return view('shared', [
                'share' => $publicShare,
                'is_file' => true,
                'filename' => $displayName,
                'size' => filesize($root),
                'hash' => $hash,
                'locale' => $locale,
                'translations' => $translations,
                'uploadPolicy' => $uploadPolicy,
            ]);
        }

        // It's a directory
        // We need a file list. We can reuse the Vue app but strictly configured?
        // Or a simpler server-side rendered list for MVP? 
        // Let's go with a simpler Vue instance using the 'shared' layout.
        
        return view('shared', [
            'share' => $publicShare,
            'is_file' => false,
            'hash' => $hash,
            'locale' => $locale,
            'translations' => $translations,
            'uploadPolicy' => $uploadPolicy,
        ]);
    }

    private function renderShareUnavailable(string $reason, string $locale, array $translations)
    {
        $html = view('shared_invalid', [
            'reason' => $reason,
            'locale' => $locale,
            'translations' => $translations,
        ]);
        return $this->response->setStatusCode(404)->setBody($html);
    }

    /**
     * Detects the best-fit locale from the Accept-Language header.
     *
     * Falls back to English when negotiation fails.
     *
     * @param array<int, string> $supportedLocales
     */
    private function detectLocale(array $supportedLocales): string
    {
        if (!$this->request instanceof \CodeIgniter\HTTP\IncomingRequest) return 'en';
        try {
            $negotiated = $this->request->negotiate('language', $supportedLocales);
            if (in_array($negotiated, $supportedLocales, true)) {
                return $negotiated;
            }
        } catch (\Throwable $e) {
            // Ignore negotiation errors and fall back to English.
        }

        return 'en';
    }

    public function auth(string $hash)
    {
        $service = new ShareService();
        if (!$service->isValidHash($hash)) {
            return $this->failNotFound();
        }
        $throttler = \Config\Services::throttler();
        $authThrottleKey = 'share-auth-' . $hash . '-' . hash('sha256', $this->request->getIPAddress());
        if ($throttler->check($authThrottleKey, 10, MINUTE) === false) {
            LogService::log('Share Auth Throttled', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'Public share auth rate limit exceeded', 'Public');
            return redirect()->back()->with('error', (new BundleTranslations($this->detectLocale(config('I18n')->supportedLocales())))->get('error_too_many_requests'));
        }

        $password = $this->request->getPost('password');
        $password = is_string($password) ? $password : '';
        $supportedLocales = config('I18n')->supportedLocales();
        $locale = $this->detectLocale($supportedLocales);
        $translations = (new BundleTranslations($locale))->all();
        $invalidPasswordMessage = $translations['shared_invalid_password'] ?? 'Invalid Password';

        $share = $service->getShare($hash);
        if ($share && $service->verifyPassword($hash, $password)) {
            $expiresAt = (int)($share['expires_at'] ?? 0);
            $verifiedUntil = time() + self::VERIFIED_SESSION_TTL;
            if ($expiresAt > 0) {
                $verifiedUntil = min($verifiedUntil, $expiresAt);
            }

            session()->set('share_verified_' . $hash, [
                'verified_at' => time(),
                'expires_at' => $verifiedUntil,
                'password' => $this->passwordFingerprint($share),
            ]);
            return redirect()->to('/s/' . $hash);
        }

        LogService::log('Share Auth Failed', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'Invalid password attempt', 'Public');
        return redirect()->back()->with('error', $invalidPasswordMessage);
    }

    /** Someone who opens an old or protected download address in the browser gets the page of the link, not JSON. */
    public function download(string $hash)
    {
        $browser = str_contains($this->request->getHeaderLine('Accept'), 'text/html');
        try {
            $response = $this->sendDownload($hash);
        } catch (\CodeIgniter\Exceptions\PageNotFoundException $exception) {
            if (!$browser) throw $exception;
            return redirect()->to('/s/' . $hash);
        }
        return $browser && in_array($response->getStatusCode(), [403, 404], true) ? redirect()->to('/s/' . $hash) : $response;
    }

    private function sendDownload(string $hash): ResponseInterface
    {
        $service = new ShareService();
        if (!$service->isValidHash($hash)) return $this->failNotFound();
        $share = $service->getShare($hash);
        if (!$share) return $this->failNotFound();

        // Password check
        if (!$this->isShareVerified($hash, $share)) {
            return $this->failForbidden();
        }

        if (($share['mode'] ?? 'read') === 'upload') {
            return $this->failForbidden('Downloads are not allowed for this share.');
        }

        [$rootPath, $basePath] = $this->resolveSharePaths($share);
        $inline = $this->request->getGet('inline');
        if ($inline && !empty($share['max_downloads'])) return $this->failForbidden();

        $subPath = $this->request->getGet('path');
        // Resolve from the owner's root, so that every folder up to the share is checked again.
        $fs = new LocalAdapter($rootPath);
        $relPath = $this->pathBelow($fs->resolvePath(''), $basePath);
        if (is_file($basePath)) {
            if ($subPath) {
                return $this->failForbidden();
            }
        } else {
            $subPath = ltrim((string)$subPath, '/');
            if ($this->isHiddenSharePath($subPath)) {
                return $this->failNotFound();
            }
            $relPath .= '/' . $subPath;
        }

        try {
            $fullPath = $fs->resolvePath($relPath);
        } catch (\RuntimeException) {
            return $this->failNotFound();
        }

        if (!file_exists($fullPath)) return $this->failNotFound();
        if (is_file($fullPath) && (int)(filesize($fullPath) ?: 0) > (new ResourcePolicy())->maxDownloadBytes()) {
            return $this->fail('File exceeds the configured download size limit.', 413);
        }

        // Track Download (only for main download, not inline previews if possible, or count all?)
        // Usually we count only "File Downloads" or "Zip Downloads". 
        // If it is inline (preview), maybe we skip counting? 
        // WeTransfer counts downloads. Let's count unless inline image/video.
        if (!$inline) {
             if (!$service->claimDownload($hash)) return $this->failNotFound();
             
             // Send notification if requested, at most once per share and hour.
             if (!empty($share['notify_download']) && (new \App\Services\MailRatePolicy())->allowDownloadNotification($hash)) {
                 $emailService = new \App\Services\EmailService();
                 $emailService->sendDownloadNotification($share);
             }
        }

        if (is_dir($fullPath)) {
            // Zip directory outside the share root to avoid path resolution issues.
            $name = basename($fullPath);
            // The folder of a transfer has a random name.
            if (($share['source'] ?? '') === 'transfer' && $subPath === '') {
                $texts = new BundleTranslations($this->detectLocale(config('I18n')->supportedLocales()));
                $name = trim((string)preg_replace('#[/\\\\:*?"<>|]+#', '-', (string)($share['subject'] ?? ''))) ?: $texts->get('shared_links_transfer');
            }
            $zipName = $name . '.zip';
            $tempZip = config('Storage')->cache . '/' . uniqid('share_', true) . '.zip';
            try {
                $this->assertNoLinksBelow($fullPath);
                (new \App\Services\VfsArchiveService())->createVisibleContentsZip($fs, $relPath, $tempZip, basename($fullPath));
            } catch (\Throwable $exception) {
                @unlink($tempZip);
                if (!$inline) $service->releaseDownload($hash);
                return $this->failWith($exception, 422);
            }

            // Clean up after the response is sent.
            register_shutdown_function(static function () use ($tempZip): void {
                @unlink($tempZip);
            });

            return $this->response->download($tempZip, null)
                ->setFileName(DownloadHeaders::filename($zipName, 'shared.zip'))
                ->setHeader('Content-Type', 'application/zip')
                ->setHeader('Content-Disposition', DownloadHeaders::contentDisposition('attachment', $zipName))
                ->setHeader('X-Content-Type-Options', 'nosniff');
        }

        $filename = basename($fullPath);
        try {
            $stream = $fs->openReadStream($relPath);
        } catch (\Exception) {
            if (!$inline) $service->releaseDownload($hash);
            return $this->failNotFound();
        }
        $mime = mime_content_type($stream) ?: 'application/octet-stream';
        $disposition = $inline && DownloadHeaders::isSafeInline($filename, $mime) ? 'inline' : 'attachment';

        return (new StreamDownloadResponse(DownloadHeaders::filename($filename), $stream))
            ->setHeader('Content-Type', $mime)
            ->setHeader('X-Content-Type-Options', 'nosniff')
            ->setHeader('Content-Disposition', DownloadHeaders::contentDisposition($disposition, $filename));
    }

    // JSON API for the shared view (listing subfolders)
    public function ls(string $hash)
    {
        $service = new ShareService();
        if (!$service->isValidHash($hash)) return $this->failNotFound();
        $share = $service->getShare($hash);
        if (!$share) return $this->failNotFound();

        // Password check
        if (!$this->isShareVerified($hash, $share)) {
            return $this->failForbidden();
        }

        [, $basePath] = $this->resolveSharePaths($share);
        if (is_file($basePath)) {
            return $this->failForbidden();
        }

        $subPath = $this->request->getGet('path') ?? '';
        $subPath = ltrim($subPath, '/');
        if ($this->isHiddenSharePath($subPath)) {
            return $this->failNotFound();
        }
        $isUploadMode = ($share['mode'] ?? 'read') === 'upload';

        try {
            $fs = new LocalAdapter($basePath);
            // Upload-mode shares are blind drop boxes: anonymous uploaders
            // never see what the owner or other uploaders stored there.
            $items = $isUploadMode ? [] : $fs->listDirectory($subPath, false);
            // Do not expose local account/group names or permission bits on a
            // public share. They are useful to administrators but disclose
            // host details to unauthenticated visitors.
            $items = array_map(static function (array $item): array {
                unset($item['owner'], $item['group'], $item['perms']);
                return $item;
            }, $items);
            $policy = null;
            if ($isUploadMode) {
                $policy = $this->uploadLimits(SharePolicy::current(), $basePath, $share);
            }
            return $this->respond([
                'items' => $items,
                'upload_policy' => $policy,
            ]);
        } catch (\Exception $e) {
            return $this->failWith($e);
        }
    }

    /**
     * Public upload endpoint for upload-mode shares.
     */
    public function upload(string $hash)
    {
        $service = new ShareService();
        if (!$service->isValidHash($hash)) return $this->failNotFound();
        $throttler = \Config\Services::throttler();
        $uploadThrottleKey = 'share-upload-' . $hash . '-' . hash('sha256', $this->request->getIPAddress());
        if ($throttler->check($uploadThrottleKey, 30, MINUTE) === false) {
            LogService::log('Share Upload Throttled', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'Public share upload rate limit exceeded', 'Public');
            return $this->fail('Too many requests. Please slow down.', 429);
        }

        $share = $service->getShare($hash);
        if (!$share) {
            return $this->failNotFound();
        }

        // Password check
        if (!$this->isShareVerified($hash, $share)) {
            LogService::log('Share Upload Forbidden', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'Upload blocked: password not verified', 'Public');
            return $this->failForbidden();
        }

        if (($share['mode'] ?? 'read') !== 'upload') {
            LogService::log('Share Upload Forbidden', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'Upload blocked: share is not upload mode', 'Public');
            return $this->failForbidden('Uploads are not allowed for this share.');
        }

        $sharePolicy = SharePolicy::current();
        if (!$sharePolicy->allowsUploads()) {
            return $this->failForbidden('Public uploads are disabled.');
        }

        [, $basePath] = $this->resolveSharePaths($share);
        if (!is_dir($basePath)) {
            return $this->failForbidden();
        }

        $subPath = (string)($this->request->getPost('path') ?? '');
        $subPath = ltrim($subPath, '/');
        try {
            FileNamePolicy::forVisitors()->assertSafePath($subPath, true);
        } catch (\Throwable $e) {
            return $this->failWith($e);
        }

        $file = $this->request->getFile('file');
        if (!$file || !$file->isValid()) {
            $tooLarge = $file && in_array($file->getError(), [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
            if ($tooLarge) return $this->fail('Upload exceeds the configured size limit.', 413);
            return $this->fail($file ? $file->getErrorString() : 'No file uploaded');
        }

        try {
            $policy = $this->uploadLimits($sharePolicy, $basePath, $share);

            $fileSize = (int)$file->getSize();
            if ($policy['max_file_bytes'] > 0 && $fileSize > $policy['max_file_bytes']) {
                return $this->fail("File exceeds the maximum allowed upload size of {$policy['max_file_mb']} MB.");
            }

            $name = $this->sanitizePublicUploadFilename((string)$file->getClientName());
            if (!FileNamePolicy::forVisitors()->isAllowed($name, $policy['allowed_extensions'])) {
                $label = $policy['allowed_extensions_label'];
                return $this->fail('File type not allowed.' . ($label === '' ? '' : " Allowed types: {$label}."), 422);
            }

            $pending = [];
            $lock = config('Storage')->runtime . '/share-upload-' . $hash . '.lock';
            $rejected = OperationLock::run($lock, function () use ($sharePolicy, $basePath, $share, $fileSize, $subPath, $name, $file, $hash, &$pending): ?ResponseInterface {
                $policy = $this->uploadLimits($sharePolicy, $basePath, $share);
                $quotaBytes = (int)$policy['quota_bytes'];
                $quotaUsed = (int)$policy['quota_used_bytes'];
                if ($quotaBytes > 0 && ($quotaUsed + $fileSize) > $quotaBytes) {
                    return $this->fail('Upload would exceed the share quota.', 400);
                }

                $maxFiles = (int)$policy['max_files'];
                $filesUsed = (int)$policy['files_used'];
                if ($maxFiles > 0 && ($filesUsed + 1) > $maxFiles) {
                    return $this->fail('Upload would exceed the maximum number of files for this share.', 400);
                }

                $fs = new LocalAdapter($basePath);
                $targetDir = $fs->resolvePath($subPath);
                if (!is_dir($targetDir)) {
                    return $this->fail('Target directory does not exist.');
                }
                \App\Services\PrivateFileTree::assertNoSymlinks($targetDir, 'Upload path contains a symbolic link.');
                if (is_link($targetDir . DIRECTORY_SEPARATOR . $name)) {
                    return $this->fail('Unable to store uploaded file.', 409);
                }

                $quarantine = new \App\Services\UploadQuarantineService();
                if ($quarantine->enabled()) {
                    // The public share upload is moved to a private staging
                    // file first; it is never visible in the share before a
                    // scanner has explicitly approved it.
                    $incoming = $quarantine->incomingPath();
                    try {
                        if (!$file->move(dirname($incoming), basename($incoming), false)) {
                            return $this->fail('Unable to stage uploaded file for security scanning.', 500);
                        }
                        $pending = $quarantine->stage($incoming, $targetDir . DIRECTORY_SEPARATOR . $name, [
                            'owner' => 'Public',
                            'filename' => $name,
                            'relative_path' => $subPath,
                            'share_hash' => $hash,
                            'conflict' => 'keep_both',
                            'source' => 'public-share-upload',
                        ]);
                    } finally {
                        if (is_file($incoming)) {
                            @unlink($incoming);
                        }
                    }
                } elseif (!$this->storeUpload($file, $targetDir . DIRECTORY_SEPARATOR . $name)) {
                    return $this->fail('Unable to store uploaded file.', 500);
                }
                return null;
            });
            if ($rejected !== null) return $rejected;
            $service->countUpload($hash);
            $postPolicy = $this->uploadLimits($sharePolicy, $basePath, $share);

            if (($pending['status'] ?? '') === 'pending') {
                LogService::log('Share Upload Quarantined', ShareService::auditName($service->getShareRaw($hash) ?? ['hash' => $hash]), 'File: ' . $subPath . '/' . $name, 'Public');
                return $this->respond([
                    'status' => 'pending_scan',
                    'quarantine_id' => $pending['id'],
                    'name' => $name,
                    'path' => $subPath,
                    'upload_policy' => $postPolicy,
                ], 202);
            }

            return $this->respond([
                'status' => 'success',
                'name' => $name,
                'path' => $subPath,
                'upload_policy' => $postPolicy,
            ]);
        } catch (\Exception $e) {
            return $this->failWith($e);
        }
    }

    /**
     * Resolve root and absolute base path for a share.
     *
     * @return array{0: string, 1: string}
     */
    private function resolveSharePaths(array $share): array
    {
        try {
            $paths = (new ShareService())->resolveSharePaths($share);
        } catch (\RuntimeException $exception) {
            LogService::log('Share Access Denied', ShareService::auditName($share), 'Share owner or namespace is no longer authorized', 'Public');
            throw \CodeIgniter\Exceptions\PageNotFoundException::forPageNotFound('Link expired or invalid.');
        }
        // The owner may have deleted, renamed or replaced the shared item.
        if (!file_exists($paths[1])) {
            throw \CodeIgniter\Exceptions\PageNotFoundException::forPageNotFound('Shared content missing.');
        }
        return $paths;
    }

    /** @return array<string, mixed> */
    private function uploadLimits(SharePolicy $policy, string $basePath, array $share): array
    {
        return $policy->uploadLimits((string)($share['mode'] ?? 'read'), $this->collectUsageStats($basePath));
    }

    /**
     * Collect recursive usage stats for a share directory.
     *
     * @return array{bytes: int, files: int}
     */
    private function collectUsageStats(string $basePath): array
    {
        if (!file_exists($basePath)) {
            return ['bytes' => 0, 'files' => 0];
        }

        if (is_file($basePath)) {
            return [
                'bytes' => (int)@filesize($basePath),
                'files' => 1,
            ];
        }

        $bytes = 0;
        $files = 0;
        $entries = 0;
        $resourcePolicy = new ResourcePolicy();
        $budget = $resourcePolicy->startOperation();

        try {
            $iterator = new \RecursiveIteratorIterator(
                new \RecursiveDirectoryIterator($basePath, \FilesystemIterator::SKIP_DOTS)
            );

            foreach ($iterator as $item) {
                $budget->tick();
                if (++$entries > $resourcePolicy->maxDirectoryEntries()) {
                    throw new \RuntimeException('Share usage exceeds the configured resource limit.');
                }
                if ($item->isLink()) {
                    throw new \RuntimeException('Share usage cannot be calculated for symbolic links.');
                }
                if (!$item->isFile()) {
                    continue;
                }
                $files++;
                $bytes += (int)$item->getSize();
            }
        } catch (\Throwable $e) {
            throw new \RuntimeException('Unable to verify share upload quota.', 0, $e);
        }

        return ['bytes' => $bytes, 'files' => $files];
    }

    /** Hidden entries are not listed, so they are neither checked nor published. */
    private function assertNoLinksBelow(string $directory): void
    {
        $budget = (new ResourcePolicy())->startOperation();
        $iterator = new \RecursiveIteratorIterator(
            new \RecursiveCallbackFilterIterator(
                new \RecursiveDirectoryIterator($directory, \FilesystemIterator::SKIP_DOTS),
                static fn(\SplFileInfo $item): bool => !str_starts_with($item->getFilename(), '.')
            ),
            \RecursiveIteratorIterator::SELF_FIRST
        );
        foreach ($iterator as $item) {
            $budget->tick();
            if ($item->isLink()) {
                throw new \RuntimeException('Refusing to expose symbolic links in a public share archive.');
            }
        }
    }

    /** Store an upload under a free name without following a folder that was replaced since the check. */
    private function storeUpload(\CodeIgniter\HTTP\Files\UploadedFile $file, string $target): bool
    {
        $input = fopen($file->getTempName(), 'rb');
        if ($input === false) return false;
        try {
            $target = $file->getDestination($target);
            return DirectoryAnchor::replace($target, static function ($output) use ($input): void {
                if (stream_copy_to_stream($input, $output) !== fstat($input)['size']) throw new \RuntimeException('Unable to store uploaded file.');
            }, DirectoryAnchor::modeFor($target));
        } finally {
            fclose($input);
        }
    }

    private function pathBelow(string $root, string $path): string
    {
        if (!PathPolicy::isWithinRoot($root, $path)) throw \CodeIgniter\Exceptions\PageNotFoundException::forPageNotFound('Shared content missing.');
        return trim(str_replace('\\', '/', substr($path, strlen(rtrim($root, '/\\')))), '/');
    }

    private function isShareVerified(string $hash, array $share): bool
    {
        if (empty($share['password_hash'])) {
            return true;
        }

        $value = session('share_verified_' . $hash);
        if (!is_array($value)) {
            return false;
        }

        $expiresAt = (int)($value['expires_at'] ?? 0);
        if ($expiresAt <= time()) {
            session()->remove('share_verified_' . $hash);
            return false;
        }

        $shareExpiresAt = (int)($share['expires_at'] ?? 0);
        if ($shareExpiresAt > 0 && $expiresAt > $shareExpiresAt) {
            session()->remove('share_verified_' . $hash);
            return false;
        }

        // A changed password also ends the access of visitors who entered the previous one.
        if (!hash_equals($this->passwordFingerprint($share), (string)($value['password'] ?? ''))) {
            session()->remove('share_verified_' . $hash);
            return false;
        }

        return true;
    }

    /** Identifies the password of a link in the session without storing its hash there. */
    private function passwordFingerprint(array $share): string
    {
        return hash('sha256', (string)($share['password_hash'] ?? ''));
    }

    /** Hidden entries (dotfiles and dot-directories) are never served from a shared folder. */
    private function isHiddenSharePath(string $relative): bool
    {
        foreach (explode('/', str_replace('\\', '/', $relative)) as $component) {
            if ($component !== '' && $component !== '.' && str_starts_with($component, '.')) {
                return true;
            }
        }

        return false;
    }

    private function sanitizePublicUploadFilename(string $filename): string
    {
        $filename = basename(str_replace('\\', '/', $filename));
        if ($filename === '' || $filename === '.' || $filename === '..') {
            throw new \RuntimeException('Invalid filename.');
        }

        if (strlen($filename) > 255 || preg_match('/[\x00-\x1F\x7F]/', $filename)) {
            throw new \RuntimeException('Invalid filename.');
        }

        return FileNamePolicy::forVisitors()->assertSafe($filename);
    }
}
