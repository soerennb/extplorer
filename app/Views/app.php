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
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/sweetalert2.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; overflow: hidden; }
        #app { display: flex; flex-direction: column; height: 100%; }
        .main-container { flex: 1; display: flex; overflow: hidden; position: relative; }
        .content-area { flex: 1; overflow: auto; min-width: 0; }

        /* Sidebar */
        .sidebar {
            width: 250px;
            border-right: 1px solid var(--bs-border-color);
            overflow-y: auto;
            background-color: var(--bs-body-bg);
            flex-shrink: 0;
        }
        .details-pane {
            width: 320px;
            flex: 0 0 320px;
            min-width: 320px;
            border-left: 1px solid var(--bs-border-color);
            background: var(--bs-body-bg);
            overflow-y: auto;
            flex-shrink: 0;
        }
        .details-preview {
            min-height: 120px;
            border: 1px solid var(--bs-border-color);
            background: var(--bs-tertiary-bg);
        }
        .details-preview-icon {
            font-size: 3rem;
        }
        .bookmark-item-action {
            opacity: 0.75;
        }

        .details-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1029;
            background: rgba(15, 23, 42, 0.45);
        }
        @media (max-width: 991.98px) {
            .sidebar { width: auto; border-right: none; }
            .sidebar .btn-sm,
            .sidebar .btn-link.btn-sm,
            .sidebar .offcanvas-header .btn-close,
            .mobile-breadcrumb-panel .btn { min-width: 44px; min-height: 44px; }
            .details-pane {
                position: absolute;
                top: 0;
                right: 0;
                bottom: 0;
                width: min(86vw, 340px);
                z-index: 1030;
                box-shadow: -0.5rem 0 1.5rem rgba(0, 0, 0, 0.16);
            }
        }

        /* Main Container Drag Over */
        .main-container.drag-over { background-color: var(--bs-primary-bg-subtle); border: 2px dashed var(--bs-primary); }
        .drag-operation-indicator {
            position: absolute;
            top: 1rem;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1045;
            pointer-events: none;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.6rem 0.9rem;
            border-radius: 999px;
            border: 1px solid rgba(var(--bs-info-rgb), 0.35);
            background: rgba(var(--bs-body-bg-rgb), 0.92);
            box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.12);
            color: var(--bs-body-color);
            font-size: 0.9rem;
            font-weight: 600;
            backdrop-filter: blur(8px);
        }
        .drag-operation-indicator-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.9rem;
            height: 1.9rem;
            border-radius: 50%;
            background: rgba(var(--bs-info-rgb), 0.14);
            color: var(--bs-info);
            font-size: 1rem;
        }
        .drag-operation-indicator-copy {
            border-color: rgba(var(--bs-success-rgb), 0.35);
        }
        .drag-operation-indicator-copy .drag-operation-indicator-icon {
            background: rgba(var(--bs-success-rgb), 0.14);
            color: var(--bs-success);
        }
        [data-bs-theme="dark"] .drag-operation-indicator {
            background: rgba(33, 37, 41, 0.92);
        }

        .app-footer { position: relative; }
        .selection-dock {
            position: absolute;
            bottom: calc(100% + 0.75rem);
            left: 50%;
            transform: translateX(-50%);
            z-index: 1035;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            max-width: calc(100vw - 2rem);
            padding: 0.4rem 0.5rem 0.4rem 0.85rem;
            border: 1px solid var(--bs-border-color);
            border-radius: 0.75rem;
            background: var(--bs-body-bg);
            box-shadow: 0 0.75rem 2rem rgba(15, 23, 42, 0.18), 0 0.125rem 0.375rem rgba(15, 23, 42, 0.08);
            animation: selection-dock-in 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        @keyframes selection-dock-in {
            from { opacity: 0; transform: translate(-50%, 0.5rem); }
            to { opacity: 1; transform: translate(-50%, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
            .selection-dock { animation: none; }
        }
        .selection-dock-count {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-weight: 600;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
        }
        .selection-dock-count i { color: var(--bs-primary); }
        .selection-dock-clear {
            color: var(--bs-secondary-color);
            padding: 0.2rem 0.35rem;
            line-height: 1;
        }
        .selection-dock-clear:hover { color: var(--bs-body-color); }
        .selection-dock-divider {
            align-self: stretch;
            width: 1px;
            margin: 0.15rem 0.1rem;
            background: var(--bs-border-color);
        }
        .selection-dock-actions {
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .selection-dock .dropdown-toggle::after { display: none; }
        .content-area.has-selection-dock { padding-bottom: 4.5rem; }
        .command-palette-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1060;
            background: rgba(15, 23, 42, 0.38);
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: min(12vh, 5rem) 1rem 1rem;
        }
        .command-palette {
            width: min(640px, 100%);
            overflow: hidden;
            border: 1px solid var(--bs-border-color);
            border-radius: 0.5rem;
            background: var(--bs-body-bg);
            box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.2);
        }
        .command-palette-search {
            border-bottom: 1px solid var(--bs-border-color);
        }
        .command-palette-list {
            max-height: min(55vh, 420px);
            overflow-y: auto;
        }
        .command-palette-item {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.65rem 0.85rem;
            border: 0;
            background: transparent;
            color: var(--bs-body-color);
            text-align: left;
        }
        .command-palette-item:hover,
        .command-palette-item.active {
            background: var(--bs-tertiary-bg);
        }
        .command-palette-item:disabled {
            color: var(--bs-secondary-color);
            cursor: not-allowed;
        }
        .command-palette-icon {
            width: 1.75rem;
            height: 1.75rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 0.35rem;
            background: var(--bs-secondary-bg);
            color: var(--bs-primary);
            flex: 0 0 auto;
        }
        @media (max-width: 767.98px) {
            .selection-dock {
                left: 0.5rem;
                right: 0.5rem;
                transform: none;
                max-width: none;
                gap: 0.35rem;
                padding: 0.35rem 0.4rem 0.35rem 0.75rem;
            }
            .selection-dock-count i,
            .selection-dock-divider { display: none; }
            @keyframes selection-dock-in {
                from { opacity: 0; transform: translateY(0.5rem); }
                to { opacity: 1; transform: none; }
            }
            .selection-dock-actions { margin-left: auto; gap: 0.3rem; }
            .selection-dock-label { display: none; }
            .selection-dock-actions .btn,
            .selection-dock-clear { min-width: 44px; min-height: 44px; }
            .list-sort-btn { min-height: 44px; padding: 0 0.25rem; }
            .tree-toggle-btn { min-width: 44px; min-height: 44px; }
            .tree-select-btn { min-height: 44px; }
            .path-breadcrumb .breadcrumb-item a { display: inline-flex; align-items: center; justify-content: center; min-width: 24px; min-height: 24px; padding: 0 0.2rem; margin: 0 -0.2rem; }
        }

        .navbar-logo { height: 48px; width: auto; margin-right: 10px; }
        .mobile-current-path {
            min-width: 0;
            max-width: none;
            flex: 1 1 auto;
            display: inline-flex;
            align-items: center;
            gap: 0.15rem;
            min-height: 44px;
            padding: 0.25rem 0.35rem;
            border: 0;
            background: transparent;
            color: #fff;
            text-align: left;
        }
        .mobile-current-path:focus-visible { outline: 2px solid #fff; outline-offset: 2px; border-radius: 0.35rem; }
        .mobile-current-path-text {
            display: block;
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .mobile-breadcrumb-panel .breadcrumb-item + .breadcrumb-item::before { color: var(--bs-secondary-color); }
        .file-result-path { font-weight: 400; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .command-palette-shortcut { flex: 0 0 auto; font-size: 0.75rem; }
        .btn-close { box-sizing: border-box; }
        .dropdown-menu .dropdown-item:disabled { pointer-events: none; opacity: 0.5; }
        .dropdown-menu .dropdown-item kbd { margin-left: auto; font-size: 0.75rem; }
        @media (max-width: 575.98px) {
            .app-navbar {
                min-height: 48px;
            }
            .app-navbar .container-fluid {
                flex-wrap: nowrap;
                gap: 0.35rem;
                padding-left: 0.5rem;
                padding-right: 0.5rem;
            }
            .navbar-logo {
                height: 30px;
                margin-right: 0;
            }
            .app-navbar .navbar-brand { display: none; }
            .mobile-breadcrumb-panel .btn { min-height: 44px; }
            .navbar-nav-tools { flex-shrink: 0; }
            .navbar-nav-tools .dropdown .btn { margin-left: 0 !important; }
            .app-navbar .btn-sm {
                --bs-btn-padding-y: 0.25rem;
                --bs-btn-padding-x: 0.45rem;
            }
            .desktop-path,
            .navbar-search {
                display: none !important;
            }
            .app-toolbar {
                padding: 0.5rem !important;
                gap: 0.5rem !important;
                flex-wrap: nowrap !important;
            }
            .app-toolbar-primary {
                flex: 1 1 auto;
                justify-content: center;
            }
            .app-toolbar-overflow {
                flex: 0 0 auto;
            }
            .app-statusbar {
                padding: 0.45rem 0.6rem !important;
                gap: 0.5rem !important;
            }
            .app-statusbar-summary {
                min-width: 0;
                flex: 1 1 auto;
            }
            .app-statusbar-summary .connection-label,
            .app-statusbar-summary .version-label {
                display: none;
            }
            .app-statusbar-pagesize {
                margin-left: 0 !important;
            }
            .app-statusbar-pagesize .form-select {
                max-width: 76px;
            }
            .app-navbar .btn-sm,
            .app-toolbar .btn-sm,
            .app-statusbar .btn-sm,
            .content-area .btn-sm,
            .details-pane .btn-sm,
            .selection-dock-actions .btn,
            .selection-dock-clear,
            .details-pane .btn-close,
            .alert .btn-close,
            .bookmark-item-action,
            .mobile-search-panel .btn,
            .email-setup-alert .btn-close,
            .email-setup-alert .email-setup-action,
            .dropdown-menu .dropdown-item,
            .context-menu .dropdown-item,
            .command-palette-item,
            .modal .btn:not(.btn-close),
            .modal .form-control,
            .modal .form-select,
            .sidebar .btn-sm,
            .sidebar .btn-link.btn-sm,
            .sidebar .offcanvas-header .btn-close,
            .sidebar .file-item-btn {
                min-width: 44px;
                min-height: 44px;
            }
            .modal .btn-close { min-width: 44px; min-height: 44px; }
            .modal .form-check-label { min-height: 44px; display: inline-flex; align-items: center; }
            .dropdown-menu .dropdown-item,
            .context-menu .dropdown-item { display: flex; align-items: center; }
            .email-setup-alert { flex-wrap: nowrap !important; padding: 0.4rem 0.5rem !important; gap: 0.35rem !important; margin: 0.5rem !important; align-items: center; }
            .email-setup-alert .email-setup-text { flex: 1 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .email-setup-alert .email-setup-action { flex: 0 0 auto; min-height: 44px; padding: 0.35rem 0.6rem; font-size: 0.8rem; }
            .email-setup-alert .btn-close { flex: 0 0 auto; width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0.75rem; box-sizing: border-box; }
            .app-statusbar .form-select-sm { min-height: 44px; }
            .list-view .file-item { min-height: 44px; }
            .app-toolbar .btn-sm .d-none {
                display: none !important;
            }
            .details-pane .btn-close { padding: 0.75rem; }
            .sidebar .file-item,
            .sidebar .tree-item-interactive { min-height: 44px; }
            .sidebar .btn-sm,
            .sidebar .btn-link.btn-sm,
            .sidebar .offcanvas-header .btn-close { min-width: 44px; min-height: 44px; }
            .mobile-search-panel { position: sticky; top: 0; z-index: 4; }
            .app-statusbar-pagination {
                width: 100%;
                order: 3 !important;
                justify-content: center;
            }
            .app-statusbar-pagination .pagination {
                --bs-pagination-padding-x: 0.45rem;
                --bs-pagination-padding-y: 0.25rem;
                --bs-pagination-font-size: 0.8rem;
            }
        }

        .file-item {
            cursor: pointer;
            border-radius: 4px;
            transition: background-color 0.2s;
            color: var(--bs-body-color);
        }
        .file-item:hover { background-color: var(--bs-tertiary-bg); }
        .file-item.selected { background-color: var(--bs-primary) !important; color: white !important; }
        .file-item.selected .file-meta { color: rgba(255,255,255,0.8) !important; }
        .file-item.drag-over { background-color: var(--bs-info-bg-subtle) !important; border: 1px dashed var(--bs-info) !important; }
        .file-items { display: contents; }
        .file-item:focus { outline: none; }
        .file-item:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: -2px; }
        .file-item.selected:focus-visible { outline-color: var(--bs-body-bg); }
        .list-sort-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.15rem;
            padding: 0;
            border: 0;
            background: none;
            color: inherit;
            font: inherit;
        }
        .list-sort-btn:hover { color: var(--bs-body-color); }
        .list-sort-btn:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: 2px; border-radius: 2px; }
        .mount-badge { font-size: 0.65rem; }

        /* Grid View */
        .grid-view {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
            gap: 10px;
            align-content: start;
            width: 100%;
        }
        .grid-view .file-item {
            width: auto;
            padding: 10px;
            margin: 0;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        @media (min-width: 768px) {
            .grid-view { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 15px; }
            .grid-view .file-item { padding: 15px; }
        }

        .grid-view .file-icon {
            width: 100%;
            height: 4rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.5rem;
            line-height: 1;
            margin-bottom: 0.4rem;
        }
        @media (min-width: 768px) { .grid-view .file-icon { height: 4.5rem; font-size: 3rem; } }

        .grid-view .file-name {
            width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: 0.8rem;
        }
        @media (min-width: 768px) { .grid-view .file-name { font-size: 0.9rem; } }

        /* List View */
        .list-view {
            width: 100%;
        }
        .list-view,
        .list-view-header {
            --list-name-min: clamp(200px, 30vw, 420px);
            --list-size: clamp(90px, 10vw, 120px);
            --list-date: clamp(140px, 16vw, 210px);
            --list-cols: 32px minmax(var(--list-name-min), 1fr);
        }
        @media (min-width: 768px) {
            .list-view,
            .list-view-header {
                --list-cols: 32px minmax(var(--list-name-min), 1fr) var(--list-size) var(--list-date);
            }
        }
        .list-view-header-table { width: 100%; }
        .list-view-header {
            display: grid;
            grid-template-columns: var(--list-cols);
            position: sticky;
            top: 0;
            z-index: 2;
            background: var(--bs-body-bg);
            column-gap: 8px;
        }
        .content-area.scrolled .list-view-header {
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
        }
        .list-view .file-item {
            display: grid;
            grid-template-columns: var(--list-cols);
            align-items: center;
            padding: 8px 15px; /* Increased for touch */
            border-bottom: 1px solid var(--bs-border-color);
            width: 100%;
            white-space: nowrap;
            overflow: hidden;
            min-height: 44px; /* Touch target minimum */
            column-gap: 8px;
        }
        @media (min-width: 768px) {
            .list-view .file-item { padding: 2px 15px; min-height: 32px; }
        }
        @media (max-width: 767.98px) {
            .list-view .file-item { min-height: 44px; padding: 8px 15px; }
        }

        .list-view .file-icon {
            font-size: 1.2rem;
            width: 24px;
            min-width: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            justify-self: center;
        }
        .list-view .file-name {
            flex: 1;
            text-overflow: ellipsis;
            overflow: hidden;
            line-height: 1.2;
            min-width: 0;
        }

        .list-view .file-meta-col {
            display: none; /* Hide on mobile */
            font-size: 0.8rem;
            color: var(--bs-secondary-color);
            margin-left: 15px;
            text-align: right;
        }
        .list-view .file-meta-col,
        .list-view-header .file-meta-col {
            margin-left: 0;
            justify-self: end;
        }
        .list-view-name-col {
            min-width: 0;
        }
        @media (min-width: 768px) {
            .list-view .file-meta-col { display: block; }
        }
        .rotate-90 { transform: rotate(90deg); }

        [v-cloak] { display: none; }

        [data-bs-theme="dark"] .navbar { background-color: var(--bs-body-bg) !important; border-bottom: 1px solid var(--bs-border-color); }
        [data-bs-theme="light"] .navbar { background-color: var(--bs-dark) !important; }

        .dropdown-menu { box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15); }
        .min-w-0 { min-width: 0; }
        .email-setup-action { --bs-btn-bg: #0a58ca; --bs-btn-border-color: #0a58ca; --bs-btn-hover-bg: #084298; --bs-btn-hover-border-color: #084298; --bs-btn-active-bg: #06357a; --bs-btn-active-border-color: #06357a; }
        .file-item-btn { border: 0; background: transparent; color: var(--bs-body-color); }
        .version-label { color: var(--bs-primary-text-emphasis) !important; }
        .icon-large { font-size: 4rem; }
        .thumb-grid { width: 100%; height: 100%; object-fit: cover; }

        .list-view-header-spacer { width: auto; }
        .cursor-pointer { cursor: pointer; }
        .h-90vh { height: 90vh; }
        .h-100 { height: 100%; }
        .w-100 { width: 100%; }
        .max-h-90vh { max-height: 90vh; }
        .z-1060 { z-index: 1060; }
        .progress-thin { height: 5px; }
        .empty-state { min-height: 50vh; }
        .empty-state-icon { width: 120px; height: 120px; }
        .empty-state-icon-glyph { font-size: 3.5rem; opacity: 0.5; }
        .empty-state-text { max-width: 450px; line-height: 1.6; }
        .shared-badge { width: 18px; height: 18px; transform: translate(20%, 20%); z-index: 1; }
        .shared-badge-icon { font-size: 12px; }
        .preview-modal-body { min-height: 400px; background: #000; }
        .preview-pdf-frame { height: 80vh; border: none; }
        .tree-indent { padding-left: 15px; }
        .tree-item-interactive { cursor: pointer; user-select: none; color: var(--bs-body-color); padding: 0.25rem 0.5rem; }
        .tree-item-interactive:hover { background-color: var(--bs-tertiary-bg); }
        .tree-select-btn { min-width: 0; color: inherit; text-decoration: none; font-size: inherit; line-height: 1.35; border: 0; background: transparent; padding: 0; text-align: left; box-shadow: none; }
        .tree-select-btn:hover, .tree-select-btn:focus { color: inherit; background: transparent; }
        .tree-toggle-btn { width: 1.25rem; height: 1.25rem; padding: 0; border: 0; background: transparent; color: inherit; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: none; }
        .tree-select-btn:focus-visible, .tree-toggle-btn:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: 2px; border-radius: 4px; }
        .tree-toggle { transition: transform 0.2s; }
        .tree-folder { color: #ffc107; }
        .tree-folder-selected { color: #fff; }
        .transfer-dropzone { min-height: 200px; display: flex; flex-direction: column; justify-content: center; }
        .transfer-files-list { max-height: 250px; }
        .transfer-recipient { max-width: 150px; }
        .upload-list { max-height: 300px; overflow-y: auto; }
        .upload-status { width: 150px; }
        .progress-compact { height: 6px; }
        .qr-image { width: 200px; height: 200px; }
        .qr-input-group { max-width: 300px; margin: 0 auto; }
        .admin-note { font-size: 0.75rem; }
        .admin-badge { font-size: 0.75rem; }
        .admin-table-scroll { max-height: 400px; }
        .admin-log-path { max-width: 200px; }
        .admin-meta-label { width: 200px; }
        .admin-config-box { max-height: 150px; overflow-y: auto; }
        .select-auto-width { width: auto; }
        .context-menu { position: fixed; z-index: 1050; }
        .path-breadcrumb .breadcrumb-item + .breadcrumb-item::before { color: rgba(255, 255, 255, 0.6); }
        [data-bs-theme="dark"] .file-tree-item .border-secondary-subtle { border-color: var(--bs-secondary-color) !important; }
        .progress-w-0 { width: 0%; }
        .progress-w-5 { width: 5%; }
        .progress-w-10 { width: 10%; }
        .progress-w-15 { width: 15%; }
        .progress-w-20 { width: 20%; }
        .progress-w-25 { width: 25%; }
        .progress-w-30 { width: 30%; }
        .progress-w-35 { width: 35%; }
        .progress-w-40 { width: 40%; }
        .progress-w-45 { width: 45%; }
        .progress-w-50 { width: 50%; }
        .progress-w-55 { width: 55%; }
        .progress-w-60 { width: 60%; }
        .progress-w-65 { width: 65%; }
        .progress-w-70 { width: 70%; }
        .progress-w-75 { width: 75%; }
        .progress-w-80 { width: 80%; }
        .progress-w-85 { width: 85%; }
        .progress-w-90 { width: 90%; }
        .progress-w-95 { width: 95%; }
        .progress-w-100 { width: 100%; }

        /* Profile Modal Enhancements */
        .profile-password-hints {
            padding-left: 1rem;
            font-size: 0.82rem;
        }
        .profile-strength-bar {
            height: 6px;
        }
        .strength-score-0 { width: 0%; }
        .strength-score-1 { width: 25%; }
        .strength-score-2 { width: 50%; }
        .strength-score-3 { width: 75%; }
        .strength-score-4 { width: 100%; }

        .profile-stepper {
            display: flex;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .profile-step {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            color: var(--bs-secondary-color);
        }
        .profile-step-index {
            width: 26px;
            height: 26px;
            border-radius: 999px;
            border: 1px solid var(--bs-border-color);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            background: var(--bs-body-bg);
        }
        .profile-step.is-active .profile-step-index {
            border-color: var(--bs-primary);
            background: var(--bs-primary);
            color: #fff;
        }
        .profile-step.is-complete .profile-step-index {
            border-color: var(--bs-success);
            background: var(--bs-success);
            color: #fff;
        }
        .profile-step.is-active .profile-step-label {
            color: var(--bs-primary-text-emphasis);
            font-weight: 600;
        }
        .profile-step.is-complete .profile-step-label {
            color: var(--bs-success-text-emphasis);
            font-weight: 600;
        }

        .profile-qr-wrap {
            display: inline-block;
            padding: 0.6rem;
            border-radius: 0.5rem;
            border: 1px solid var(--bs-border-color);
            background: #fff;
        }
        [data-bs-theme="dark"] .profile-qr-wrap {
            background: #fff;
        }
        .qr-image {
            max-width: 200px;
            height: auto;
        }
        .profile-secret-block {
            padding: 0.6rem;
            border: 1px dashed var(--bs-border-color);
            border-radius: 0.5rem;
            background: var(--bs-tertiary-bg);
        }
        .profile-recovery-list {
            padding: 0.75rem;
            border: 1px solid var(--bs-border-color);
            border-radius: 0.5rem;
            background: #fff;
            max-height: 180px;
            overflow: auto;
        }
        [data-bs-theme="dark"] .profile-recovery-list {
            background: var(--bs-body-bg);
        }

        /* --- eXtplorer 3 visual refresh --- */
        .app-navbar,
        [data-bs-theme="light"] .app-navbar,
        [data-bs-theme="dark"] .app-navbar {
            background: var(--app-brand-gradient) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
            box-shadow: 0 6px 24px rgba(9, 20, 42, 0.18);
        }
        .app-navbar .navbar-brand { min-height: 44px; }
        .navbar-logo { height: 36px; width: auto; margin-right: 6px; }
        .app-navbar .text-white-50 { color: rgba(255, 255, 255, 0.78) !important; }
        .breadcrumb-btn {
            background: transparent;
            border: 0;
            padding: 0;
            color: inherit;
            line-height: inherit;
        }
        .breadcrumb-btn:hover { text-decoration: underline; }
        .app-toolbar {
            background: var(--bs-body-bg) !important;
            border-bottom: 1px solid var(--bs-border-color) !important;
            padding: 0.5rem 0.75rem !important;
        }
        .app-toolbar-primary { box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22); }
        .selection-mode-toggle.active {
            background: var(--bs-primary-subtle);
            border-color: var(--bs-primary-border-subtle);
            color: var(--bs-primary-text-emphasis);
        }
        .content-area { background: var(--bs-body-bg); }
        .grid-view {
            padding: 0.9rem 1rem 1.2rem;
            grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
            gap: 12px;
            background: var(--ext-canvas);
            border-radius: 0;
        }
        @media (min-width: 768px) {
            .grid-view { grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 14px; padding: 1rem 1.25rem 1.5rem; }
        }
        .grid-view .file-item {
            background: var(--bs-body-bg);
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius);
            box-shadow: var(--app-shadow-sm);
            padding: 14px 10px 10px;
            min-height: 136px;
            justify-content: flex-start;
            transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
        }
        .grid-view .file-item:hover {
            transform: translateY(-1px);
            box-shadow: var(--app-shadow-md);
            border-color: rgba(var(--bs-primary-rgb), 0.35);
        }
        .grid-view .file-item.selected {
            background: #1d4ed8 !important;
            border-color: #1d4ed8 !important;
            color: #ffffff !important;
        }
        .grid-view .file-item.selected .file-meta,
        .grid-view .file-item.selected .grid-file-meta { color: rgba(255, 255, 255, 0.82) !important; }
        .grid-view .file-icon { height: 3.9rem; margin-bottom: 0.35rem; }
        .grid-view .file-name {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 0.2rem;
            white-space: normal;
            overflow: visible;
            line-height: 1.25;
        }
        .file-name-text {
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .grid-view .file-name-text { max-width: 100%; }
        .grid-file-meta { width: 100%; text-align: center; margin-top: auto; padding-top: 0.35rem; font-size: 0.75rem; }
        .list-view .file-item { background: var(--bs-body-bg); }
        .list-view .file-item:hover { background: var(--bs-tertiary-bg); }
        .list-view .file-item.selected { background: #1d4ed8 !important; color: #fff !important; }
        .list-view .file-meta-col { color: var(--bs-secondary-color); }
        .list-view .file-item.selected .file-meta-col,
        .list-view .file-item.selected .file-result-path,
        .list-view .file-item.selected .trash-item-meta { color: rgba(255, 255, 255, 0.82) !important; }
        .list-view .file-name { display: flex; align-items: center; flex-wrap: wrap; gap: 0.35rem; }
        .file-result-path { flex-basis: 100%; font-size: 0.75rem; line-height: 1.3; }
        .trash-item-meta { flex-basis: 100%; line-height: 1.3; }
        .trash-restore-btn { flex-basis: 100%; justify-self: start; text-align: left; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.2rem; }
        .folder-open-btn {
            width: 44px;
            height: 44px;
            min-width: 44px;
            border: 0;
            border-radius: 50%;
            background: transparent;
            color: var(--bs-secondary-color);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin: -0.5rem 0;
            vertical-align: middle;
        }
        .folder-open-btn:hover { background: var(--bs-tertiary-bg); color: var(--bs-primary); }
        .folder-open-btn:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: 1px; }
        .grid-view .file-item.selected .folder-open-btn { color: #fff; }
        .shared-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.2rem;
            padding: 0.05rem 0.38rem;
            border-radius: 999px;
            border: 1px solid var(--bs-primary-border-subtle);
            background: var(--bs-primary-bg-subtle);
            color: var(--bs-primary-text-emphasis);
            font-size: 0.75rem;
            font-weight: 600;
            line-height: 1.35;
            white-space: nowrap;
            vertical-align: middle;
        }
        .file-item.selected .shared-pill {
            background: rgba(255, 255, 255, 0.16);
            border-color: rgba(255, 255, 255, 0.32);
            color: #fff;
        }
        .shared-pill-label { font-size: 0.75rem; }
        .file-select-mark {
            position: absolute;
            top: -7px;
            left: -9px;
            z-index: 2;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 1.15rem;
            line-height: 1;
            color: var(--bs-primary);
            background: var(--bs-body-bg);
            border-radius: 50%;
        }
        .file-item.selected .file-select-mark { color: #1d4ed8; }
        .trash-item-meta { font-size: 0.75rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .selection-dock {
            border-color: rgba(var(--bs-primary-rgb), 0.22);
            box-shadow: 0 0.9rem 2.2rem rgba(15, 23, 42, 0.18), 0 0.125rem 0.375rem rgba(15, 23, 42, 0.08);
        }
        .selection-dock-clear { color: var(--bs-secondary-color); display: inline-flex; align-items: center; gap: 0.2rem; }
        .selection-dock-clear-label { display: none; }
        .selection-dock-actions .btn { border-radius: var(--app-radius-sm); }
        .selection-dock-actions .btn-primary { box-shadow: 0 3px 10px rgba(37, 99, 235, 0.22); }
        .command-palette {
            border-radius: var(--app-radius-lg);
            border: 1px solid rgba(var(--bs-primary-rgb), 0.22);
            box-shadow: var(--app-shadow-md);
        }
        .command-palette-item {
            border-left: 3px solid transparent;
            padding: 0.7rem 0.85rem;
            transition: background-color 0.1s ease;
        }
        .command-palette-item:hover {
            background: var(--bs-tertiary-bg);
        }
        .command-palette-item.active,
        [data-bs-theme="dark"] .command-palette-item.active {
            background: #1d4ed8;
            border-left-color: #f97316;
            color: #ffffff;
            outline: 2px solid rgba(255, 255, 255, 0.55);
            outline-offset: -2px;
        }
        .command-palette-item.active .command-palette-icon {
            background: rgba(255, 255, 255, 0.2);
            color: #ffffff;
        }
        .command-palette-item.active .command-palette-shortcut {
            border-color: rgba(255, 255, 255, 0.35);
            color: #ffffff;
        }
        .command-palette-item:disabled { opacity: 0.72; }
        .command-palette-footnote { border-color: var(--bs-border-color) !important; }
        .tree-item-interactive.bg-primary {
            background-color: #1d4ed8 !important;
            color: #ffffff !important;
        }
        .version-label { color: var(--bs-secondary-color) !important; font-weight: 500 !important; }
        .app-statusbar { background: var(--bs-body-bg) !important; }
        .empty-state-icon {
            background: linear-gradient(135deg, var(--bs-primary-bg-subtle), var(--bs-secondary-bg)) !important;
            color: var(--bs-primary);
            box-shadow: inset 0 0 0 1px var(--bs-primary-border-subtle);
        }
        .empty-state-icon-glyph { opacity: 0.85; }
        .details-preview {
            background: linear-gradient(135deg, var(--bs-primary-bg-subtle) 0%, var(--bs-tertiary-bg) 70%);
            border-color: var(--bs-border-color);
            min-height: 140px;
        }
        .details-preview-icon { color: var(--bs-primary); font-size: 3.2rem; }
        .details-pane { border-left-color: var(--bs-border-color); }
        .profile-tabs .nav-link { border-radius: 0.5rem 0.5rem 0 0; }
        .profile-readonly.form-control-plaintext {
            min-height: 44px;
            display: flex;
            align-items: center;
            padding-top: 0;
            padding-bottom: 0;
        }
        .mobile-actions-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1070;
            display: flex;
            align-items: flex-end;
            background: rgba(8, 16, 32, 0.52);
        }
        .mobile-actions-sheet {
            width: 100%;
            max-height: 86vh;
            overflow-y: auto;
            background: var(--bs-body-bg);
            color: var(--bs-body-color);
            border-radius: 1rem 1rem 0 0;
            box-shadow: var(--app-shadow-md);
            padding: 0.85rem 0.9rem calc(1rem + env(safe-area-inset-bottom, 0px));
        }
        .mobile-actions-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            padding-bottom: 0.6rem;
            margin-bottom: 0.75rem;
            border-bottom: 1px solid var(--bs-border-color);
        }
        .mobile-actions-header .btn-close { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0.75rem; box-sizing: border-box; }
        .mobile-actions-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.5rem;
        }
        .mobile-actions-grid .btn { justify-content: flex-start; min-height: 44px; }
        .mobile-actions-group { margin-top: 0.75rem; padding-top: 0.5rem; border-top: 1px solid var(--bs-border-color); }
        .mobile-actions-group summary { font-weight: 600; font-size: 0.85rem; padding: 0.35rem 0; cursor: pointer; }
        .mobile-actions-group summary:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: 4px; border-radius: 4px; }
        .mobile-actions-group[open] summary { margin-bottom: 0.5rem; }
        @media (max-width: 767.98px) {
            .selection-dock {
                flex-wrap: wrap;
                row-gap: 0.35rem;
                padding: 0.45rem 0.55rem 0.5rem 0.75rem;
            }
            .content-area.has-selection-dock { padding-bottom: 9rem; }
            .selection-dock-count { flex: 1 1 auto; }
            .selection-dock-divider { display: none; }
            .selection-dock-actions {
                margin-left: 0;
                flex: 1 0 100%;
                gap: 0.35rem;
            }
            .selection-dock-actions .btn {
                flex: 1 1 0;
                min-width: 0;
                padding: 0.35rem 0.25rem;
                font-size: 0.75rem;
            }
            .selection-dock-label { display: inline; white-space: nowrap; }
            .selection-dock-clear { min-width: 44px; min-height: 44px; }
            .selection-dock-clear-label { display: inline; font-size: 0.75rem; font-weight: 600; }
            .profile-tabs .nav-link { min-height: 44px; }
            .profile-readonly.form-control-plaintext { min-height: 44px; }
            .grid-view { padding: 0.65rem 0.6rem 1rem; gap: 10px; }
            .grid-view .file-item { padding: 10px 6px 8px; min-height: 124px; }
        }
        @media (max-width: 575.98px) {
            .app-navbar .navbar-brand { display: none; }
            .navbar-logo { height: 30px; }
        }
    </style>
    <style <?= csp_style_nonce() ?> id="context-menu-style"></style>
    <link rel="stylesheet" href="<?= base_url('assets/css/app-experience.css?v=' . config('App')->version) ?>">
</head>
<body>
    <?= view('app_template') ?>
    <!-- Scripts -->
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
    <script src="<?= base_url('assets/js/i18n.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/components/FileTree.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/app-render.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/app-dialogs.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-types.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/permissions-dialog.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/help-dialog.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-operations.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-properties.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-editor.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-search.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-actions.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/command-palette.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/context-menu.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/trash.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/transfer-access.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-preview.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-drag-drop.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/app.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/sheet-gestures.js?v=' . config('App')->version) ?>"></script>
</body>
</html>
