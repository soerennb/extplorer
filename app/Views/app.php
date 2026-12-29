<?php
/** @var bool $webdavEnabled */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 web file manager">
    <title>eXtplorer</title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <link rel="apple-touch-icon" href="<?= base_url('assets/icons/apple-touch-icon.png?v=' . config('App')->version) ?>">
    <link rel="manifest" href="<?= site_url('manifest.webmanifest') ?>">
    <meta name="theme-color" content="#0c1933">
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/sweetalert2.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/app.css?v=' . config('App')->version) ?>">
    <style <?= csp_style_nonce() ?> id="context-menu-style"></style>
    <link rel="stylesheet" href="<?= base_url('assets/css/app-experience.css?v=' . config('App')->version) ?>">
</head>
<body>
    <!-- The content of app_template.php is compiled into app-render.js. -->
    <div id="app" data-testid="app-shell">
        <div class="app-starting"><span class="spinner-border text-primary" aria-hidden="true"></span></div>
    </div>
    <!-- Scripts -->
    <script <?= csp_script_nonce() ?>>
        window.baseUrl = <?= json_encode(base_url(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.routeBaseUrl = <?= json_encode(rtrim(site_url(), '/') . '/', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.appVersion = <?= json_encode(config('App')->version, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.appEnvironment = <?= json_encode(ENVIRONMENT, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.externalAuthentication = <?= json_encode(\App\Services\SessionAccount::isExternal()) ?>;
        window.externalLogoutEnabled = <?= json_encode(\App\Services\ExternalAuth\ExternalLogoutService::available()) ?>;
        window.userRole = <?= json_encode(session('role') ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.remoteSession = <?= json_encode(!\App\Services\SessionAccount::isLocal()) ?>;
        window.accountLocale = <?= json_encode(\App\Services\SessionAccount::locale(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.username = <?= json_encode(session('username') ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.userPermissions = <?= json_encode(session('permissions') ?? [], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.connectionMode = <?= json_encode(session('connection')['mode'] ?? 'local', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.forcePasswordChange = <?= json_encode((bool)session('force_password_change')) ?>;
        window.csrfTokenName = <?= json_encode(csrf_token(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.csrfHash = <?= json_encode(csrf_hash(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.webdavEnabled = <?= json_encode($webdavEnabled) ?>;
        window.cspStyleNonce = <?= json_encode(service('csp')->getStyleNonce(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
    </script>
    <script src="<?= base_url('assets/js/vue.runtime.global.prod.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/bootstrap.bundle.min.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/sweetalert2.min.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/safe-alerts.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/lazy-assets.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/api.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-upload-client.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/store.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/format.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/i18n.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/web-app.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/FileTree.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/app-render.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/app-dialogs.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-types.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/permissions-dialog.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/help-dialog.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-operations.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-properties.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/editor-files.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-editor.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-search.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-actions.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/command-palette.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/storage-names.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/marquee-selection.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/list-navigation.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/context-menu.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/keyboard-shortcuts.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/trash.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/transfer-access.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-preview.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-drag-drop.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/focus-keeper.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/browser-history.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/app.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/sheet-gestures.js?v=' . config('App')->version) ?>"></script>
</body>
</html>
