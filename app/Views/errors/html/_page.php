<?php
/**
 * The page for errors outside the application. It must work even when much else does not,
 * so every lookup falls back to English.
 *
 * @var string $titleKey
 * @var string $titleText
 * @var string $messageKey
 * @var string $messageText
 * @var string $message     Technical text, never shown in production
 */
$locale = 'en';
$texts = [];
try {
    $locales = config('I18n')->supportedLocales();
    $request = service('request');
    $negotiated = $request instanceof \CodeIgniter\HTTP\IncomingRequest ? $request->negotiate('language', $locales) : 'en';
    $locale = in_array($negotiated, $locales, true) ? $negotiated : 'en';
    $texts = json_decode((string)file_get_contents(FCPATH . 'assets/i18n/' . $locale . '.json'), true) ?: [];
} catch (\Throwable) {
    // The English texts below remain.
}
$text = static fn(string $key, string $fallback): string => is_string($texts[$key] ?? null) && $texts[$key] !== '' ? $texts[$key] : $fallback;
$version = '?v=' . config('App')->version;
?>
<!DOCTYPE html>
<html lang="<?= esc($locale) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <title><?= esc($text($titleKey, $titleText)) ?> - eXtplorer 3</title>
    <link rel="icon" type="image/svg+xml" href="<?= base_url('favicon.svg') ?>">
    <script src="<?= base_url('assets/js/theme-init.js' . $version) ?>"></script>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css' . $version) ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/ui.css' . $version) ?>">
    <style <?= csp_style_nonce() ?>>
        body { min-height: 100vh; margin: 0; display: flex; align-items: center; justify-content: center; padding: 1.25rem; background: var(--ext-canvas); }
        .error-card { width: 100%; max-width: 480px; border-radius: var(--app-radius-lg); box-shadow: var(--app-shadow-md); overflow: hidden; }
        .error-brand { padding: 1.25rem 1.5rem; background: var(--app-brand-gradient); }
    </style>
</head>
<body>
    <main class="card error-card">
        <div class="error-brand"><img src="<?= base_url('logo-compact-dark.svg') ?>" alt="eXtplorer 3" width="140" height="35"></div>
        <div class="card-body p-4 p-md-5 text-center">
            <h1 class="h4 mb-2"><?= esc($text($titleKey, $titleText)) ?></h1>
            <p class="text-muted mb-4"><?= esc($text($messageKey, $messageText)) ?></p>
<?php if (ENVIRONMENT !== 'production' && $message !== '') : ?>
            <p class="small text-break"><code><?= esc($message) ?></code></p>
<?php endif; ?>
            <a class="btn btn-primary" href="<?= esc(site_url(), 'attr') ?>"><?= esc($text('error_page_home', 'Go to the start page')) ?></a>
        </div>
    </main>
</body>
</html>
