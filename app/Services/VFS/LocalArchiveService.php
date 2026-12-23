<?php

namespace App\Services\VFS;

use App\Services\AccountFilePolicy;
use App\Services\FileNamePolicy;
use App\Services\PublicException;
use App\Services\ResourcePolicy;
use App\Services\TargetConflictService;
use Exception;
use ZipArchive;
use PharData;

/** Archive format safety is independent from the ordinary local file adapter. */
final class LocalArchiveService
{
    private ?\App\Services\OperationBudget $operationBudget = null;
    private ?AccountFilePolicy $filePolicy = null;
    private bool $overwrite = true;
    /** Moves an existing file away before it is replaced; receives its path in this storage. */
    private ?\Closure $setAside = null;
    private string $destination = '';
    private int $archiveEntries = 0;
    private int $archiveBytes = 0;

    public function __construct(private LocalAdapter $fs, private ResourcePolicy $resourcePolicy) {}

    private function assertWritableTarget(string $path): void
    {
        (new FileNamePolicy())->assertSafePath($path);
    }

    public function archive(array $sources, string $destination): bool
    {
        $this->operationBudget = $this->resourcePolicy->startOperation();
        $this->archiveEntries = 0;
        $this->archiveBytes = 0;
        $fullDest = $this->fs->resolvePath($destination);
        $this->assertWritableTarget($destination);
        $ext = strtolower(pathinfo($fullDest, PATHINFO_EXTENSION));

        if (str_ends_with(strtolower($fullDest), '.tar.gz')) {
            $ext = 'tar.gz';
        }

        if (!in_array($ext, ['zip', 'tar', 'tar.gz'], true)) {
            throw new PublicException(lang('Files.archive_format'), 'archive_format_unsupported', null, 422);
        }

        // The archive libraries open files by name, so sources and result stay private until the end.
        $staging = new PrivateStaging($this->resourcePolicy);
        $finished = $ext === 'zip' ? $this->buildZip($sources, $staging) : $this->buildTar($sources, $staging, $ext === 'tar.gz');
        $input = @fopen($finished, 'rb');
        if ($input === false) throw new Exception("Cannot create archive: $destination");
        try {
            return DirectoryAnchor::replace($fullDest, static function ($output) use ($input): void {
                if (stream_copy_to_stream($input, $output) !== fstat($input)['size']) throw new Exception('Unable to write archive.');
            }, DirectoryAnchor::modeFor($fullDest));
        } finally {
            fclose($input);
        }
    }

    private function buildZip(array $sources, PrivateStaging $staging): string
    {
        $archive = $staging->directory . '/archive.zip';
        $zip = new ZipArchive();
        if ($zip->open($archive, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            throw new Exception('Cannot create zip file.');
        }
        try {
            foreach ($sources as $source) {
                $source = (string)$source;
                $this->addToZip($zip, $staging, $source, basename($this->fs->resolvePath($source)));
            }
        } catch (\Throwable $exception) {
            $zip->unchangeAll();
            $zip->close();
            throw $exception;
        }
        if (!$zip->close()) throw new Exception('Cannot finalize zip file.');
        return $archive;
    }

    private function addToZip(ZipArchive $zip, PrivateStaging $staging, string $source, string $entryName): void
    {
        $this->operationBudget?->tick();
        if (is_dir($this->fs->resolvePath($source))) {
            $this->reserveArchive();
            $zip->addEmptyDir($entryName);
            foreach ($this->entries($source) as $name) {
                $this->addToZip($zip, $staging, $source . '/' . $name, $entryName . '/' . $name);
            }
        } elseif (!$zip->addFile($this->stageSource($staging, $source), $entryName)) {
            throw new Exception("Unable to add archive source: {$source}");
        }
    }

    private function buildTar(array $sources, PrivateStaging $staging, bool $compress): string
    {
        $archive = $staging->directory . '/archive.tar';
        $phar = new PharData($archive);
        foreach (array_values($sources) as $index => $source) {
            $source = (string)$source;
            if (is_dir($this->fs->resolvePath($source))) {
                $this->stageTree($staging, $source, 'source-' . $index);
                $phar->buildFromDirectory($staging->directory . '/source-' . $index);
            } else {
                $phar->addFile($this->stageSource($staging, $source), basename($this->fs->resolvePath($source)));
            }
        }
        if (!$compress) return $archive;
        $phar->compress(\Phar::GZ);
        return $archive . '.gz';
    }

    private function stageTree(PrivateStaging $staging, string $source, string $target): void
    {
        $this->reserveArchive();
        if (!mkdir($staging->directory . '/' . $target, 0700)) throw new Exception('Unable to stage archive source.');
        foreach ($this->entries($source) as $name) {
            $child = $source . '/' . $name;
            if (is_dir($this->fs->resolvePath($child))) $this->stageTree($staging, $child, $target . '/' . $name);
            else $this->stageSource($staging, $child, $target . '/' . $name);
        }
    }

    private function stageSource(PrivateStaging $staging, string $source, ?string $name = null): string
    {
        $this->operationBudget?->tick();
        $remaining = max(0, $this->resourcePolicy->maxArchiveBytes() - $this->archiveBytes);
        $this->reserveArchive((int)(@filesize($this->fs->resolvePath($source)) ?: 0));
        return $staging->add($this->fs, $source, $name, $remaining);
    }

    /** @return list<string> */
    private function entries(string $directory): array
    {
        return DirectoryAnchor::within($this->fs->resolvePath($directory), static function (): array {
            $names = [];
            foreach (scandir('.') ?: [] as $name) {
                if ($name === '.' || $name === '..') continue;
                if (is_link('./' . $name)) throw new Exception('Refusing to archive symbolic links.');
                $names[] = $name;
            }
            return $names;
        });
    }

    private function reserveArchive(int $bytes = 0): void
    {
        $this->archiveEntries++;
        $this->archiveBytes += max(0, $bytes);
        if ($this->archiveEntries > $this->resourcePolicy->maxArchiveEntries()
            || $this->archiveBytes > $this->resourcePolicy->maxArchiveBytes()) {
            throw new Exception('Archive exceeds the configured safety limits.');
        }
    }

    public function extract(string $archive, string $destination, ?AccountFilePolicy $policy = null, bool $overwrite = true, ?\Closure $setAside = null): bool
    {
        $this->filePolicy = $policy;
        $this->overwrite = $overwrite;
        $this->setAside = $setAside;
        $this->destination = trim(str_replace('\\', '/', $destination), '/');
        $this->operationBudget = $this->resourcePolicy->startOperation();
        $fullArchive = $this->fs->resolvePath($archive);
        if (trim(str_replace('\\', '/', $destination), '/') !== '') {
            $this->assertWritableTarget($destination);
        }
        $fullDest = $this->fs->resolvePath($destination);
        $ext = strtolower(pathinfo($fullArchive, PATHINFO_EXTENSION));

        if (str_ends_with(strtolower($fullArchive), '.tar.gz')) {
            $ext = 'tar.gz';
        }

        if (!in_array($ext, ['zip', 'tar', 'tar.gz'], true)) {
            throw new Exception("Failed to open or unsupported archive: $archive");
        }
        $staging = new PrivateStaging($this->resourcePolicy);
        $privateArchive = $staging->add($this->fs, $archive, 'archive.' . $ext,
            $this->resourcePolicy->maxArchiveBytes() + $this->resourcePolicy->maxArchiveEntries() * 1024);

        if ($ext === 'zip') {
            $zip = new ZipArchive();
            if ($zip->open($privateArchive) !== true) {
                throw new Exception("Failed to open archive: {$archive}");
            }

            $created = [];
            try {
                $this->ensureExtractionDirectory($fullDest, $created);
                $this->preflightZipEntries($zip, $fullDest);
                for ($i = 0; $i < $zip->numFiles; $i++) {
                    $this->operationBudget->tick();
                    $this->extractZipEntry($zip, $i, $fullDest, $created);
                }
                $zip->close();
                return true;
            } catch (\Throwable $exception) {
                $zip->close();
                $this->cleanupExtractionPaths($created);
                throw $exception;
            }
        }

        try {
            $phar = new PharData($privateArchive);
        } catch (\Throwable $exception) {
            throw new Exception("Failed to open archive: {$archive}", 0, $exception);
        }
        $created = [];
        try {
            $this->ensureExtractionDirectory($fullDest, $created);
            return $this->extractTarSafely($phar, $fullDest, $created);
        } catch (\Throwable $exception) {
            $this->cleanupExtractionPaths($created);
            throw $exception;
        }
    }

    private function extractTarSafely(PharData $phar, string $destination, array &$created): bool
    {
        $iterator = new \RecursiveIteratorIterator($phar, \RecursiveIteratorIterator::SELF_FIRST);

        $entries = [];
        $expanded = 0;
        $archivePrefix = 'phar://' . $phar->getPath() . '/';
        foreach ($iterator as $internalPath => $entry) {
            if (!$entry instanceof \PharFileInfo) {
                continue;
            }

            // Phar iterators expose a phar:// URI as their key. Use the
            // archive-relative pathname so the path policy cannot be bypassed
            // and extraction does not recreate the URI as a directory.
            $entryPath = (string)$internalPath;
            if (str_starts_with($entryPath, $archivePrefix)) {
                $entryPath = substr($entryPath, strlen($archivePrefix));
            }
            $entryPath = $this->assertSafeArchiveEntryPath($entryPath);
            $entries[] = [$entryPath, $entry];
            $entryCount = count($entries);
            $expanded += max(0, (int)$entry->getSize());
            if ($entryCount > $this->resourcePolicy->maxArchiveEntries() || $expanded > $this->resourcePolicy->maxArchiveBytes()) {
                throw new Exception('Archive exceeds the configured safety limits.');
            }
            $this->assertTargetFree($this->buildSafeExtractionPath($destination, $entryPath), $entry->isDir());

            if ($entry->isDir()) {
                continue;
            }

            // Skip links to avoid extracting pointers that can escape root on later operations.
            if ($entry->isLink()) {
                throw new Exception('Archive contains symbolic link entries.');
            }
            $this->assertEntryAllowed($entryPath);

        }

        foreach ($entries as [$entryPath, $entry]) {
            $this->operationBudget?->tick();
            $targetPath = $this->buildSafeExtractionPath($destination, $entryPath);
            if ($entry->isDir()) {
                $this->ensureExtractionDirectory($targetPath, $created);
                continue;
            }

            $this->ensureExtractionDirectory(dirname($targetPath), $created);
            if (is_link($targetPath) || (file_exists($targetPath) && is_dir($targetPath))) {
                throw new Exception("Extraction target is not a regular file: {$targetPath}");
            }

            $readStream = $entry->openFile('r');
            $this->writeEntry($targetPath, $entryPath, static fn() => $readStream->eof() ? null : $readStream->fread(8192), $created);
        }

        return true;
    }

    private function preflightZipEntries(ZipArchive $zip, string $destination): void
    {
        $expanded = 0;
        $paths = [];
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $this->operationBudget?->tick();
            $rawName = $zip->getNameIndex($i);
            if (!is_string($rawName)) {
                throw new Exception('Archive contains an invalid entry name.');
            }

            $entryPath = $this->assertSafeArchiveEntryPath($rawName);
            $isDirectory = str_ends_with(str_replace('\\', '/', $rawName), '/');
            $this->assertTargetFree($this->buildSafeExtractionPath($destination, $entryPath), $isDirectory);
            $pathKey = strtolower($entryPath);
            if (isset($paths[$pathKey]) && $paths[$pathKey] !== $isDirectory) {
                throw new Exception('Archive contains conflicting entry paths.');
            }
            $paths[$pathKey] = $isDirectory;

            if ($this->isZipEntrySymlink($zip, $i)) {
                throw new Exception('Archive contains symbolic link entries.');
            }
            if (!$isDirectory) {
                $this->assertEntryAllowed($entryPath);
            }
            $stat = $zip->statIndex($i);
            if (!is_array($stat)) {
                throw new Exception('Archive contains an invalid entry.');
            }
            $size = max(0, (int)$stat['size']);
            $compressed = max(0, (int)$stat['comp_size']);
            $expanded += $size;
            if ($i + 1 > $this->resourcePolicy->maxArchiveEntries()
                || $expanded > $this->resourcePolicy->maxArchiveBytes()
                || ($compressed > 0 && $size > $compressed * $this->resourcePolicy->maxArchiveRatio())) {
                throw new Exception('Archive exceeds the configured safety limits.');
            }
        }
    }

    private function extractZipEntry(ZipArchive $zip, int $index, string $destination, array &$created): void
    {
        $rawName = $zip->getNameIndex($index);
        if (!is_string($rawName)) {
            throw new Exception('Archive contains an invalid entry name.');
        }
        $entryPath = $this->assertSafeArchiveEntryPath($rawName);
        $targetPath = $this->buildSafeExtractionPath($destination, $entryPath);

        if (str_ends_with(str_replace('\\', '/', $rawName), '/')) {
            $this->ensureExtractionDirectory($targetPath, $created);
            return;
        }

        $this->ensureExtractionDirectory(dirname($targetPath), $created);
        if (is_link($targetPath) || (file_exists($targetPath) && is_dir($targetPath))) {
            throw new Exception("Extraction target is not a regular file: {$targetPath}");
        }

        $stream = $zip->getStream($rawName);
        if ($stream === false) {
            throw new Exception("Failed to read archive entry: {$entryPath}");
        }
        try {
            $this->writeEntry($targetPath, $entryPath, static fn() => feof($stream) ? null : fread($stream, 8192), $created);
        } finally {
            fclose($stream);
        }
    }

    /** @param callable(): (string|false|null) $read Returns null at the end of the entry */
    private function writeEntry(string $targetPath, string $entryPath, callable $read, array &$created): void
    {
        $newFile = !file_exists($targetPath);
        $mode = DirectoryAnchor::modeFor($targetPath);
        if (!$newFile && $this->setAside !== null) {
            ($this->setAside)(ltrim($this->destination . '/' . $entryPath, '/'));
            $newFile = true;
        }
        $written = DirectoryAnchor::replace($targetPath, function ($handle) use ($read, $entryPath): void {
            while (($chunk = $read()) !== null) {
                $this->operationBudget?->tick();
                if ($chunk === false) {
                    throw new Exception("Failed to read archive entry: {$entryPath}");
                }
                if ($chunk !== '' && fwrite($handle, $chunk) !== strlen($chunk)) {
                    throw new Exception("Failed to write extracted file: {$entryPath}");
                }
            }
        }, $mode);
        if (!$written) throw new Exception("Failed to write extracted file: {$entryPath}");
        if ($newFile) $created[] = $targetPath;
    }

    /** Runs for every entry before the first one is written. Existing folders are shared. */
    private function assertTargetFree(string $target, bool $isDirectory): void
    {
        if (!$this->overwrite && file_exists($target) && !($isDirectory && is_dir($target))) {
            throw TargetConflictService::exists($target);
        }
    }

    private function assertEntryAllowed(string $entryPath): void
    {
        if ($this->filePolicy !== null && !$this->filePolicy->allows(basename($entryPath))) {
            throw new Exception(lang('Files.archive_type_not_allowed'));
        }
    }

    private function isZipEntrySymlink(ZipArchive $zip, int $index): bool
    {
        $opsys = 0;
        $externalAttributes = 0;
        if (!$zip->getExternalAttributesIndex($index, $opsys, $externalAttributes)) {
            throw new Exception('Unable to inspect archive entry attributes.');
        }

        // Only Unix attributes reliably encode file type bits for symlinks.
        if ($opsys !== ZipArchive::OPSYS_UNIX || $externalAttributes === 0) {
            return false;
        }

        $mode = ($externalAttributes >> 16) & 0xF000;
        return $mode === 0xA000;
    }

    private function assertSafeArchiveEntryPath(string $entryName): string
    {
        $normalizedName = str_replace('\\', '/', trim($entryName));
        if ($normalizedName === '') {
            throw new Exception('Archive contains an empty entry path.');
        }

        if ($normalizedName[0] === '/' || preg_match('/\A[A-Za-z]:/', $normalizedName)) {
            throw new Exception('Archive contains an absolute entry path.');
        }

        try {
            $relative = PathPolicy::normalizeRelative($normalizedName);
        } catch (\RuntimeException $exception) {
            $message = str_contains(strtolower($exception->getMessage()), 'traversal')
                ? 'Archive contains path traversal entries.'
                : 'Archive contains an unsafe entry path.';
            throw new Exception($message, 0, $exception);
        }
        if ($relative === '') {
            throw new Exception('Archive contains an empty entry path.');
        }

        foreach (explode('/', $relative) as $part) {
            try {
                (new FileNamePolicy())->assertSafe($part);
            } catch (\Throwable $exception) {
                throw new Exception('Archive contains a name that is not allowed: ' . $part, 0, $exception);
            }
        }

        return $relative;
    }

    private function buildSafeExtractionPath(string $destination, string $entryName): string
    {
        $normalized = trim(str_replace('\\', '/', $entryName), '/');
        $parts = array_values(array_filter(
            explode('/', $normalized),
            static fn(string $part): bool => $part !== '' && $part !== '.'
        ));

        $candidate = rtrim($destination, DIRECTORY_SEPARATOR);
        if (!empty($parts)) {
            $candidate .= DIRECTORY_SEPARATOR . implode(DIRECTORY_SEPARATOR, $parts);
        }

        $this->assertWithinDirectory($candidate, $destination);

        return $candidate;
    }

    private function assertWithinDirectory(string $candidate, string $baseDir): void
    {
        $baseReal = realpath($baseDir);
        if ($baseReal === false || !is_dir($baseReal)) {
            throw new Exception('Invalid extraction directory.');
        }
        $base = rtrim($baseReal, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
        $check = $candidate;

        while (!file_exists($check)) {
            $parent = dirname($check);
            if ($parent === $check) {
                break;
            }
            $check = $parent;
        }

        $resolved = realpath($check);
        if ($resolved === false) {
            throw new Exception('Invalid extraction path.');
        }

        $resolved = rtrim($resolved, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
        if (!str_starts_with($resolved, $base)) {
            throw new Exception('Archive extraction path traversal blocked.');
        }

        $this->assertNoSymlinkComponents($baseReal, $candidate);
    }

    private function ensureExtractionDirectory(string $directory, array &$created): void
    {
        if (is_link($directory)) {
            throw new Exception('Pre-existing symbolic link in extraction path.');
        }
        if (file_exists($directory)) {
            if (!is_dir($directory)) {
                throw new Exception("Extraction path is not a directory: {$directory}");
            }
            $this->assertWithinDirectory($directory, $this->fs->resolvePath(''));
            return;
        }

        $parent = dirname($directory);
        if ($parent !== $directory && !file_exists($parent)) {
            $this->ensureExtractionDirectory($parent, $created);
        }
        $this->assertWithinDirectory($directory, $this->fs->resolvePath(''));
        if (!DirectoryAnchor::makeDirectory($directory)) {
            throw new Exception("Failed to create extraction directory: {$directory}");
        }
        $created[] = $directory;
    }

    private function assertNoSymlinkComponents(string $baseDir, string $candidate): void
    {
        $baseReal = realpath($baseDir);
        if ($baseReal === false || !is_dir($baseReal)) {
            throw new Exception('Invalid extraction directory.');
        }

        $baseReal = rtrim($baseReal, DIRECTORY_SEPARATOR);
        $candidate = rtrim($candidate, DIRECTORY_SEPARATOR);
        if ($candidate === $baseReal) {
            return;
        }
        if (!str_starts_with($candidate, $baseReal . DIRECTORY_SEPARATOR)) {
            throw new Exception('Archive extraction path traversal blocked.');
        }

        $relative = substr($candidate, strlen($baseReal) + 1);
        $current = $baseReal;
        foreach (explode(DIRECTORY_SEPARATOR, $relative) as $part) {
            if ($part === '') {
                continue;
            }
            $current .= DIRECTORY_SEPARATOR . $part;
            if (is_link($current)) {
                throw new Exception('Pre-existing symbolic link in extraction path.');
            }
        }
    }

    private function cleanupExtractionPaths(array $paths): void
    {
        usort($paths, static fn(string $left, string $right): int => strlen($right) <=> strlen($left));
        foreach (array_unique($paths) as $path) {
            $name = DirectoryAnchor::name($path);
            try {
                DirectoryAnchor::within(dirname($path), static fn(): bool => is_dir('./' . $name) && !is_link('./' . $name)
                    ? @rmdir('./' . $name)
                    : @unlink('./' . $name));
            } catch (\Throwable) {
                // Leave entries behind rather than follow a replaced folder.
            }
        }
    }
}
