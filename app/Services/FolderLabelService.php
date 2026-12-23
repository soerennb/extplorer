<?php

declare(strict_types=1);

namespace App\Services;

use InvalidArgumentException;

/** Folder colour labels of local accounts. */
final class FolderLabelService extends AccountPathNotes
{
    /** Keep in step with FOLDER_COLORS in public/assets/js/store.js. */
    public const COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'purple', 'pink', 'gray'];
    protected const FILE = 'folder_labels.php';
    protected const TOO_MANY = 'Too many folder labels.';

    protected function assertValue(mixed $value): void
    {
        if (!in_array($value, self::COLORS, true)) throw new InvalidArgumentException('Unknown folder colour.');
    }
}
