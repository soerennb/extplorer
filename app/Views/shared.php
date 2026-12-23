<?php
/**
 * @var string $hash
 * @var bool $is_file
 * @var array<string, mixed> $share
 */
?>
<?php $pageLocale = is_string($locale ?? null) && $locale !== '' ? $locale : 'en'; ?>
<!DOCTYPE html>
<html lang="<?= esc($pageLocale) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="eXtplorer 3 shared files">
    <?php
        $translations = is_array($translations ?? null) ? $translations : [];
        $sharedPageTitle = $translations['shared_page_title'] ?? 'Shared - eXtplorer';
        $sharedName = trim((string)($share['subject'] ?? '')) ?: trim((string)($filename ?? $share['display_name'] ?? ''));
    ?>
    <title><?= esc($sharedName === '' ? $sharedPageTitle : $sharedName . ' - eXtplorer') ?></title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <script src="<?= base_url('assets/js/theme-init.js?v=' . config('App')->version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/remixicon.css?v=' . config('App')->version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css?v=' . config('App')->version) ?>">
    <?php
        $locale = $pageLocale;
        $st = static function (string $key, string $fallback = '') use ($translations): string {
            $value = $translations[$key] ?? null;
            if (is_string($value) && $value !== '') {
                return $value;
            }
            return $fallback !== '' ? $fallback : $key;
        };

        $shareTitle = $share['subject'] ?? '';
        if (!is_string($shareTitle) || trim($shareTitle) === '') {
            $shareTitle = $is_file
                ? ($filename ?? ($share['display_name'] ?? $st('shared_item', 'Shared Item')))
                : ($share['display_name'] ?? $st('shared_content', 'Shared Content'));
        }
        if (($share['source'] ?? '') === 'transfer' && trim((string)($share['subject'] ?? '')) === '') {
            $shareTitle = $st('shared_file_transfer', 'File Transfer');
        }
        $shareMode = $share['mode'] ?? 'read';
        $isUploadMode = $shareMode === 'upload';
        $uploadMaxFileMb = (int)($uploadMaxFileMb ?? 0);
        $uploadPolicy = is_array($uploadPolicy ?? null) ? $uploadPolicy : [];
        $shareModeLabels = [
            'read' => $st('shared_mode_read', 'Read'),
            'upload' => $st('shared_mode_upload', 'Upload'),
            'write' => $st('shared_mode_write', 'Write'),
        ];
        $shareModeLabel = $shareModeLabels[$shareMode] ?? ucfirst($shareMode);
        $shareExpiresAt = $share['expires_at'] ?? null;
        $shareSender = trim((string)($share['sender'] ?? ''));
        $shareMessage = trim((string)($share['message'] ?? ''));
    ?>
    <style <?= csp_style_nonce() ?>>
        body, html { height: 100%; background-color: var(--bs-tertiary-bg); color: var(--bs-body-color); }
        .shared-container { max-width: 1100px; margin: 0 auto; height: 100%; display: flex; flex-direction: column; background: var(--bs-body-bg); box-shadow: 0 0 20px rgba(0,0,0,0.05); }
        .shared-header { padding: 1rem 1.25rem; border-bottom: 1px solid var(--bs-border-color); display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
        .shared-brand { display: flex; align-items: center; gap: 0.75rem; }
        .shared-logo-dark { display: none; }
        [data-bs-theme="dark"] .shared-logo-light { display: none; }
        [data-bs-theme="dark"] .shared-logo-dark { display: inline; }
        .shared-title { margin: 0; font-weight: 600; }
        .shared-subtitle { margin: 0.1rem 0 0 0; }
        .shared-meta { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem; }
        .shared-meta .badge { font-weight: 500; }
        .shared-meta-pill { background: var(--bs-tertiary-bg); color: var(--bs-body-color); border: 1px solid var(--bs-border-color); }
        .shared-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; }
        .shared-actions .btn { white-space: nowrap; }
        .file-list { flex: 1; overflow-y: auto; padding: 1rem; }
        .shared-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.25rem 0.25rem 0.75rem 0.25rem; border-bottom: 1px solid var(--bs-border-color); margin-bottom: 0.75rem; }
        .shared-toolbar-left { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
        .shared-toolbar-right { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
        .select-auto-width { width: auto; }
        .shared-breadcrumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem; padding: 0.25rem 0.25rem 0.5rem 0.25rem; }
        .shared-breadcrumbs .btn { padding: 0; }
        .shared-upload-panel { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.85rem 1rem; border: 1px solid var(--bs-border-color); background: var(--bs-tertiary-bg); border-radius: var(--app-radius); margin: 0.25rem 0.25rem 0.75rem 0.25rem; }
        .shared-upload-panel-icon { font-size: 1.6rem; color: var(--ext-blue-500); line-height: 1; }
        .shared-upload-panel-title { font-weight: 600; margin-bottom: 0.15rem; }
        .shared-upload-panel-note { font-size: 0.8125rem; color: var(--bs-secondary-color); margin-top: 0.35rem; }
        .shared-dropzone { margin-top: 0.6rem; border: 1px dashed var(--bs-border-color); border-radius: var(--app-radius); background: var(--bs-body-bg); padding: 1rem; text-align: center; transition: border-color 0.15s ease, background-color 0.15s ease; }
        .shared-dropzone.active { border-color: var(--bs-primary); background: rgba(var(--bs-primary-rgb), 0.06); }
        .shared-dropzone-title { font-weight: 600; }
        .shared-dropzone-subtitle { font-size: 0.875rem; color: var(--bs-secondary-color); margin-top: 0.15rem; }
        .shared-upload-meta { font-size: 0.8125rem; color: var(--bs-secondary-color); margin-top: 0.5rem; }
        .shared-upload-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-top: 0.75rem; }
        .shared-upload-limits { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.6rem; }
        .shared-upload-limit-pill { background: var(--bs-tertiary-bg); color: var(--bs-body-color); border: 1px solid var(--bs-border-color); font-weight: 500; }
        .shared-upload-queue { margin-top: 0.85rem; padding-top: 0.75rem; border-top: 1px solid var(--bs-border-color); }
        .shared-upload-queue-item { padding: 0.55rem 0; border-bottom: 1px dashed var(--bs-border-color); }
        .shared-upload-queue-item:last-child { border-bottom: none; }
        .shared-upload-queue-name { font-weight: 600; word-break: break-word; }
        .shared-upload-queue-meta { font-size: 0.8125rem; color: var(--bs-secondary-color); }
        .shared-upload-queue-status { min-width: 90px; text-align: right; }
        .shared-upload-queue-progress { margin-top: 0.35rem; }
        .progress-compact { height: 6px; }
        .file-item { display: flex; align-items: center; padding: 0.25rem 0; border-bottom: 1px solid var(--bs-border-color); }
        .file-item:hover { background-color: var(--bs-tertiary-bg); }
        .shared-file-open { flex: 1; min-width: 0; display: flex; align-items: center; gap: 0.25rem; border: 0; background: transparent; color: inherit; text-align: left; padding: 0.5rem 0.75rem; cursor: pointer; }
        .shared-file-open:focus-visible { outline: 2px solid var(--bs-primary); outline-offset: -2px; border-radius: var(--app-radius-xs); }
        .file-item-name { flex: 1; min-width: 0; }
        .file-name { flex: 1; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .file-submeta { font-size: 0.8125rem; color: var(--bs-secondary-color); margin-top: 0.1rem; }
        .file-icon { font-size: 1.5rem; margin-right: 1rem; color: var(--bs-secondary-color); }
        .file-meta { font-size: 0.8125rem; color: var(--bs-secondary-color); white-space: nowrap; }
        .shared-folder-icon { color: var(--ext-blue-500); }
        .file-actions { display: flex; align-items: center; gap: 0.25rem; margin-left: 0.5rem; }
        .file-actions .btn { opacity: 0.85; min-width: 1.75rem; min-height: 1.75rem; display: inline-flex; align-items: center; justify-content: center; }
        .file-actions .btn:hover { opacity: 1; }
        .preview-box { display: flex; align-items: center; justify-content: center; height: 100%; flex-direction: column; }
        .preview-icon { font-size: 5rem; color: var(--bs-border-color); }
        .max-h-80vh { max-height: calc(100vh - 8rem); }
        .preview-audio { padding-inline: 5.5rem; }
        .preview-modal-body { min-height: 400px; background: #000; }
        .preview-pdf-frame { height: 70vh; border: none; }
        .shared-empty { text-align: center; color: var(--bs-secondary-color); padding: 3rem 1rem; }
        .shared-empty i { font-size: 2.5rem; color: var(--bs-border-color); display: block; margin-bottom: 0.5rem; }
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

        @media (hover: none) and (pointer: coarse) {
            .shared-dropzone-title, .shared-dropzone-subtitle, .shared-upload-panel-note { display: none; }
        }
        @media (max-width: 767.98px) {
            .shared-container { max-width: 100%; min-height: 100vh; box-shadow: none; }
            .shared-header { flex-direction: column; align-items: stretch; }
            .shared-actions { align-items: stretch; }
            .shared-actions .btn { display: inline-flex; align-items: center; justify-content: center; }
            .shared-actions .badge { align-self: flex-start; }
            .shared-file-open { flex-wrap: wrap; row-gap: 0; }
            .shared-file-open .file-icon { margin-right: 0.5rem; }
            .file-item-name { flex-basis: calc(100% - 3rem); }
            .file-name { white-space: normal; overflow-wrap: anywhere; }
            .shared-file-open .file-meta { font-size: 0.8125rem; }
            .shared-file-open .file-item-name + .file-meta { margin-left: 2.25rem; }
        }
        /* The size follows the finger, not only the width: phones on their side are wide. */
        @media (max-width: 767.98px), (pointer: coarse) {
            .shared-actions .btn,
            .shared-toolbar .btn,
            .shared-toolbar .form-control,
            .shared-toolbar .form-select,
            .shared-breadcrumbs .btn,
            .shared-file-open,
            .file-actions .btn,
            .preview-box .btn,
            .shared-dropzone .btn {
                min-height: 44px;
            }
            .file-actions .btn,
            .shared-breadcrumbs .btn {
                min-width: 44px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }
            .shared-toolbar .input-group .btn { min-width: 44px; }
            .shared-actions .btn,
            .preview-box .btn { display: inline-flex; align-items: center; justify-content: center; }
        }

        /* eXtplorer 3 shared page identity */
        body, html { background: var(--ext-canvas); }
        .shared-container {
            max-width: 1120px;
            height: calc(100% - 2rem);
            margin: 1rem auto;
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius-lg);
            box-shadow: var(--app-shadow-md);
            overflow: hidden;
        }
        .shared-header {
            background: linear-gradient(180deg, var(--bs-body-bg) 0%, var(--bs-tertiary-bg) 100%);
            box-shadow: inset 0 3px 0 var(--ext-orange-500);
        }
        .shared-logo { height: 35px; width: auto; }
        .shared-title { font-weight: 700; letter-spacing: -0.01em; }
        .shared-subtitle { color: var(--bs-secondary-color) !important; }
        .shared-meta-pill {
            background: var(--bs-body-bg);
            border-color: var(--bs-border-color);
            font-weight: 500;
        }
        .shared-actions .btn { border-radius: var(--app-radius-sm); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.18); }
        .file-item { background: var(--bs-body-bg); }
        .file-item:hover { background: var(--bs-tertiary-bg); }
        .shared-file-open { padding: 0.65rem 0.85rem; border-radius: var(--app-radius-sm); }
        .shared-file-open:focus-visible { outline-color: var(--ext-blue-500); }
        .file-icon:not(.shared-folder-icon) { color: var(--bs-primary); }
        .file-submeta { color: var(--bs-secondary-color); }
        .shared-empty { color: var(--bs-secondary-color); }
        .file-preview-box { padding: 1.5rem 1rem; }
        .shared-message { max-width: 70ch; margin: 0.75rem 0 0; white-space: pre-line; overflow-wrap: anywhere; }
        @media (max-width: 767.98px) {
            /* The button comes before a tall preview. */
            .file-preview-box { justify-content: flex-start; }
            .file-preview-facts { order: -1; margin-bottom: 1rem; }
        }
        .file-preview-media {
            max-width: 100%;
            max-height: 68vh;
            border-radius: var(--app-radius);
            box-shadow: var(--app-shadow-sm);
            background: var(--bs-tertiary-bg);
        }
        .file-preview-pdf {
            width: 100%;
            height: 68vh;
            border: 0;
            border-radius: var(--app-radius);
            box-shadow: var(--app-shadow-sm);
            background: var(--bs-body-bg);
        }
        .file-preview-text {
            width: 100%;
            max-height: 64vh;
            overflow: auto;
            margin: 0;
            padding: 1rem;
            text-align: left;
            white-space: pre-wrap;
            word-break: break-word;
            font-size: 0.8125rem;
            line-height: 1.55;
            background: var(--bs-tertiary-bg);
            border: 1px solid var(--bs-border-color);
            border-radius: var(--app-radius);
            color: var(--bs-body-color);
        }
        .file-preview-audio { max-width: 540px; }
        /* The place for a picture is there before it has loaded, so the button below stays put. */
        img.file-preview-media { width: 100%; height: 60vh; object-fit: scale-down; }
        @media (max-width: 767.98px) { img.file-preview-media { height: 45vh; } }
        .shared-kind-image { color: #16874a; }
        .shared-kind-video { color: #8e4ec6; }
        .shared-kind-pdf { color: #d93a40; }
        [data-bs-theme="dark"] .shared-kind-image { color: #3dd68c; }
        [data-bs-theme="dark"] .shared-kind-video { color: #bf7af0; }
        [data-bs-theme="dark"] .shared-kind-pdf { color: #ff6369; }
        .preview-text { align-self: stretch; width: 100%; min-height: 400px; max-height: calc(100vh - 8rem); overflow: auto; margin: 0; padding: 1rem 1.25rem; text-align: left; white-space: pre-wrap; word-break: break-word; font-size: 0.8125rem; background: var(--bs-body-bg); color: var(--bs-body-color); }
        @media (max-width: 767.98px) {
            body, html { height: auto; }
            .shared-container {
                max-width: 100%;
                min-height: 100vh;
                height: auto;
                margin: 0;
                border: 0;
                border-radius: 0;
                box-shadow: none;
            }
            .shared-header { box-shadow: inset 0 3px 0 var(--ext-orange-500); }
            .file-preview-text { font-size: 0.8125rem; }
        }
    </style>
</head>
<body>
    <!-- The content of shared_template.php is compiled into shared-render.js. -->
    <div id="app" class="shared-container" role="main"></div>
    <script src="<?= base_url('assets/js/vue.runtime.global.prod.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/bootstrap.bundle.min.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/compiled/shared-render.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/api.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/format.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/file-preview.js?v=' . config('App')->version) ?>"></script>
    <script src="<?= base_url('assets/js/shared.js?v=' . config('App')->version) ?>"></script>
    <script <?= csp_script_nonce() ?>>
        createSharedApp({
            hash: <?= json_encode($hash, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            baseUrl: <?= json_encode(rtrim(site_url(), '/') . '/', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            csrfTokenName: <?= json_encode(csrf_token(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            csrfHash: <?= json_encode(csrf_hash(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            isFile: <?= json_encode((bool)$is_file) ?>,
            share: <?= json_encode($share, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            locale: <?= json_encode($locale, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            translations: <?= json_encode($translations, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            uploadMode: <?= json_encode((bool)$isUploadMode) ?>,
            uploadPolicy: <?= json_encode($uploadPolicy, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            shareTitle: <?= json_encode($shareTitle, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            shareModeLabel: <?= json_encode($shareModeLabel, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            shareExpiresAt: <?= json_encode((bool)$shareExpiresAt) ?>,
            shareExpiresDate: <?= json_encode($shareExpiresAt ? (int)$shareExpiresAt : 0) ?>,
            shareSender: <?= json_encode($shareSender, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            shareMessage: <?= json_encode($shareMessage, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            filename: <?= json_encode($filename ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>,
            size: <?= json_encode((int)($size ?? 0)) ?>,
        });
    </script>
</body>
</html>
