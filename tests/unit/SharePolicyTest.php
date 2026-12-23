<?php

namespace Tests\Unit;

use App\Services\PublicException;
use App\Services\SharePolicy;
use CodeIgniter\Test\CIUnitTestCase;
use PHPUnit\Framework\Attributes\DataProvider;

final class SharePolicyTest extends CIUnitTestCase
{
    public function testMissingExpiryUsesTheDefaultOnlyWhenRequired(): void
    {
        $this->assertNull((new SharePolicy([]))->expiresAt(null));
        $expiresAt = (new SharePolicy(['share_require_expiry' => true, 'share_default_expiry_days' => 5]))->expiresAt('');
        $this->assertEqualsWithDelta(time() + 5 * 86400, $expiresAt, 2);
        $this->assertSame(strtotime('tomorrow'), (new SharePolicy([]))->expiresAt(date('Y-m-d', strtotime('tomorrow'))));
    }

    public static function rejectedExpiries(): iterable
    {
        yield 'past' => [static fn(): int => time() - 60, 'must be in the future'];
        yield 'beyond the maximum' => [static fn(): int => time() + 5 * 86400, 'maximum allowed of 2 days'];
        yield 'not a date' => [static fn(): string => 'someday', 'not a valid date'];
    }

    #[DataProvider('rejectedExpiries')]
    public function testInvalidExpiryIsRejected(\Closure $input, string $message): void
    {
        $this->expectException(PublicException::class);
        $this->expectExceptionMessage($message);
        (new SharePolicy(['share_max_expiry_days' => 2]))->expiresAt($input());
    }

    public function testDescriptionClampsTheConfiguredDays(): void
    {
        $policy = (new SharePolicy(['share_require_password' => true, 'share_require_expiry' => true,
            'share_default_expiry_days' => 999, 'share_max_expiry_days' => 30]))->describe();
        $this->assertTrue($policy['require_password']);
        $this->assertTrue($policy['require_expiry']);
        $this->assertSame([30, 30], [$policy['default_expiry_days'], $policy['max_expiry_days']]);
        $this->assertSame(['read'], $policy['available_modes']);
        $this->assertSame(['read', 'upload'], (new SharePolicy(['allow_public_uploads' => true]))->modes());
    }

    public function testOwnersAndVisitorsSeeTheSameExtensions(): void
    {
        $policy = new SharePolicy(['share_upload_allowed_extensions' => ['.PDF', ' pdf', 'c++', '']]);
        $visitor = $policy->uploadLimits('upload', ['bytes' => 0, 'files' => 0]);
        $this->assertSame(['c++', 'pdf'], $visitor['allowed_extensions']);
        $this->assertSame('.c++, .pdf', $visitor['allowed_extensions_label']);
        $this->assertSame($visitor['allowed_extensions'], $policy->describe()['upload_policy']['allowed_extensions']);
    }

    public function testUploadLimitsReportWhatIsLeft(): void
    {
        $limits = (new SharePolicy(['share_upload_quota_mb' => 1, 'share_upload_max_files' => 3]))
            ->uploadLimits('upload', ['bytes' => 1048000, 'files' => 5]);
        $this->assertSame([1048576, 576, 0], [$limits['quota_bytes'], $limits['quota_remaining_bytes'], $limits['files_remaining']]);
        $unlimited = (new SharePolicy([]))->uploadLimits('upload', ['bytes' => 9, 'files' => 9]);
        $this->assertNull($unlimited['quota_remaining_bytes']);
        $this->assertNull($unlimited['files_remaining']);
    }

    public function testVisitorsSeeTheSmallestUploadLimit(): void
    {
        $limit = static fn(int $configuredMb, int $server): int => (new SharePolicy(['upload_max_file_mb' => $configuredMb], $server))
            ->uploadLimits('upload', ['bytes' => 0, 'files' => 0])['max_file_bytes'];
        $this->assertSame(2097152, $limit(100, 2097152));
        $this->assertSame(1048576, $limit(1, 2097152));
        $this->assertSame(2097152, $limit(0, 2097152));
        $this->assertSame(0, $limit(0, 0));
    }

    public function testVisitorsLearnWhenUploadsAreSwitchedOff(): void
    {
        $usage = ['bytes' => 0, 'files' => 0];
        $this->assertFalse((new SharePolicy([]))->uploadLimits('upload', $usage)['accepts_uploads']);
        $this->assertTrue((new SharePolicy(['allow_public_uploads' => true]))->uploadLimits('upload', $usage)['accepts_uploads']);
    }

    public function testExpiredLinksAreRecognised(): void
    {
        $this->assertTrue(\App\Services\ShareService::isExpired(['expires_at' => time() - 1]));
        $this->assertFalse(\App\Services\ShareService::isExpired(['expires_at' => time() + 60]));
        $this->assertFalse(\App\Services\ShareService::isExpired(['expires_at' => null]));
    }
}
