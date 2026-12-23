<?php

namespace App\Services;

use App\Models\UserModel;
use App\Services\VFS\FileCapabilities;
use App\Services\VFS\IFileSystem;
use App\Services\VFS\PathPolicy;
use App\Services\VFS\VfsFactory;

/**
 * Lets shared links and version histories follow a moved or renamed entry.
 * Create it before the move, because the old location cannot be resolved afterwards.
 */
final class MoveFollower
{
    private string $from;
    private string $to = '';
    private ?string $source;
    private ?string $target = null;
    /** @var array<string, array<string, string>> */
    private array $roots = [];

    public function __construct(private string $actor, private IFileSystem $fs, string $from)
    {
        $this->from = PathPolicy::normalizeRelative($from);
        $this->source = FileCapabilities::localPath($fs, $from);
    }

    public function follow(string $to): void
    {
        $this->to = PathPolicy::normalizeRelative($to);
        $this->target = FileCapabilities::localPath($this->fs, $to);
        if ($this->source === null || $this->target === null || $this->source === $this->target) return;
        (new ShareService())->movePaths(fn(string $owner, string $path): ?string => $this->shareable($this->translate($owner, $path)));
        (new FolderShareService())->movePaths(fn(string $owner, string $path): ?string => $this->shareable($this->translate($owner, $path)));
        $this->moveVersions();
    }

    /** The new path in the view of $owner, or null when the entry did not move or left what this account can see. */
    private function translate(string $owner, string $path): ?string
    {
        if ($owner === $this->actor && ($suffix = $this->suffix($path, $this->from)) !== null) return $this->to . $suffix;
        [$alias, $relative] = explode('/', $path, 2) + [1 => ''];
        $root = $this->rootsOf($owner)[$alias] ?? null;
        if ($root === null) return null;
        $suffix = $this->suffix(rtrim($root . '/' . $relative, '/'), $this->source);
        if ($suffix === null) return null;
        $inside = $this->suffix($this->target . $suffix, $root);
        return $inside === null || $inside === '' ? null : $alias . $inside;
    }

    /** Links work only for the Home and Shared folders. */
    private function shareable(?string $path): ?string
    {
        return $path !== null && preg_match('#\A(?:Home|Shared)/.#s', $path) === 1 ? $path : null;
    }

    private function suffix(string $path, string $parent): ?string
    {
        if ($path === $parent) return '';
        return str_starts_with($path, $parent . '/') ? substr($path, strlen($parent)) : null;
    }

    /** @return array<string, string> */
    private function rootsOf(string $owner): array
    {
        if (isset($this->roots[$owner])) return $this->roots[$owner];
        $roots = [];
        $user = $owner === '' ? null : (new UserModel())->getUser($owner);
        foreach ($user === null ? [] : ['Home', 'Shared'] as $alias) {
            try {
                $root = realpath(VfsFactory::localRoot($alias, $user));
                if ($root !== false) $roots[$alias] = $root;
            } catch (\RuntimeException) {
                // An invalid home directory has nothing that could follow.
            }
        }
        return $this->roots[$owner] = $roots;
    }

    private function moveVersions(): void
    {
        $files = null;
        $owners = array_map('strval', array_column((new UserModel())->getUsers(), 'username'));
        foreach (array_unique([...$owners, $this->actor]) as $owner) {
            if (!VersionService::hasVersions($owner)) continue;
            $old = $owner === $this->actor ? [$this->from] : [];
            foreach ($this->rootsOf($owner) as $alias => $root) {
                $inside = $this->suffix($this->source, $root);
                if ($inside !== null && $inside !== '') $old[] = $alias . $inside;
            }
            $versions = new VersionService($owner);
            foreach (array_unique($old) as $path) {
                foreach ($files ??= $this->movedFiles() as $file) {
                    $new = $this->translate($owner, $path . $file);
                    if ($new !== null) $versions->move($path . $file, $new);
                }
            }
        }
    }

    /** @return list<string> Paths of the moved files below the moved entry, or one empty path for a file */
    private function movedFiles(): array
    {
        if (!is_dir($this->target)) return [''];
        $budget = (new ResourcePolicy())->startOperation();
        $files = [];
        $tree = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($this->target, \FilesystemIterator::SKIP_DOTS),
            \RecursiveIteratorIterator::LEAVES_ONLY, \RecursiveIteratorIterator::CATCH_GET_CHILD);
        foreach ($tree as $file) {
            $budget->tick();
            if ($file->isFile() && !$file->isLink()) $files[] = '/' . str_replace('\\', '/', $tree->getSubPathname());
        }
        return $files;
    }
}
