<?php

namespace Tests\Unit;

use CodeIgniter\Test\CIUnitTestCase;

final class TestStorageIsolationTest extends CIUnitTestCase
{
    public function testTestsNeverUseTheWritableDirectoryOfTheCheckout(): void
    {
        $paths = array_filter(get_object_vars(config('Storage')), static fn($value): bool => is_string($value) && str_contains($value, '/'));
        $this->assertGreaterThanOrEqual(12, count($paths));
        foreach ($paths + ['WRITEPATH' => WRITEPATH, 'session' => config('Session')->savePath, 'cache' => config('Cache')->file['storePath']] as $name => $path) {
            $this->assertStringContainsString('/extplorer-phpunit-', str_replace('\\', '/', $path), (string)$name);
        }
    }
}
