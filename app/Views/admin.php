<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 administration console">
    <title>eXtplorer Admin</title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/sweetalert2.min.css') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; }
        body { margin: 0; background: var(--bs-body-bg); color: var(--bs-body-color); }

        .admin-page { display: flex; min-height: 100vh; }
        .admin-sidebar {
            width: 240px;
            display: flex;
            flex-direction: column;
            background: var(--bs-tertiary-bg);
            flex-shrink: 0;
        }
        .admin-sidebar-body { display: flex; flex-direction: column; flex: 1; padding: 0; }
        .admin-sidebar-header {
            padding: 1rem;
            border-bottom: 1px solid var(--bs-border-color);
        }
        .admin-sidebar-nav { padding: 0.5rem; gap: 0.15rem; }
        .admin-sidebar-nav .nav-link {
            border-radius: 0.5rem;
            color: var(--bs-body-color);
            padding: 0.5rem 0.75rem;
        }
        .admin-sidebar-nav .nav-link:hover { background: var(--bs-secondary-bg); }
        .admin-sidebar-nav .nav-link.active {
            background: var(--bs-primary);
            color: #fff;
        }
        .admin-sidebar-footer {
            margin-top: auto;
            padding: 0.75rem 1rem 1rem 1rem;
            border-top: 1px solid var(--bs-border-color);
        }

        .admin-main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
        .admin-mobile-bar {
            position: sticky;
            top: 0;
            z-index: 3;
            min-height: 48px;
        }
        .admin-main-header {
            padding: 1rem 1.25rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            position: sticky;
            top: 0;
            z-index: 2;
            background: var(--bs-body-bg);
        }
        .admin-main-body { padding: 1.25rem; }

        @media (max-width: 991.98px) {
            .admin-page { flex-direction: column; }
            .admin-sidebar { width: 280px !important; border-right: 1px solid var(--bs-border-color) !important; border-bottom: none !important; }
            .admin-main-header { position: static; flex-wrap: wrap; padding: 0.75rem 1rem; gap: 0.5rem; }
            .admin-mobile-bar .btn,
            .admin-sidebar .btn-close,
            .admin-sidebar-nav .nav-link,
            .admin-main .btn,
            .admin-main .btn-sm,
            .admin-main .form-control,
            .admin-main .form-control-sm,
            .admin-main .form-select,
            .admin-main .form-select-sm,
            .admin-main .nav-pills .nav-link { min-height: 44px; }
            .admin-main .btn,
            .admin-mobile-bar .btn,
            .admin-sidebar .btn-close { min-width: 44px; display: inline-flex; align-items: center; justify-content: center; }
            .admin-main .nav-pills .nav-link { display: inline-flex; align-items: center; }
            .admin-main-header .btn { white-space: nowrap; }
            .admin-main-body { padding: 1rem 0.75rem; }
        }

        @media (max-width: 767.98px) {
            .admin-table-scroll { max-height: none; overflow-x: visible; }
            .admin-stack-table,
            .admin-stack-table tbody,
            .admin-stack-table tr,
            .admin-stack-table td { display: block; width: 100%; }
            .admin-stack-table thead { display: none; }
            .admin-stack-table tr {
                border: 1px solid var(--bs-border-color);
                border-radius: 0.5rem;
                margin-bottom: 0.75rem;
                padding: 0.5rem 0.75rem;
                background: var(--bs-body-bg);
            }
            .admin-stack-table td {
                border: 0;
                padding: 0.35rem 0;
                text-align: left !important;
                display: flex;
                gap: 0.75rem;
                justify-content: space-between;
                align-items: flex-start;
                white-space: normal;
                max-width: none !important;
                overflow-wrap: anywhere;
            }
            .admin-stack-table td::before {
                content: attr(data-label);
                flex: 0 0 38%;
                font-weight: 600;
                color: var(--bs-secondary-color);
                font-size: 0.75rem;
            }
            .admin-stack-table td > * { min-width: 0; }
            .admin-stack-table .badge { white-space: normal; max-width: 100%; overflow-wrap: anywhere; text-align: left; }
            .admin-stack-table .admin-stack-empty td { display: block; }
            .admin-stack-table .admin-stack-empty td::before { display: none; }
            .admin-stack-table .admin-log-path { max-width: none; white-space: normal; }
        }

        .btn-close { box-sizing: border-box; }
        .admin-note { font-size: 0.75rem; }
        .admin-badge { font-size: 0.75rem; }
        .admin-main .table.small .badge { font-size: 0.75rem; }
        .admin-log-filters .btn-outline-secondary {
            --bs-btn-color: #495057;
            --bs-btn-border-color: #495057;
            --bs-btn-hover-color: #fff;
            --bs-btn-hover-bg: #495057;
            --bs-btn-hover-border-color: #495057;
            --bs-btn-active-color: #fff;
            --bs-btn-active-bg: #343a40;
            --bs-btn-active-border-color: #343a40;
        }
        .admin-table-scroll { max-height: 55vh; }
        .admin-log-path { max-width: 240px; }
        .admin-meta-label { width: 220px; }
        .admin-config-box { max-height: 200px; overflow-y: auto; }
        .select-auto-width { width: auto; }
    </style>
</head>
<body>
    <div id="adminApp">
        <admin-app></admin-app>
    </div>

    <script <?= csp_script_nonce() ?>>
        window.baseUrl = <?= json_encode(base_url(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.routeBaseUrl = <?= json_encode(rtrim(site_url(), '/') . '/', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.appVersion = <?= json_encode(config('App')->version, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.appEnvironment = <?= json_encode(ENVIRONMENT, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.externalAuthentication = <?= json_encode(\App\Services\SessionAccount::isExternal()) ?>;
        window.externalLogoutEnabled = <?= json_encode(\App\Services\ExternalAuth\ExternalLogoutService::available()) ?>;
        window.userRole = <?= json_encode(session('role') ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.username = <?= json_encode(session('username') ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.userPermissions = <?= json_encode(session('permissions') ?? [], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.csrfTokenName = <?= json_encode(csrf_token(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.csrfHash = <?= json_encode(csrf_hash(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.cspStyleNonce = <?= json_encode(service('csp')->getStyleNonce(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.adminPage = true;
    </script>

    <script src="<?= base_url('assets/js/vue.runtime.global.prod.js') ?>"></script>
    <script src="<?= base_url('assets/js/bootstrap.bundle.min.js') ?>"></script>
    <script src="<?= base_url('assets/js/sweetalert2.min.js') ?>"></script>
    <script src="<?= base_url('assets/js/safe-alerts.js') ?>"></script>
    <script <?= csp_script_nonce() ?>>
        (function() {
            if (!window.cspStyleNonce) return;
            const doc = document;
            const origCreateElement = doc.createElement.bind(doc);
            const origCreateElementNS = doc.createElementNS.bind(doc);

            doc.createElement = function(tagName, options) {
                const el = origCreateElement(tagName, options);
                if (String(tagName).toLowerCase() === 'style') {
                    el.setAttribute('nonce', window.cspStyleNonce);
                }
                return el;
            };
            doc.createElementNS = function(ns, tagName, options) {
                const el = origCreateElementNS(ns, tagName, options);
                if (String(tagName).toLowerCase() === 'style') {
                    el.setAttribute('nonce', window.cspStyleNonce);
                }
                return el;
            };

            window.__restoreCreateElement = function() {
                doc.createElement = origCreateElement;
                doc.createElementNS = origCreateElementNS;
                delete window.__restoreCreateElement;
            };
        })();
    </script>
    <script src="<?= base_url('assets/js/i18n.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/api.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminUsers.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminGroups.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminRoles.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminLogs.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminSettings.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminSystem.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminApp.js?v=' . config('App')->version) ?>"></script>
    <script <?= csp_script_nonce() ?>>
        (async function() {
            if (typeof i18n !== 'undefined' && typeof i18n.init === 'function') {
                await i18n.init();
            }
            const app = Vue.createApp({ render: () => Vue.h(AdminApp) });
            app.component('admin-app', AdminApp);
            app.component('admin-users', AdminUsers);
            app.component('admin-groups', AdminGroups);
            app.component('admin-roles', AdminRoles);
            app.component('admin-logs', AdminLogs);
            app.component('admin-settings', AdminSettings);
            app.component('admin-system', AdminSystem);
            app.mount('#adminApp');
        })();
    </script>
</body>
</html>
