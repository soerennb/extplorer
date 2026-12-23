<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 administration console">
    <title>eXtplorer Admin</title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/sweetalert2.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; }
        body {
            margin: 0;
            background: var(--ext-canvas);
            color: var(--bs-body-color);
        }

        .admin-page { display: flex; min-height: 100vh; }
        .admin-sidebar {
            width: 250px;
            display: flex;
            flex-direction: column;
            background: var(--app-brand-gradient);
            color: #e8effa;
            border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
            flex-shrink: 0;
            box-shadow: 4px 0 24px rgba(8, 18, 38, 0.12);
        }
        .admin-sidebar-body { display: flex; flex-direction: column; flex: 1; padding: 0; }
        .admin-sidebar-header {
            padding: 1.1rem 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .admin-sidebar-brand {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            min-height: 44px;
            color: #fff;
            text-decoration: none;
        }
        .admin-sidebar-brand-logo { display: block; width: auto; height: 34px; }
        .admin-sidebar-kicker { color: #a9b9d6; font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600; }
        .admin-sidebar-nav { padding: 0.65rem 0.55rem; gap: 0.2rem; }
        .admin-sidebar-nav .nav-link {
            border-radius: var(--app-radius-sm);
            color: rgba(232, 239, 250, 0.82);
            padding: 0.55rem 0.75rem;
            transition: background-color 0.15s ease, color 0.15s ease;
        }
        .admin-sidebar-nav .nav-link i { font-size: 1.05rem; color: #9dbbff; }
        .admin-sidebar-nav .nav-link:hover {
            background: rgba(255, 255, 255, 0.08);
            color: #ffffff;
        }
        .admin-sidebar-nav .nav-link.active {
            background: rgba(96, 165, 250, 0.17);
            color: #ffffff;
            box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.28);
            font-weight: 600;
        }
        .admin-sidebar-nav .nav-link.active i { color: #ffffff; }
        .admin-sidebar-nav .nav-link:focus-visible { outline-color: #ffffff; }
        .admin-sidebar-header .text-body,
        .admin-sidebar .text-body { color: #ffffff !important; }
        .admin-sidebar-footer {
            margin-top: auto;
            padding: 0.75rem 1rem 1rem 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: #a9b9d6;
        }
        .admin-sidebar-footer .fw-semibold { color: #ffffff; }
        .admin-sidebar .btn-close { filter: invert(1) grayscale(100%) brightness(200%); }
        .offcanvas-header {
            background: var(--app-brand-gradient);
            color: #fff;
        }

        .admin-main {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;
            background: var(--bs-body-bg);
        }
        .admin-mobile-logo { height: 28px; width: auto; }
        .admin-mobile-bar {
            position: sticky;
            top: 0;
            z-index: 3;
            min-height: 52px;
            background: var(--bs-body-bg);
        }
        .admin-main-header {
            padding: 1.15rem 1.35rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            position: sticky;
            top: 0;
            z-index: 2;
            background: rgba(var(--bs-body-bg-rgb, 255, 255, 255), 0.94);
            backdrop-filter: blur(10px);
            box-shadow: 0 1px 0 var(--bs-border-color);
        }
        .admin-main-header h1 { font-weight: 700; letter-spacing: -0.015em; }
        .admin-main-body { padding: 1.35rem; }
        .admin-main-body .card {
            border-radius: var(--app-radius);
            box-shadow: var(--app-shadow-sm);
            border-color: var(--bs-border-color);
        }
        .admin-main-body .table > :not(caption) > * > * { padding-top: 0.6rem; padding-bottom: 0.6rem; }
        .admin-main-body .table thead th {
            color: var(--bs-secondary-color);
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
        }
        .admin-main-body .admin-log-filters { border-radius: var(--app-radius); }
        .admin-main-body .form-control, .admin-main-body .form-select { border-radius: var(--app-radius-sm); }
        .admin-main-body .btn { border-radius: var(--app-radius-sm); }
        .admin-settings-select { display: none; margin-bottom: 1rem; }
        .admin-ext-list { columns: 9rem; margin: 0; padding: 0; list-style: none; }
        .admin-log-list { max-height: none; min-height: 24rem; height: max(24rem, calc(100dvh - 25rem)); }
        .admin-settings-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 1rem;
        }
        .admin-settings-group {
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            padding: 0.5rem 0.6rem;
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius);
            background: var(--bs-body-bg);
        }
        .admin-settings-group-label {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--bs-secondary-color);
        }
        .admin-settings-tablist {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
            margin: 0;
        }
        .admin-settings-tablist .nav-link {
            border-radius: var(--app-radius-xs);
            padding: 0.35rem 0.65rem;
            font-size: 0.8125rem;
        }
        .admin-settings-tablist .nav-link:hover { background: var(--bs-tertiary-bg); }
        .admin-settings-tablist .nav-link.active { background: var(--ext-blue-600); color: #fff; font-weight: 600; }
        /* The head of a list stays below the head of the page. */
        .admin-stack-table thead.sticky-top { z-index: 1; }
        @media (min-width: 992px) {
            .admin-sidebar { position: sticky; top: 0; height: 100vh; overflow-y: auto; }
        }
        .admin-settings-savebar {
            position: sticky;
            bottom: 0;
            z-index: 4;
            margin: 1rem -1.25rem -1.25rem;
            padding: 0.8rem 1.25rem;
            border-top: 1px solid var(--bs-border-color);
            background: var(--admin-page-bg, var(--ext-canvas));
        }
        /* Bars that stay in place must not cover the field that has the focus. */
        html { scroll-padding-top: 6rem; }
        html:has(.admin-settings-savebar) { scroll-padding-block: 6rem 9rem; }
        .admin-settings-savebar .form-text { color: var(--bs-secondary-color); }

        @media (max-width: 575.98px) {
            /* Ten tabs would fill half of the screen. */
            .admin-settings-tabs { display: none !important; }
            .admin-settings-select { display: block; }
            /* The buttons of the bar stand below each other here. */
            html:has(.admin-settings-savebar) { scroll-padding-block: 1rem 13rem; }
        }
        @media (max-width: 991.98px) {
            .admin-page { flex-direction: column; }
            .admin-sidebar { width: 280px !important; border-right: 1px solid var(--bs-border-color) !important; border-bottom: none !important; }
            .admin-main-header { position: static; flex-wrap: wrap; padding: 0.85rem 1rem; gap: 0.5rem; backdrop-filter: none; background: var(--bs-body-bg); }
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
            .admin-log-list { height: auto; min-height: 0; }
            .admin-settings-tablist .nav-link { min-height: 44px; display: inline-flex; align-items: center; }
            .admin-main .btn,
            .admin-mobile-bar .btn,
            .admin-sidebar .btn-close { min-width: 44px; display: inline-flex; align-items: center; justify-content: center; }
            .admin-main .nav-pills .nav-link { display: inline-flex; align-items: center; }
            .admin-main-header .btn { white-space: nowrap; }
            .admin-main-body { padding: 1rem 0.75rem; }
            .admin-settings-savebar {
                margin: 1rem -0.75rem -1rem;
                padding: 0.75rem 0.75rem calc(0.75rem + env(safe-area-inset-bottom, 0px));
            }
            .admin-settings-savebar .btn { min-height: 44px; }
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
                border-radius: var(--app-radius-sm);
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
                justify-content: flex-start;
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
            .admin-stack-table > tbody > tr > * { --bs-table-bg-type: transparent !important; --bs-table-bg-state: transparent !important; }
            .admin-stack-table .badge { white-space: normal; max-width: 100%; overflow-wrap: anywhere; text-align: left; }
            .admin-stack-table .admin-stack-empty td { display: block; }
            .admin-stack-table .admin-stack-empty td::before { display: none; }
            .admin-stack-table .admin-log-path { max-width: none; white-space: normal; }
        }

        .btn-close { box-sizing: border-box; }
        .admin-pw-bar { height: 6px; }
        .admin-pw-score-0 { width: 0%; }
        .admin-pw-score-1 { width: 25%; }
        .admin-pw-score-2 { width: 50%; }
        .admin-pw-score-3 { width: 75%; }
        .admin-pw-score-4 { width: 100%; }
        .admin-pw-rules { padding-left: 1.1rem; font-size: 0.75rem; }
        .admin-note { font-size: 0.75rem; }
        .admin-badge { font-size: 0.75rem; }
        .admin-main .table.small .badge { font-size: 0.75rem; }
        [data-bs-theme="light"] .admin-log-filters .btn-outline-secondary {
            --bs-btn-color: #495057;
            --bs-btn-border-color: #495057;
            --bs-btn-hover-color: #fff;
            --bs-btn-hover-bg: #495057;
            --bs-btn-hover-border-color: #495057;
            --bs-btn-active-color: #fff;
            --bs-btn-active-bg: #343a40;
            --bs-btn-active-border-color: #343a40;
        }
        @media (min-width: 768px) { .admin-table-scroll { max-height: 55vh; } }
        .admin-table-scroll .table { border-collapse: separate; border-spacing: 0; }
        .admin-log-path { max-width: 240px; }
        .admin-meta-label { width: 220px; }
        .admin-config-box { max-width: 75ch; max-height: 200px; overflow-y: auto; }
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
        window.accountLocale = <?= json_encode(\App\Services\SessionAccount::locale(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.username = <?= json_encode(session('username') ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.userPermissions = <?= json_encode(session('permissions') ?? [], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.csrfTokenName = <?= json_encode(csrf_token(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.csrfHash = <?= json_encode(csrf_hash(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.cspStyleNonce = <?= json_encode(service('csp')->getStyleNonce(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
        window.adminPage = true;
    </script>

    <script src="<?= base_url('assets/js/vue.runtime.global.prod.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/bootstrap.bundle.min.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/sweetalert2.min.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/safe-alerts.js?v=' . config('App')->version) ?>"></script>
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
    <script src="<?= base_url('assets/js/format.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/storage-names.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/i18n.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/api.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/password-rules.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/admin-shared.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminUsers.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminGroups.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminRoles.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/AdminShares.js?v=' . config('App')->version) ?>"></script>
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
            app.component('admin-shares', AdminShares);
            app.component('admin-logs', AdminLogs);
            app.component('admin-settings', AdminSettings);
            app.component('admin-system', AdminSystem);
            app.mount('#adminApp');
        })();
    </script>
</body>
</html>
