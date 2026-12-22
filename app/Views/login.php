<?php
/** @var array<string, string>|null $login_t */
$login_t ??= [];
$lt = static fn(string $key, string $fallback = ''): string => $login_t[$key] ?? $fallback ?: $key;
$second_step ??= null;
$recovery ??= false;
$login_has_error = (bool) session()->getFlashdata('error');
$login_username = (string)(old('username') ?? session()->getFlashdata('login_username') ?? '');
?>
<!DOCTYPE html>
<html lang="<?= esc($login_locale ?? 'en') ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 sign in">
    <title><?= esc($lt('login_title', 'Login - eXtplorer 3')) ?></title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/brand-logo.css?v=' . config('App')->version) ?>">
    <script src="<?= base_url('assets/js/brand-logo.js?v=' . config('App')->version) ?>" defer></script>
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; }
        body {
            margin: 0;
            background:
                radial-gradient(circle at 12% 8%, rgba(37, 99, 235, 0.15), transparent 34%),
                radial-gradient(circle at 88% 92%, rgba(249, 115, 22, 0.12), transparent 30%),
                var(--ext-canvas);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.25rem;
        }
        [data-bs-theme="dark"] body {
            background:
                radial-gradient(circle at 12% 8%, rgba(59, 130, 246, 0.2), transparent 36%),
                radial-gradient(circle at 88% 92%, rgba(249, 115, 22, 0.12), transparent 32%),
                var(--ext-canvas);
        }
        .login-shell {
            width: min(1020px, 96vw);
            border-radius: var(--app-radius-xl);
            overflow: hidden;
            border: 1px solid var(--bs-border-color);
            box-shadow: var(--app-shadow-md);
            background: var(--bs-body-bg);
            color: var(--bs-body-color);
        }
        .login-side {
            position: relative;
            overflow: hidden;
            background: var(--app-brand-gradient);
            color: #e8effa;
            min-height: 100%;
        }
        .login-side::before {
            content: "";
            position: absolute;
            width: 280px;
            height: 280px;
            right: -110px;
            top: -120px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(249, 115, 22, 0.38), transparent 68%);
            pointer-events: none;
        }
        .login-side::after {
            content: "";
            position: absolute;
            inset: 0;
            background-image:
                linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
            background-size: 42px 42px;
            mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent 72%);
            pointer-events: none;
        }
        .login-side > * { position: relative; z-index: 1; }
        .login-side .badge {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #f2f6fd;
            font-weight: 500;
        }
        .login-panel {
            background: var(--bs-body-bg);
            color: var(--bs-body-color);
        }
        .login-logo { width: 240px; max-width: 82%; height: auto; }
        .login-subtitle { color: var(--bs-secondary-color); }
        .form-hint { color: var(--bs-secondary-color); }
        .login-security-note { color: #dbe7fb; font-weight: 500; }
        .login-mobile-brand { display: none; align-items: center; gap: 0.6rem; margin-bottom: 1.25rem; }
        .login-mobile-logo { width: 176px; max-width: 70%; height: auto; }
        .login-shell .form-control,
        .login-shell .form-select,
        .login-shell .btn { min-height: 44px; border-radius: var(--app-radius-sm); }
        .login-shell .input-group-text { border-radius: var(--app-radius-sm) 0 0 var(--app-radius-sm); }
        .login-shell .form-control:focus { border-color: rgba(var(--bs-primary-rgb), 0.65); box-shadow: 0 0 0 0.2rem rgba(var(--bs-primary-rgb), 0.16); }
        .login-shell .btn-primary { box-shadow: 0 8px 20px rgba(37, 99, 235, 0.24); }
        .login-shell .form-check { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; min-height: 44px; }
        .login-shell .form-check-input { width: 1.5rem; height: 1.5rem; margin-top: 0; flex: 0 0 auto; }
        .login-shell .form-check-label { flex: 1; display: inline-flex; align-items: center; min-height: 44px; }
        .login-shell .form-check .form-text { flex: 1 0 100%; }
        .remote-card { background: var(--bs-tertiary-bg); border: 1px solid var(--bs-border-color); }
        .remote-test-status { margin-top: 0.75rem; }
        .btn-check:checked + .btn-outline-primary {
            background-color: var(--ext-blue-600);
            border-color: var(--ext-blue-600);
            color: #fff;
        }
        @media (max-width: 991.98px) {
            body { min-height: 100%; height: auto; padding: 1rem; }
            .login-side { display: none !important; }
            .login-shell { border-radius: var(--app-radius-lg); }
            .login-mobile-brand { display: flex; }
        }
    </style>
</head>
<body>
    <main class="login-shell">
        <h1 class="visually-hidden"><?= esc($lt('login_sign_in', 'Sign in')) ?> – eXtplorer 3</h1>
        <div class="row g-0">
            <div class="col-lg-5 login-side p-4 p-lg-5 d-flex flex-column justify-content-between">
                <div>
                    <?= view('partials/brand_logo', [
                        'brand_id' => 'login-side-logo',
                        'brand_class' => 'brand-logo--on-dark login-logo mb-4' . ($login_has_error ? ' is-error' : ''),
                        'brand_interactive' => true,
                    ]) ?>
                    <h2 class="fw-semibold mb-2"><?= esc($lt('login_welcome_back', 'Welcome back')) ?></h2>
                    <p class="mb-4"><?= esc($lt('login_intro', 'Secure, fast file access across local and remote mounts.')) ?></p>
                    <div class="d-flex flex-wrap gap-2">
                        <span class="badge rounded-pill px-3 py-2"><?= esc($lt('login_tag_versioned_edits', 'Versioned edits')) ?></span>
                        <span class="badge rounded-pill px-3 py-2"><?= esc($lt('login_tag_smart_sharing', 'Smart sharing')) ?></span>
                        <span class="badge rounded-pill px-3 py-2"><?= esc($lt('login_tag_mounts_webdav', 'Mounts & WebDAV')) ?></span>
                    </div>
                </div>
                <div class="small login-security-note">
                    <i class="ri-shield-check-line me-1" aria-hidden="true"></i> <?= esc($lt('login_security_note', 'Enforced CSP, 2FA, and access controls')) ?>
                </div>
            </div>
            <div class="col-lg-7 login-panel p-4 p-lg-5">
                <div class="login-mobile-brand">
                    <?= view('partials/brand_logo', [
                        'brand_id' => 'login-mobile-logo',
                        'brand_class' => 'login-mobile-logo' . ($login_has_error ? ' is-error' : ''),
                        'brand_interactive' => true,
                    ]) ?>
                </div>
                <div class="d-flex justify-content-between align-items-start mb-4">
                    <div>
                        <h2 class="h3 fw-semibold mb-1"><?= esc($second_step !== null ? $lt('login_second_step_title', 'Confirm sign-in') : $lt('login_sign_in', 'Sign in')) ?></h2>
                        <div class="login-subtitle"><?= esc($second_step !== null ? str_replace('{name}', $second_step, $lt('login_second_step_subtitle', 'The password for {name} is correct. Now enter your code.')) : (!empty($remote_login_enabled)
                            ? $lt('login_subtitle', 'Choose a connection mode and continue.')
                            : $lt('login_subtitle_local', 'Sign in to continue.'))) ?></div>
                    </div>
                    <span class="badge text-bg-light border">eXtplorer 3</span>
                </div>

                <?php if (session()->getFlashdata('error')): ?>
                    <div class="alert alert-danger" role="alert"><?= esc(session()->getFlashdata('error')) ?></div>
                <?php endif; ?>
                <?php if (session()->getFlashdata('message')): ?>
                    <div class="alert alert-success" role="status"><?= esc(session()->getFlashdata('message')) ?></div>
                <?php endif; ?>
                <?php if (!empty($expired)): ?>
                    <div class="alert alert-warning" role="status"><?= esc($lt('login_session_expired_hint', 'Your session has expired. Sign in again to continue where you left off.')) ?></div>
                <?php endif; ?>

                <?php if (!empty($external_providers)): ?>
                <div class="d-grid gap-2 mb-4">
                    <?php foreach ($external_providers as $provider_id => $provider_label): ?>
                    <a class="btn btn-outline-primary" href="<?= esc(site_url('login/external/' . $provider_id) . '?' . http_build_query(['return' => $return_to ?? site_url('/')])) ?>">
                        <?= esc($lt('external_auth_sign_in', 'Sign in with')) ?> <?= esc($provider_label) ?>
                    </a>
                    <?php endforeach; ?>
                </div>
                <?php endif; ?>
                <?php if ($second_step !== null): ?>
                <form action="<?= site_url('login/verify') ?>" method="post">
                    <?= csrf_field() ?>
                    <?php if ($recovery): ?><input type="hidden" name="recovery" value="1"><?php endif; ?>
                    <div class="mb-4">
                        <label class="form-label" for="login_2fa_code"><?= esc($recovery ? $lt('login_second_step_recovery_code', 'Recovery code') : $lt('login_two_factor_code', 'Two-Factor Code')) ?></label>
                        <input type="text" name="2fa_code" id="login_2fa_code" class="form-control form-control-lg" required autofocus spellcheck="false" autocapitalize="none" aria-describedby="login_2fa_hint"<?= $login_has_error ? ' aria-invalid="true"' : '' ?>
                            <?= $recovery ? 'autocomplete="off"' : 'autocomplete="one-time-code" inputmode="numeric" placeholder="' . esc($lt('authenticator_code_hint', '123456'), 'attr') . '"' ?>>
                        <div class="form-text" id="login_2fa_hint"><?= esc($recovery ? $lt('login_second_step_recovery_hint', 'Each recovery code works once.') : $lt('login_two_factor_hint', 'Enter the code from your authenticator app.')) ?></div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg w-100" data-testid="login-verify"><?= esc($lt('login_submit', 'Sign in')) ?></button>
                    <div class="d-flex flex-wrap justify-content-between gap-3 mt-3">
                        <a href="<?= esc(site_url('login') . ($recovery ? '' : '?recovery=1')) ?>"><?= esc($recovery ? $lt('login_second_step_app_link', 'Use the authenticator app') : $lt('login_second_step_recovery_link', 'Use a recovery code')) ?></a>
                        <a href="<?= esc(site_url('login') . '?' . http_build_query(['restart' => 1, 'return' => $return_to ?? '/'])) ?>"><?= esc($lt('login_second_step_restart', 'Sign in with another account')) ?></a>
                    </div>
                </form>
                <?php else: ?>
                <form action="<?= site_url('login/auth') ?>" method="post">
                    <?= csrf_field() ?>
                    <input type="hidden" name="return" value="<?= esc($return_to ?? '/') ?>">
                    <div class="row g-3 mb-3">
                        <div class="col-md-6">
                            <label class="form-label" for="login_username"><?= esc($lt('username', 'Username')) ?></label>
                            <div class="input-group">
                                <span class="input-group-text" aria-hidden="true"><i class="ri-user-line"></i></span>
                                <input type="text" name="username" id="login_username" class="form-control" value="<?= esc($login_username) ?>" required<?= $login_username === '' ? ' autofocus' : '' ?> autocomplete="username">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label" for="login_password"><?= esc($lt('password', 'Password')) ?></label>
                            <div class="input-group">
                                <span class="input-group-text" aria-hidden="true"><i class="ri-lock-line"></i></span>
                                <input type="password" name="password" id="login_password" class="form-control" required<?= $login_username === '' ? '' : ' autofocus' ?> autocomplete="current-password">
                            </div>
                        </div>
                    </div>

                    <?php if (!empty($remote_login_enabled)): ?>
                    <div class="mb-3">
                        <label class="form-label fw-semibold"><?= esc($lt('login_connection_mode', 'Connection Mode')) ?></label>
                        <div class="btn-group btn-group-sm w-100" role="group" aria-label="<?= esc($lt('login_connection_mode', 'Connection Mode')) ?>">
                            <input type="radio" class="btn-check" name="mode" id="mode_local" value="local" checked>
                            <label class="btn btn-outline-primary" for="mode_local"><?= esc($lt('login_mode_local', 'Local')) ?></label>
                            <input type="radio" class="btn-check" name="mode" id="mode_ftp" value="ftp">
                            <label class="btn btn-outline-primary" for="mode_ftp">FTP</label>
                            <input type="radio" class="btn-check" name="mode" id="mode_ftps" value="ftps">
                            <label class="btn btn-outline-primary" for="mode_ftps">FTPS</label>
                            <input type="radio" class="btn-check" name="mode" id="mode_sftp" value="sftp">
                            <label class="btn btn-outline-primary" for="mode_sftp">SFTP</label>
                        </div>
                        <div class="form-hint small mt-1"><?= esc($lt('login_mode_ftp_hint', 'FTP/SFTP uses the username and password above. Private network hosts may require administrator allowlisting.')) ?></div>
                    </div>
                    <?php else: ?>
                    <input type="hidden" name="mode" value="local">
                    <?php endif; ?>

                    <?php if (!empty($remote_login_enabled)): ?>
                    <div id="remote_fields" class="collapse">
                        <div class="remote-card rounded-3 p-3 mb-4">
                            <div class="row g-3">
                                <div class="col-md-8">
                                    <label class="form-label" for="remote_host"><?= esc($lt('login_remote_host', 'Remote host')) ?></label>
                                    <div class="input-group">
                                        <span class="input-group-text" aria-hidden="true"><i class="ri-global-line"></i></span>
                                        <input type="text" name="remote_host" id="remote_host" class="form-control" placeholder="<?= esc($lt('login_remote_host_placeholder', 'files.example.com')) ?>" autocomplete="off" inputmode="url" spellcheck="false" autocapitalize="none">
                                    </div>
                                    <div class="form-text"><?= esc($lt('login_remote_host_hint', 'Use a hostname or IP address without protocol.')) ?></div>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label" for="remote_port"><?= esc($lt('login_remote_port', 'Port')) ?></label>
                                    <input type="number" name="remote_port" id="remote_port" class="form-control" value="21" min="1" max="65535" inputmode="numeric" autocomplete="off">
                                </div>
                            </div>
                            <div class="row g-3 mt-1">
                                <div class="col-md-4">
                                    <label class="form-label" for="remote_auth_method"><?= esc($lt('login_remote_auth_method', 'Authentication')) ?></label>
                                    <select name="remote_auth_method" id="remote_auth_method" class="form-select">
                                        <option value="password"><?= esc($lt('login_remote_auth_password', 'Password')) ?></option>
                                        <option value="private_key"><?= esc($lt('login_remote_auth_private_key', 'SFTP public key')) ?></option>
                                    </select>
                                </div>
                            </div>
                            <div id="remote_key_fields" class="row g-3 mt-1 d-none">
                                <div class="col-md-6">
                                    <label class="form-label" for="remote_private_key"><?= esc($lt('login_remote_private_key', 'Private key')) ?></label>
                                    <textarea name="remote_private_key" id="remote_private_key" class="form-control font-monospace" rows="4" autocomplete="off" spellcheck="false" placeholder="-----BEGIN OPENSSH PRIVATE KEY-----"></textarea>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label" for="remote_public_key"><?= esc($lt('login_remote_public_key', 'Public key')) ?></label>
                                    <textarea name="remote_public_key" id="remote_public_key" class="form-control font-monospace" rows="4" autocomplete="off" spellcheck="false" placeholder="ssh-ed25519 AAAA..."></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label" for="remote_private_key_passphrase"><?= esc($lt('login_remote_private_key_passphrase', 'Private-key passphrase')) ?></label>
                                    <input type="password" name="remote_private_key_passphrase" id="remote_private_key_passphrase" class="form-control" autocomplete="new-password">
                                </div>
                            </div>
                            <div class="mt-3">
                                <label class="form-label" for="remote_host_key_fingerprint"><?= esc($lt('login_remote_host_key_fingerprint', 'SFTP host-key fingerprint (required for SFTP)')) ?></label>
                                <input type="text" name="remote_host_key_fingerprint" id="remote_host_key_fingerprint" class="form-control" placeholder="SHA256:..." autocomplete="off" spellcheck="false">
                                <div class="form-text"><?= esc($lt('login_remote_host_key_fingerprint_hint', 'Use the SHA-256 fingerprint supplied by the server administrator.')) ?></div>
                            </div>
                            <div class="mt-3">
                                <label class="form-label" for="remote_tls_spki_pin"><?= esc($lt('login_remote_tls_spki_pin', 'FTPS certificate SHA-256 pin (optional)')) ?></label>
                                <input type="text" name="remote_tls_spki_pin" id="remote_tls_spki_pin" class="form-control" placeholder="AA:BB:..." autocomplete="off" spellcheck="false">
                                <div class="form-text"><?= esc($lt('login_remote_tls_spki_pin_hint', 'The system CA store is always checked in strict mode.')) ?></div>
                            </div>
                            <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
                                <button type="button" class="btn btn-outline-primary btn-sm" id="test_remote_connection">
                                    <i class="ri-plug-line me-1" aria-hidden="true"></i><?= esc($lt('test_connection', 'Test connection')) ?>
                                </button>
                                <span class="small text-muted"><?= esc($lt('login_remote_test_hint', 'The test validates host policy, port reachability, and credentials before login.')) ?></span>
                            </div>
                            <div id="remote_test_status" class="alert d-none py-2 small remote-test-status" role="status"></div>
                        </div>
                    </div>
                    <?php endif; ?>

                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" name="remember_me" value="1" id="remember_me" <?= old('remember_me') === '1' ? 'checked' : '' ?>>
                        <label class="form-check-label" for="remember_me"><?= esc($lt('remember_me', 'Remember me on this device')) ?></label>
                        <div class="form-text" id="remember_me_hint"><?= esc($lt('remember_me_hint', 'Keeps local sign-in active for 30 days. Do not use this on shared devices.')) ?></div>
                    </div>

                    <button type="submit" class="btn btn-primary btn-lg w-100" data-testid="login-submit"><?= esc($lt('login_submit', 'Sign in')) ?></button>
                </form>
                <?php endif; ?>
            </div>
        </div>
    </main>

    <?php if ($second_step === null): ?>
    <script <?= csp_script_nonce() ?>>
        const loginMessages = <?= json_encode($login_t, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        const remoteFields = document.getElementById('remote_fields');
        const port = document.getElementById('remote_port');
        const authMethod = document.getElementById('remote_auth_method');
        const keyFields = document.getElementById('remote_key_fields');
        const loginPassword = document.getElementById('login_password');
        const modes = document.querySelectorAll('input[name="mode"]');
        const form = document.querySelector('form');
        const testButton = document.getElementById('test_remote_connection');
        const testStatus = document.getElementById('remote_test_status');
        const rememberMe = document.getElementById('remember_me');
        const rememberMeHint = document.getElementById('remember_me_hint');

        function updateRemoteFields(val) {
            if (remoteFields && (val === 'ftp' || val === 'ftps' || val === 'sftp')) {
                remoteFields.classList.add('show');
            } else if (remoteFields) {
                remoteFields.classList.remove('show');
            }
            if (val === 'ftp') port.value = 21;
            if (val === 'ftps') port.value = 21;
            if (val === 'sftp') port.value = 22;
            if (val !== 'sftp' && authMethod) authMethod.value = 'password';
            const keyAuth = val === 'sftp' && authMethod && authMethod.value === 'private_key';
            if (keyFields) keyFields.classList.toggle('d-none', !keyAuth);
            if (loginPassword) {
                loginPassword.required = !keyAuth;
                loginPassword.disabled = keyAuth;
                if (keyAuth) loginPassword.value = '';
            }
            if (rememberMe && rememberMeHint) {
                const localMode = val === 'local';
                rememberMe.disabled = !localMode;
                if (!localMode) rememberMe.checked = false;
                rememberMeHint.textContent = localMode
                    ? loginMessages.remember_me_hint
                    : loginMessages.remember_me_local_only;
            }
        }

        function setRemoteStatus(type, message) {
            testStatus.className = 'alert py-2 small remote-test-status alert-' + type;
            testStatus.textContent = message;
        }

        function updateCsrf(csrf) {
            if (!csrf || !csrf.name || !csrf.hash) return;
            const existing = form.querySelector('input[type="hidden"][name="' + csrf.name + '"]');
            if (existing) existing.value = csrf.hash;
        }

        modes.forEach((el) => {
            el.addEventListener('change', () => updateRemoteFields(el.value));
        });
        if (authMethod) authMethod.addEventListener('change', () => {
            const selected = document.querySelector('input[name="mode"]:checked');
            updateRemoteFields(selected ? selected.value : 'local');
        });

        if (testButton) testButton.addEventListener('click', async () => {
            const data = new FormData(form);
            testButton.disabled = true;
            setRemoteStatus('info', loginMessages.login_remote_testing);

            try {
                const res = await fetch(<?= json_encode(site_url('login/test-remote'), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>, {
                    method: 'POST',
                    headers: { 'X-Requested-With': 'XMLHttpRequest' },
                    body: data
                });
                const payload = await res.json();
                updateCsrf(payload.csrf);
                setRemoteStatus(res.ok ? 'success' : 'danger', payload.message || loginMessages.login_connection_test_failed);
            } catch (e) {
                setRemoteStatus('danger', loginMessages.login_remote_test_failed);
            } finally {
                testButton.disabled = false;
            }
        });

        const checked = document.querySelector('input[name="mode"]:checked');
        if (checked) updateRemoteFields(checked.value);
    </script>
    <?php endif; ?>
</body>
</html>
