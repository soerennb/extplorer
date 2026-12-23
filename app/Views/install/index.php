<?php
/**
 * @var \App\Services\BundleTranslations $texts
 * @var list<array{label: string, ok: bool, optional: bool, hint: string}> $checks
 * @var string $claimTokenPath
 * @var bool $tokenAccepted
 * @var bool $formReady
 * @var string $username
 * @var string $error
 * @var string|null $errorField
 */
$invalid = static fn(string $field): string => $errorField === $field ? ' aria-invalid="true"' : '';
// The first field that still needs an answer.
$focus = $errorField ?? ($tokenAccepted ? 'password' : 'claim_token');
$focused = static fn(string $field): string => $focus === $field ? ' autofocus' : '';
$class = static fn(string $field): string => 'form-control' . ($errorField === $field ? ' is-invalid' : '');
?>
<?= view('install/head', ['texts' => $texts, 'title' => $texts->get('install_title')]) ?>
<body>
    <main class="install-card">
        <h1 class="h3 mb-4"><?= esc($texts->get('install_title')) ?></h1>

        <?php if ($error !== ''): ?>
            <div class="alert alert-danger" role="alert"><?= esc($error) ?></div>
        <?php endif; ?>

        <h2 class="h5"><?= esc($texts->get('install_checks')) ?></h2>
        <ul class="list-group mb-4">
            <?php foreach ($checks as $check): ?>
            <li class="list-group-item d-flex justify-content-between align-items-start gap-3">
                <span>
                    <?= esc($check['label']) ?>
                    <?php if (!$check['ok']): ?><span class="d-block small text-muted"><?= esc($check['hint']) ?></span><?php endif; ?>
                </span>
                <?php if ($check['ok']): ?>
                    <span class="text-success-emphasis text-nowrap"><i class="ri-check-line me-1" aria-hidden="true"></i><?= esc($texts->get('install_check_ok')) ?></span>
                <?php elseif ($check['optional']): ?>
                    <span class="text-warning-emphasis text-nowrap"><i class="ri-alert-line me-1" aria-hidden="true"></i><?= esc($texts->get('install_check_optional')) ?></span>
                <?php else: ?>
                    <span class="text-danger-emphasis fw-semibold text-nowrap"><i class="ri-close-line me-1" aria-hidden="true"></i><?= esc($texts->get('install_check_failed')) ?></span>
                <?php endif; ?>
            </li>
            <?php endforeach; ?>
        </ul>

        <?php if ($formReady): ?>
            <form action="<?= site_url('install/create') ?>" method="post">
                <?= csrf_field() ?>
                <h2 class="h5"><?= esc($texts->get('install_admin_heading')) ?></h2>
                <?php if ($tokenAccepted): ?>
                <p class="text-success-emphasis"><i class="ri-check-line me-1" aria-hidden="true"></i><?= esc($texts->get('install_token_accepted')) ?></p>
                <?php else: ?>
                <div class="mb-3">
                    <label class="form-label" for="install-token"><?= esc($texts->get('install_token')) ?></label>
                    <input type="password" id="install-token" name="claim_token" class="<?= $class('claim_token') ?>" required minlength="64" autocomplete="off" aria-describedby="install-token-hint"<?= $invalid('claim_token') . $focused('claim_token') ?>>
                    <div class="form-text" id="install-token-hint">
                        <?= esc($texts->get('install_token_hint')) ?>
                        <code class="d-block text-break user-select-all"><?= esc($claimTokenPath) ?></code>
                        <?php if (str_starts_with($claimTokenPath, 'EXTPLORER_WRITE_PATH')): ?>
                        <?= esc($texts->get('install_token_hint_path')) ?>
                        <code class="d-block text-break user-select-all">cat "$EXTPLORER_WRITE_PATH/<?= esc(basename($claimTokenPath)) ?>"</code>
                        <?php endif; ?>
                    </div>
                </div>
                <?php endif; ?>
                <div class="mb-3">
                    <label class="form-label" for="install-username"><?= esc($texts->get('username')) ?></label>
                    <input type="text" id="install-username" name="username" class="<?= $class('username') ?>" value="<?= esc($username) ?>" required maxlength="64" pattern="[a-zA-Z0-9][a-zA-Z0-9._\-]{2,63}" title="<?= esc($texts->get('admin_users_username_hint')) ?>" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="install-username-hint"<?= $invalid('username') . $focused('username') ?>>
                    <div class="form-text" id="install-username-hint"><?= esc($texts->get('admin_users_username_hint')) ?></div>
                </div>
                <div class="mb-4">
                    <label class="form-label" for="install-password"><?= esc($texts->get('password')) ?></label>
                    <div class="input-group">
                        <input type="password" id="install-password" name="password" class="<?= $class('password') ?>" required minlength="12" maxlength="72" autocomplete="new-password" aria-describedby="install-password-hint"<?= $invalid('password') . $focused('password') ?>>
                        <?= view('password_toggle', ['for' => 'install-password', 'show' => $texts->get('show_password'), 'hide' => $texts->get('hide_password')]) ?>
                    </div>
                    <div class="form-text" id="install-password-hint"><?= esc($texts->get('install_password_hint')) ?></div>
                </div>
                <button type="submit" class="btn btn-primary w-100"><?= esc($texts->get('install_submit')) ?></button>
            </form>
        <?php else: ?>
            <div class="alert alert-warning"><?= esc($texts->get('install_fix_checks')) ?></div>
            <a href="<?= site_url('install') ?>" class="btn btn-primary"><?= esc($texts->get('install_check_again')) ?></a>
        <?php endif; ?>
    </main>
    <script src="<?= base_url('assets/js/password-toggle.js?v=' . config('App')->version) ?>"></script>
</body>
</html>
