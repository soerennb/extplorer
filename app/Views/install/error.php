<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Installation Error</title>
    <link rel="stylesheet" href="<?= base_url('assets/css/bootstrap.min.css?v=' . config('App')->version) ?>">
    <style <?= csp_style_nonce() ?>>
        body { padding-top: 50px; background-color: #f8f9fa; }
        .error-card { max-width: 600px; margin: 0 auto; background: var(--bs-body-bg, #fff); padding: 2rem; border-radius: 12px; border: 1px solid #f1aeb5; background-color: #fff5f5; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08); }
    </style>
</head>
<body>
    <div class="container">
        <div class="error-card">
            <h1 class="h4">Installation unavailable</h1>
            <p><?= esc($error ?? 'The application cannot be initialized safely.') ?></p>
            <p class="text-muted small">Check the writable directory permissions and the application logs. Do not make the directory world-writable.</p>
            
            <a href="<?= site_url('install') ?>" class="btn btn-primary mt-3">Retry</a>
        </div>
    </div>
</body>
</html>
