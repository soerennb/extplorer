<?php

declare(strict_types=1);

namespace App\Services;

use App\Services\VFS\PathPolicy;
use InvalidArgumentException;

/** Something that local accounts note about their entries, keyed by virtual path. */
abstract class AccountPathNotes
{
    protected const MAX_PER_USER = 500;
    protected const FILE = '';
    protected const TOO_MANY = '';
    private const MAX_PATH_BYTES = 4096;

    private string $path;

    abstract protected function assertValue(mixed $value): void;

    public function __construct(?string $path = null)
    {
        $this->path = $path ?? config('Storage')->state . '/' . static::FILE;
    }

    /** @return array<string, string>|null null until the account has stored notes */
    public function forUser(string $username): ?array
    {
        $notes = AtomicFileStore::read($this->path)[$username] ?? null;
        return is_array($notes) ? $notes : null;
    }

    /**
     * Merge changes into the account's notes; null removes a note.
     *
     * @param array<array-key, mixed> $changes
     * @return array<string, string>
     */
    public function update(string $username, array $changes): array
    {
        if (count($changes) > static::MAX_PER_USER) throw new InvalidArgumentException(static::TOO_MANY);
        $valid = [];
        foreach ($changes as $path => $value) {
            $path = PathPolicy::normalizeRelative((string)$path);
            if ($path === '' || strlen($path) > self::MAX_PATH_BYTES) throw new InvalidArgumentException('Invalid folder path.');
            if ($value !== null) $this->assertValue($value);
            $valid[$path] = $value;
        }

        return AtomicFileStore::transaction($this->path, function (array &$all) use ($username, $valid): array {
            $notes = is_array($all[$username] ?? null) ? $all[$username] : [];
            foreach ($valid as $path => $value) {
                if ($value === null) unset($notes[$path]);
                else $notes[$path] = $value;
            }
            if (count($notes) > static::MAX_PER_USER) throw new InvalidArgumentException(static::TOO_MANY);
            return $all[$username] = $notes;
        });
    }

    /** Keep notes attached when a folder or one of its ancestors is renamed or moved. */
    public function move(string $username, string $from, string $to): void
    {
        $from = PathPolicy::normalizeRelative($from);
        $to = PathPolicy::normalizeRelative($to);
        if ($from === '' || $to === '' || $from === $to || !AtomicFileStore::exists($this->path)) return;

        // Everyone sees the same Shared folder; all other roots belong to one account.
        $everyone = str_starts_with($from, 'Shared/') && str_starts_with($to, 'Shared/');
        $affected = static fn(array $notes): bool => array_filter(array_keys($notes),
            static fn($path): bool => self::isWithin((string)$path, $from)) !== [];
        $candidates = AtomicFileStore::read($this->path);
        if (!$everyone) $candidates = array_intersect_key($candidates, [$username => true]);
        if (array_filter($candidates, static fn($notes): bool => is_array($notes) && $affected($notes)) === []) return;

        AtomicFileStore::transaction($this->path, function (array &$all) use ($username, $from, $to, $everyone): void {
            foreach ($all as $owner => $notes) {
                if ((!$everyone && (string)$owner !== $username) || !is_array($notes)) continue;
                $kept = $moved = [];
                foreach ($notes as $path => $value) {
                    $path = (string)$path;
                    if (self::isWithin($path, $from)) $moved[$to . substr($path, strlen($from))] = $value;
                    else $kept[$path] = $value;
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
