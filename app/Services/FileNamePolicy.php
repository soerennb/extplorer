<?php

namespace App\Services;

use RuntimeException;

/**
 * Security policy for names that can be introduced into a writable tree.
 *
 * This policy is intentionally independent from per-user allowlists. An
 * allowlist may narrow accepted uploads, but it never re-enables a blocked name.
 * Files that a misconfigured web server could run as a program are blocked until
 * an administrator with all permissions allows them for the installation. Names
 * that configure the web server stay blocked in any case.
 */
final class FileNamePolicy
{
    /** @var list<string> */
    private const BLOCKED_EXTENSIONS = [
        'php', 'php3', 'php4', 'php5', 'php6', 'php7', 'php8', 'phps', 'phtml', 'phtm', 'pht', 'phar',
        'pl', 'py', 'rb', 'cgi', 'fcgi', 'asp', 'aspx', 'jsp', 'jspx',
        'exe', 'com', 'dll', 'so', 'sh', 'bash', 'zsh', 'ksh', 'bat', 'cmd', 'shtml',
    ];

    /**
     * C1 controls, bidirectional controls and invisible separators let a name
     * display differently from what it is ("invoice<RLO>fdp.html" looks like
     * a PDF). Joiners (U+200C/U+200D) stay valid for scripts and emoji.
     */
    private const INVISIBLE_CHARACTERS = '/[\x{0080}-\x{009F}\x{00AD}\x{061C}\x{180E}\x{200B}\x{200E}\x{200F}'
        . '\x{2028}-\x{202E}\x{2060}-\x{2064}\x{2066}-\x{206F}\x{FEFF}\x{FFF9}-\x{FFFB}]/u';

    /** @var list<string> */
    private const BLOCKED_NAMES = [
        '.htaccess',
        '.htpasswd',
        '.user.ini',
        'web.config',
    ];

    /** @param bool|null $allowPrograms Null follows the settings */
    public function __construct(private ?bool $allowPrograms = null) {}

    /** For uploads by visitors, who never may leave programs behind. */
    public static function forVisitors(): self
    {
        return new self(false);
    }

    /** @return list<string> what is blocked right now, without the dot at the start */
    public function blockedNames(): array
    {
        $names = array_map(static fn(string $name): string => ltrim($name, '.'), self::BLOCKED_NAMES);
        return $this->allowsPrograms() ? $names : [...self::BLOCKED_EXTENSIONS, ...$names];
    }

    private function allowsPrograms(): bool
    {
        return $this->allowPrograms ??= (bool)(new SettingsService())->get('allow_program_files', false);
    }

    public function assertSafe(string $filename): string
    {
        if ($filename === '' || $filename === '.' || $filename === '..') {
            throw new RuntimeException('Invalid filename.');
        }
        if (preg_match('/[\x00-\x1F\x7F]/', $filename) === 1 || preg_match(self::INVISIBLE_CHARACTERS, $filename) === 1) {
            throw new RuntimeException('Filename contains invalid characters.');
        }
        if (str_contains($filename, '/') || str_contains($filename, '\\')) {
            throw new RuntimeException('Invalid filename.');
        }
        if (str_contains($filename, ':') || preg_match('/[. ]\z/', $filename) === 1) {
            throw new RuntimeException('Invalid filename.');
        }
        if (strlen($filename) > 255) {
            throw new RuntimeException('Filename is too long.');
        }

        $normalized = strtolower($filename);
        $extension = strtolower((string)pathinfo($filename, PATHINFO_EXTENSION));
        // Windows treats these device names specially, even when an extension
        // is appended. Rejecting them keeps the policy consistent across local
        // and remote filesystems and avoids ambiguous archive/extraction names.
        if (preg_match('/\A(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?\z/i', $filename) === 1) {
            throw new RuntimeException('This filename is reserved by Windows.');
        }
        if (in_array($normalized, self::BLOCKED_NAMES, true)) {
            throw new RuntimeException('This filename is not allowed for security reasons.');
        }
        if ((in_array($extension, self::BLOCKED_EXTENSIONS, true) || in_array(ltrim($normalized, '.'), self::BLOCKED_EXTENSIONS, true))
            && !$this->allowsPrograms()) {
            throw new RuntimeException('Program files are not allowed on this server.');
        }

        return $filename;
    }

    /**
     * Validate every component of a root-relative path that is about to be
     * created or replaced. Traversal is handled by the filesystem path policy;
     * this method adds the dangerous-name policy to every component as well.
     */
    public function assertSafePath(string $path, bool $allowEmpty = false): string
    {
        $normalized = str_replace('\\', '/', trim($path));
        $relative = trim($normalized, '/');
        if ($relative === '') {
            if ($allowEmpty) {
                return $path;
            }
            throw new RuntimeException('A target filename is required.');
        }

        foreach (explode('/', $relative) as $component) {
            $this->assertSafe($component);
        }

        return $path;
    }

    /**
     * Applies the rules of the installation and then the optional user policy.
     *
     * @param mixed $allowed
     * @param mixed $blocked
     */
    public function isAllowed(string $filename, $allowed = null, $blocked = null): bool
    {
        try {
            $this->assertSafe($filename);
        } catch (RuntimeException) {
            return false;
        }

        $extension = strtolower((string)pathinfo($filename, PATHINFO_EXTENSION));
        $allowedExtensions = $this->normalizeExtensions($allowed);
        if ($allowedExtensions !== [] && !in_array($extension, $allowedExtensions, true)) {
            return false;
        }

        $blockedExtensions = $this->normalizeExtensions($blocked);
        return !in_array($extension, $blockedExtensions, true);
    }

    /** A delegate may only grant a policy at least as restrictive as its own. */
    public function containsPolicy(array $actor, array $target): bool
    {
        $actorAllowed = $this->normalizeExtensions($actor['allowed_extensions'] ?? null);
        $actorBlocked = $this->normalizeExtensions($actor['blocked_extensions'] ?? null);
        $targetAllowed = $this->normalizeExtensions($target['allowed_extensions'] ?? null);
        $targetBlocked = $this->normalizeExtensions($target['blocked_extensions'] ?? null);
        if ($targetAllowed !== []) {
            $effective = array_diff($targetAllowed, $targetBlocked);
            return ($actorAllowed === [] || array_diff($effective, $actorAllowed) === [])
                && array_intersect($effective, $actorBlocked) === [];
        }
        // An unrestricted allowlist includes extensionless files and infinitely
        // many extensions; a finite allowlist can never contain that policy.
        return $actorAllowed === [] && array_diff($actorBlocked, $targetBlocked) === [];
    }

    /**
     * People write lists as "jpg, png", "*.jpg; *.png" or one per line.
     *
     * @return array{extensions: list<string>, invalid: list<string>}
     */
    public function parseExtensionList(string $input): array
    {
        $result = ['extensions' => [], 'invalid' => []];
        foreach (preg_split('~[\s,;/|]+~', $input, -1, PREG_SPLIT_NO_EMPTY) ?: [] as $entry) {
            $extension = strtolower(ltrim($entry, '*.'));
            if ($extension !== '' && preg_match('/\A[a-z0-9]+\z/', $extension) === 1) $result['extensions'][] = $extension;
            else $result['invalid'][] = $entry;
        }
        return ['extensions' => array_values(array_unique($result['extensions'])), 'invalid' => array_values(array_unique($result['invalid']))];
    }

    /** @param mixed $raw @return list<string> */
    private function normalizeExtensions($raw): array
    {
        if (is_string($raw)) {
            return $this->parseExtensionList($raw)['extensions'];
        }
        if (!is_array($raw)) {
            return [];
        }

        $result = [];
        foreach ($raw as $extension) {
            $extension = strtolower(ltrim(trim((string)$extension), '.'));
            if ($extension !== '' && preg_match('/\A[a-z0-9]+\z/', $extension)) {
                $result[] = $extension;
            }
        }

        return array_values(array_unique($result));
    }
}
