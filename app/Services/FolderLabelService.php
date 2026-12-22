<?php

declare(strict_types=1);

namespace App\Services;

use App\Services\VFS\PathPolicy;
use InvalidArgumentException;

/** Folder colour labels of local accounts, keyed by virtual path. */
final class FolderLabelService
{
    /** Keep in step with FOLDER_COLORS in public/assets/js/store.js. */
    public const COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'purple', 'pink', 'gray'];
    private const MAX_PER_USER = 500;
    private const MAX_PATH_BYTES = 4096;

    private string $path;

    public function __construct(?string $path = null)
    {
        $this->path = $path ?? config('Storage')->state . '/folder_labels.php';
    }

    /** @return array<string, string>|null null until the account has stored labels */
    public function forUser(string $username): ?array
    {
        $labels = AtomicFileStore::read($this->path)[$username] ?? null;
        return is_array($labels) ? $labels : null;
    }

    /**
     * Merge changes into the account's labels; null removes a label.
     *
     * @param array<array-key, mixed> $changes
     * @return array<string, string>
     */
    public function update(string $username, array $changes): array
    {
        if (count($changes) > self::MAX_PER_USER) throw new InvalidArgumentException('Too many folder labels.');
        $valid = [];
        foreach ($changes as $path => $color) {
            $path = PathPolicy::normalizeRelative((string)$path);
            if ($path === '' || strlen($path) > self::MAX_PATH_BYTES) throw new InvalidArgumentException('Invalid folder path.');
            if ($color !== null && !in_array($color, self::COLORS, true)) throw new InvalidArgumentException('Unknown folder colour.');
            $valid[$path] = $color;
        }

        return AtomicFileStore::transaction($this->path, function (array &$all) use ($username, $valid): array {
            $labels = is_array($all[$username] ?? null) ? $all[$username] : [];
            foreach ($valid as $path => $color) {
                if ($color === null) unset($labels[$path]);
                else $labels[$path] = $color;
            }
            if (count($labels) > self::MAX_PER_USER) throw new InvalidArgumentException('Too many folder labels.');
            return $all[$username] = $labels;
        });
    }

    /** Keep labels attached when a folder or one of its ancestors is renamed or moved. */
    public function move(string $username, string $from, string $to): void
    {
        $from = PathPolicy::normalizeRelative($from);
        $to = PathPolicy::normalizeRelative($to);
        if ($from === '' || $to === '' || $from === $to || !AtomicFileStore::exists($this->path)) return;

        // Everyone sees the same Shared folder; all other roots belong to one account.
        $everyone = str_starts_with($from, 'Shared/') && str_starts_with($to, 'Shared/');
        $affected = static fn(array $labels): bool => array_filter(array_keys($labels),
            static fn($path): bool => self::isWithin((string)$path, $from)) !== [];
        $candidates = AtomicFileStore::read($this->path);
        if (!$everyone) $candidates = array_intersect_key($candidates, [$username => true]);
        if (array_filter($candidates, static fn($labels): bool => is_array($labels) && $affected($labels)) === []) return;

        AtomicFileStore::transaction($this->path, function (array &$all) use ($username, $from, $to, $everyone): void {
            foreach ($all as $owner => $labels) {
                if ((!$everyone && (string)$owner !== $username) || !is_array($labels)) continue;
                $kept = $moved = [];
                foreach ($labels as $path => $color) {
                    $path = (string)$path;
                    if (self::isWithin($path, $from)) $moved[$to . substr($path, strlen($from))] = $color;
                    else $kept[$path] = $color;
                }
                $all[$owner] = array_replace($kept, $moved);
            }
        });
    }

    public function deleteUser(string $username): void
    {
        if ($this->forUser($username) === null) return;
        AtomicFileStore::transaction($this->path, static function (array &$all) use ($username): void {
            unset($all[$username]);
        });
    }

    private static function isWithin(string $path, string $folder): bool
    {
        return $path === $folder || str_starts_with($path, $folder . '/');
    }
}
