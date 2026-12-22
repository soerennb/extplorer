<?php

/**
 * Gives every PHPUnit process its own writable directory.
 *
 * Tests change users, settings and files. They must never reach the writable
 * directory of the checkout, not even when a run is aborted or runs in parallel.
 */
(static function (): void {
    $root = sys_get_temp_dir() . '/extplorer-phpunit-' . bin2hex(random_bytes(8));
    foreach (['config', 'logs', 'session', 'uploads', 'file_manager_root', 'shared', 'trash', 'versions', 'cache', 'runtime', 'backups', 'debugbar'] as $directory) {
        if (!mkdir($root . '/' . $directory, 0700, true)) throw new RuntimeException('Unable to create the test storage.');
    }
    // Set every path: values from the environment or .env must not lead back to real data.
    foreach ([
        'WRITEPATH' => '', 'EXTPLORER_WRITE_PATH' => '', 'EXTPLORER_STATE_PATH' => '/config', 'EXTPLORER_CACHE_PATH' => '/cache',
        'EXTPLORER_SESSION_PATH' => '/session', 'EXTPLORER_FILE_MANAGER_ROOT' => '/file_manager_root',
    ] as $name => $suffix) {
        putenv($name . '=' . $root . $suffix);
    }

    $owner = getmypid();
    register_shutdown_function(static function () use ($root, $owner): void {
        if (getmypid() !== $owner) return;
        $entries = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS),
            RecursiveIteratorIterator::CHILD_FIRST
        );
        foreach ($entries as $entry) {
            $entry->isDir() && !$entry->isLink() ? @rmdir($entry->getPathname()) : @unlink($entry->getPathname());
        }
        @rmdir($root);
    });
})();

require __DIR__ . '/../vendor/codeigniter4/framework/system/Test/bootstrap.php';
