<?php

namespace App\Services;

use App\Services\VFS\FileCapabilities;
use App\Services\VFS\IFileSystem;
use App\Services\VFS\PrivateStaging;
use RuntimeException;
use ZipArchive;

/**
 * Creates download archives through the VFS, including remote adapters.
 */
final class VfsArchiveService
{
    private int $entries = 0;
    private int $bytes = 0;
    private ResourcePolicy $policy;
    private ?PrivateStaging $staging = null;

    public function __construct(?ResourcePolicy $policy = null)
    {
        $this->policy = $policy ?? new ResourcePolicy();
    }

    public function createZip(IFileSystem $fs, array $sources, string $destination): void
    {
        $this->build($destination, function (ZipArchive $zip) use ($fs, $sources): void {
            $used = [];
            foreach ($sources as $source) {
                $source = (string)$source;
                $metadata = $fs->getMetadata($source);
                if (!is_array($metadata)) {
                    throw new RuntimeException('Archive source was not found.');
                }

                $entryName = $this->safeComponent(basename(trim(str_replace('\\', '/', $source), '/')) ?: 'files');
                // Entries from different folders can share a name; the second would replace the first.
                $entryName = $this->unusedName($entryName, $used);
                $used[mb_strtolower($entryName)] = true;
                if (($metadata['type'] ?? '') === 'dir') {
                    $this->addDirectory($zip, $fs, $source, $entryName);
                } else {
                    $this->addFile($zip, $fs, $source, $entryName);
                }
            }
        });
    }

    /** @param array<string, true> $used Names in lower case */
    private function unusedName(string $name, array $used): string
    {
        $extension = pathinfo($name, PATHINFO_EXTENSION);
        $suffix = $extension !== '' && $extension !== substr($name, 1) ? '.' . $extension : '';
        $stem = $suffix === '' ? $name : substr($name, 0, -strlen($suffix));
        $candidate = $name;
        for ($number = 2; isset($used[mb_strtolower($candidate)]); $number++) $candidate = $stem . ' (' . $number . ')' . $suffix;
        return $candidate;
    }

    /** Archive what a folder lists, without hidden entries and without the folder itself. */
    public function createVisibleContentsZip(IFileSystem $fs, string $folder, string $destination, string $emptyName): void
    {
        $this->build($destination, function (ZipArchive $zip) use ($fs, $folder, $emptyName): void {
            $this->addContents($zip, $fs, $folder, '', false);
            // ZipArchive writes no file at all for an empty archive.
            if ($this->entries === 0) $zip->addEmptyDir($emptyName);
        });
    }

    /** @param callable(ZipArchive): void $fill */
    private function build(string $destination, callable $fill): void
    {
        $this->entries = 0;
        $this->bytes = 0;
        $this->staging = new PrivateStaging($this->policy);
        $zip = new ZipArchive();
        if ($zip->open($destination, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            throw new RuntimeException('Cannot create download archive.');
        }

        $open = true;
        try {
            $fill($zip);
            $open = false;
            if (!$zip->close()) {
                throw new RuntimeException('Cannot finalize download archive.');
            }
        } catch (\Throwable $exception) {
            if ($open) {
                $zip->unchangeAll();
                $zip->close();
            }
            @unlink($destination);
            throw $exception;
        } finally {
            $this->staging = null;
        }
    }

    private function addDirectory(ZipArchive $zip, IFileSystem $fs, string $path, string $entryName, bool $showHidden = true): void
    {
        $this->reserveEntry();
        if (!$zip->addEmptyDir($entryName)) {
            throw new RuntimeException('Cannot add directory to download archive.');
        }

        $this->addContents($zip, $fs, $path, $entryName . '/', $showHidden);
    }

    private function addContents(ZipArchive $zip, IFileSystem $fs, string $path, string $prefix, bool $showHidden): void
    {
        foreach ($fs->listDirectory($path, $showHidden) as $item) {
            $name = $this->safeComponent((string)($item['name'] ?? ''));
            $childPath = rtrim($path, '/') . '/' . $name;
            $childEntry = $prefix . $name;
            if (($item['type'] ?? '') === 'dir') {
                $this->addDirectory($zip, $fs, $childPath, $childEntry, $showHidden);
            } else {
                $this->addFile($zip, $fs, $childPath, $childEntry);
            }
        }
    }

    private function addFile(ZipArchive $zip, IFileSystem $fs, string $path, string $entryName): void
    {
        $metadata = $fs->getMetadata($path);
        $declaredSize = max(0, (int)($metadata['size'] ?? 0));
        $this->reserveEntry($declaredSize);

        // ZipArchive opens its sources only when it is closed, so it gets private copies.
        $remainingBytes = $this->policy->maxArchiveBytes() - $this->bytes + $declaredSize;
        $temporary = $this->staging->add($fs, $path, null, max(0, $remainingBytes));
        $copied = (int)filesize($temporary);
        // A different size means an incomplete transfer, except for local files that are still being written.
        if ($copied !== $declaredSize && $declaredSize > 0 && FileCapabilities::localPath($fs, $path) === null) {
            throw new RuntimeException('Download source changed while creating archive.');
        }
        $this->reserveBytes($copied - $declaredSize);
        if (!$zip->addFile($temporary, $entryName)) {
            throw new RuntimeException('Cannot add file to download archive.');
        }
    }

    private function reserveEntry(int $bytes = 0): void
    {
        $this->entries++;
        if ($this->entries > $this->policy->maxArchiveEntries()) {
            throw new RuntimeException('Download archive exceeds the configured safety limits.');
        }
        $this->reserveBytes($bytes);
    }

    private function reserveBytes(int $bytes): void
    {
        $this->bytes += max(0, $bytes);
        if ($this->bytes > $this->policy->maxArchiveBytes()) {
            throw new RuntimeException('Download archive exceeds the configured safety limits.');
        }
    }

    private function safeComponent(string $name): string
    {
        if ($name === '' || $name === '.' || $name === '..' || preg_match('~[\x00-\x1F\x7F\\\\/]~', $name) === 1) {
            throw new RuntimeException('Archive contains an invalid path component.');
        }
        return $name;
    }
}
