<?php

namespace Tests\Unit;

use App\Services\SettingsInputPolicy;
use App\Services\SettingsService;
use App\Services\SettingsValidationException;
use CodeIgniter\Test\CIUnitTestCase;
use Tests\Support\StorageSandbox;

final class SettingsInputPolicyTest extends CIUnitTestCase
{
    public function testListsMaskedPasswordAndFalseBooleanHaveOneCanonicalInput(): void
    {
        $result = (new SettingsInputPolicy())->normalize(['smtp_pass' => '********', 'webdav_enabled' => 'false',
            'remote_endpoint_allowlist' => ['invalid legacy'], 'remote_endpoint_allowlist_text' => '',
            'share_upload_allowed_extensions_text' => 'TXT,.jpg;txt'], []);
        $this->assertArrayNotHasKey('smtp_pass', $result);
        $this->assertFalse($result['webdav_enabled']);
        $this->assertSame([], $result['remote_endpoint_allowlist']);
        $this->assertSame(['jpg', 'txt'], $result['share_upload_allowed_extensions']);
    }

    public function testNewMountRootsMustBeExistingAbsoluteFolders(): void
    {
        $policy = new SettingsInputPolicy();
        $current = ['mount_root_allowlist' => ['/not/connected/now']];
        $this->assertSame(['/not/connected/now', sys_get_temp_dir()],
            $policy->normalize(['mount_root_allowlist_text' => "/not/connected/now\n" . sys_get_temp_dir()], $current)['mount_root_allowlist']);
        foreach (['srv/data', '/does/not/exist', '../tmp'] as $path) {
            try {
                $policy->normalize(['mount_root_allowlist_text' => $path], $current);
                $this->fail($path . ' must be rejected.');
            } catch (\App\Services\SettingsValidationException $exception) {
                $this->assertSame(['key' => 'error_mount_root_invalid', 'params' => ['path' => $path]], \App\Services\ApiErrorCatalog::identify($exception->getMessage()));
            }
        }
    }

    public function testChangingMaximumCannotInvalidateTheExistingDefault(): void
    {
        $this->expectException(SettingsValidationException::class);
        $this->expectExceptionMessage('cannot exceed');
        (new SettingsInputPolicy())->normalize(['transfer_max_expiry_days' => 3], ['default_transfer_expiry' => 7]);
    }

    public function testRuntimeDefaultsNormalizeLegacyTypesBeforeReachingTheBrowser(): void
    {
        $sandbox = new StorageSandbox();
        try {
            (new SettingsService())->saveSettings(['log_retention_count' => '3000', 'webdav_enabled' => 'false', 'upload_max_file_mb' => 'invalid']);
            $settings = (new SettingsService())->getSettings();
            $this->assertSame(3000, $settings['log_retention_count']);
            $this->assertFalse($settings['webdav_enabled']);
            $this->assertSame(100, $settings['upload_max_file_mb']);
        } finally { $sandbox->close(); }
    }

    public function testUnusableUploadExtensionsAreRejectedInsteadOfAllowingEveryType(): void
    {
        $this->expectException(SettingsValidationException::class);
        (new SettingsInputPolicy())->normalize(['share_upload_allowed_extensions_text' => 'c++'], []);
    }
}
