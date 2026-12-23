<?php
/** @var string $hash */
?>
<?php $pageLocale = is_string($locale ?? null) && $locale !== '' ? $locale : 'en'; ?>
<!DOCTYPE html>
<html lang="<?= esc($pageLocale) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 protected share">
    <?php
        $translations = is_array($translations ?? null) ? $translations : [];
        $st = static function (string $key, string $fallback = '') use ($translations): string {
            $value = $translations[$key] ?? null;
            if (is_string($value) && $value !== '') {
                return $value;
            }
            return $fallback !== '' ? $fallback : $key;
        };
        $sharedPageTitle = $st('shared_page_title', 'Shared - eXtplorer');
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
        .shared-password-card {
            width: 100%;
            max-width: 430px;
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius-lg);
            box-shadow: var(--app-shadow-md);
            overflow: hidden;
        }
        .shared-password-brand {
            padding: 1.25rem 1.5rem;
            background: var(--app-brand-gradient);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .shared-password-logo { width: 140px; height: auto; }
        .shared-password-icon { font-size: 2.1rem; color: var(--bs-primary); line-height: 1; }
        .shared-password-card .form-control,
        .shared-password-card .btn { min-height: 44px; border-radius: var(--app-radius-sm); }
    </style>
</head>
<body>
    <main class="card shared-password-card">
        <div class="shared-password-brand">
            <img src="<?= base_url('logo-compact-dark.svg') ?>" alt="eXtplorer 3" class="shared-password-logo" width="140" height="35">
            <span class="badge rounded-pill bg-light text-dark"><?= esc($st('shared_protected_share', 'Protected share')) ?></span>
        </div>
        <div class="card-body p-4 text-center">
            <div class="shared-password-icon mb-2">
                <i class="ri-lock-2-line" aria-hidden="true"></i>
            </div>
            <h1 class="h4 mb-2"><?= esc($st('shared_password_required', 'Password Required')) ?></h1>
            <p class="text-muted small mb-4"><?= esc($st('shared_password_context', 'This link is password protected. Enter the password to continue.')) ?></p>

            <?php if (session()->getFlashdata('error')): ?>
                <div class="alert alert-danger small" role="alert"><?= esc(session()->getFlashdata('error')) ?></div>
            <?php endif; ?>

            <form action="<?= site_url('s/' . $hash . '/auth') ?>" method="post">
                <?= csrf_field() ?>
                <input type="hidden" name="username" autocomplete="username" value="<?= esc($hash) ?>">
                <div class="mb-3 text-start">
                    <label class="form-label" for="sharedPasswordInput"><?= esc($st('password', 'Password')) ?></label>
                    <div class="input-group">
                    <input
                        id="sharedPasswordInput"
                        type="password"
                        name="password"
                        class="form-control"
                        placeholder="<?= esc($st('shared_password_placeholder', 'Enter password')) ?>"
                        autocomplete="current-password"
                        required
                        autofocus
                    >
                    <?= view('password_toggle', ['for' => 'sharedPasswordInput', 'show' => $st('show_password', 'Show password'), 'hide' => $st('hide_password', 'Hide password')]) ?>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary w-100"><?= esc($st('shared_unlock', 'Unlock')) ?></button>
            </form>
            <p class="small text-muted mt-3 mb-0"><?= esc($st('shared_password_help', 'Ask the sender for the password if you do not have it.')) ?></p>
        </div>
    </main>
    <script src="<?= base_url('assets/js/password-toggle.js?v=' . config('App')->version) ?>"></script>
</body>
</html>
