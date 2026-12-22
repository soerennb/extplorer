<?php
/**
 * @var \App\Services\BundleTranslations $texts
 * @var string $title
 */
?>
<!DOCTYPE html>
<html lang="<?= esc($texts->locale) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= esc($title) ?></title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <style <?= csp_style_nonce() ?>>
        body { background: var(--ext-canvas); padding: 3rem 1rem; }
        .install-card {
            max-width: 600px;
            margin: 0 auto;
            padding: 1.5rem;
            background: var(--bs-body-bg);
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius-lg);
            box-shadow: var(--app-shadow-md);
        }
        .install-card .form-control, .install-card .btn { min-height: 44px; }
    </style>
</head>
