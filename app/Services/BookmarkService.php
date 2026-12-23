<?php

declare(strict_types=1);

namespace App\Services;

use InvalidArgumentException;

/** Bookmarks of local accounts. The value says whether the entry is a folder or a file; the newest comes last. */
final class BookmarkService extends AccountPathNotes
{
    protected const MAX_PER_USER = 100;
    protected const FILE = 'bookmarks.php';
    protected const TOO_MANY = 'Too many bookmarks.';

    protected function assertValue(mixed $value): void
    {
        if (!in_array($value, ['dir', 'file'], true)) throw new InvalidArgumentException('Unknown bookmark type.');
    }
}
