<?php

declare(strict_types=1);

namespace App\Services;

/** PHP reports a full disk only in the text of a warning. */
final class StorageFullDetector
{
    public const MESSAGE = 'The server has no free storage space left.';
    public const CODE = 'storage_full';

    public static function matches(string $message): bool
    {
        // 28 is ENOSPC and 122 is EDQUOT.
        return preg_match('/\berrno=(?:28|122)\b|No space left on device|Disk quota exceeded|possibly out of free disk space/i', $message) === 1;
    }

    public static function caused(\Throwable $exception): bool
    {
        for ($cause = $exception; $cause !== null; $cause = $cause->getPrevious()) {
            if (self::matches($cause->getMessage())) return true;
        }
        return false;
    }
}
