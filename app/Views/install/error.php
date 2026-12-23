<?php
/**
 * @var \App\Services\BundleTranslations $texts
 * @var string $error
 */
?>
<?= view('install/head', ['texts' => $texts, 'title' => $texts->get('install_unavailable') . ' - eXtplorer 3']) ?>
<body>
    <main class="install-card">
        <h1 class="h4"><?= esc($texts->get('install_unavailable')) ?></h1>
        <div class="alert alert-danger" role="alert"><?= esc($error) ?></div>
        <p class="text-muted small"><?= esc($texts->get('install_unavailable_hint')) ?></p>
        <a href="<?= site_url('install') ?>" class="btn btn-primary"><?= esc($texts->get('try_again')) ?></a>
    </main>
</body>
</html>
