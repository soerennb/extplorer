<?php $pageLocale = is_string($locale ?? null) && $locale !== '' ? $locale : 'en'; ?>
<!DOCTYPE html>
<html lang="<?= esc($pageLocale) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 shared link">
    <?php
        $translations = is_array($translations ?? null) ? $translations : [];
        $st = static function (string $key, string $fallback = '') use ($translations): string {
            $value = $translations[$key] ?? null;
            if (is_string($value) && $value !== '') {
                return $value;
            }
            return $fallback !== '' ? $fallback : $key;
        };
        $reason = is_string($reason ?? null) ? $reason : 'invalid';
        $sharedPageTitle = $st('shared_link_unavailable_title', 'Link unavailable') . ' - eXtplorer 3';
        $reasonMessage = $reason === 'expired'
            ? $st('shared_link_expired_desc', 'This shared link has expired. Ask the sender for a new link.')
            : ($reason === 'used_up' ? $st('shared_link_used_up_desc', 'This link has reached its number of downloads. Ask the sender for a new link.') : ($reason === 'missing' ? $st('shared_link_missing_desc', 'The shared content is no longer available. Ask the sender for a new link.') : ($reason === 'removed'
                ? $st('shared_link_removed_desc', 'This shared link was removed or revoked. Ask the sender for a new link.')
                : $st('shared_link_invalid_desc', 'This shared link is invalid. Check the address or ask the sender for a new link.'))));
    ?>
    <title><?= esc($sharedPageTitle) ?></title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; background: var(--ext-canvas); }
        body {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.25rem;
            background:
                radial-gradient(circle at 15% 10%, rgba(37, 99, 235, 0.12), transparent 32%),
                radial-gradient(circle at 85% 90%, rgba(249, 115, 22, 0.1), transparent 28%),
                var(--ext-canvas);
        }
        .shared-invalid-card {
            width: 100%;
            max-width: 480px;
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius-lg);
            box-shadow: var(--app-shadow-md);
            overflow: hidden;
        }
        .shared-invalid-brand {
            padding: 1.25rem 1.5rem;
            background: var(--app-brand-gradient);
        }
        .shared-invalid-logo { width: 140px; height: auto; }
        .shared-invalid-icon {
            width: 68px;
            height: 68px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: var(--bs-warning-bg-subtle);
            color: var(--bs-warning-text-emphasis);
            font-size: 2rem;
            margin-bottom: 0.75rem;
        }
    </style>
</head>
<body>
    <main class="card shared-invalid-card">
        <div class="shared-invalid-brand">
            <img src="<?= base_url('logo-compact-dark.svg') ?>" alt="eXtplorer 3" class="shared-invalid-logo" width="140" height="35">
        </div>
        <div class="card-body p-4 p-md-5 text-center">
            <div class="shared-invalid-icon" aria-hidden="true"><i class="ri-link-unlink"></i></div>
            <h1 class="h4 mb-2"><?= esc($st('shared_link_unavailable_title', 'Link unavailable')) ?></h1>
            <p class="text-muted mb-3"><?= esc($reasonMessage) ?></p>
            <p class="small text-muted mb-0"><?= esc($st('shared_via', 'Shared via eXtplorer')) ?></p>
        </div>
    </main>
</body>
</html>
