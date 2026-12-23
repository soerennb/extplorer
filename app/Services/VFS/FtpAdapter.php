<?php

namespace App\Services\VFS;

use App\Services\AccountFilePolicy;
use App\Services\FileNamePolicy;
use App\Services\PublicException;
use App\Services\RemoteEndpointPolicy;
use App\Services\RemoteSecurityPolicy;
use App\Services\ResourcePolicy;
use Exception;

class FtpAdapter implements RemoteFileSystem
{
    use ObservesConnection;

    private ?FtpTransport $transport = null;
    private string $root;

    public function __construct(
        private readonly string $host,
        private readonly string $user,
        private readonly string $pass,
        private readonly int $port = 21,
        string $root = '/',
        private readonly bool $secure = false,
        private readonly string $tlsSpkiPin = ''
    )
    {
        $this->root = RemotePathPolicy::normalizeRoot($root);
    }

    public function connect(): void
    {
        $this->transport();
    }

    private function transport(): FtpTransport
    {
        return $this->transport ??= $this->observed(function (): FtpTransport {
            $endpoint = (new RemoteEndpointPolicy())->authorize($this->protocol(), $this->host, $this->port);
            $policy = new ResourcePolicy();
            return $this->secure
                ? new CurlFtpsTransport($endpoint['host'], $endpoint['connect_host'], $this->port, $this->user, $this->pass, $policy->remoteTimeoutSeconds(),
                    $policy->maxDirectoryEntries(), (new RemoteSecurityPolicy())->requireTlsSpkiPin($this->tlsSpkiPin),
                    trim((string)(getenv('EXTPLORER_FTPS_CA_FILE') ?: '')))
                : new NativeFtpTransport($endpoint['connect_host'], $this->port, $this->user, $this->pass, $policy->remoteTimeoutSeconds());
        });
    }

    private function resolvePath(string $path): string
    {
        return $this->remotePath($path);
    }

    public function protocol(): string
    {
        return $this->secure ? 'ftps' : 'ftp';
    }

    private function remotePath(string $path): string
    {
        $relative = RemotePathPolicy::normalizeRelative($path);
        return $this->root . ($this->root === '/' ? '' : '/') . $relative;
    }

    public function listDirectory(string $path, bool $showHidden = true): array
    {
        $budget = (new ResourcePolicy())->startOperation();
        $fullPath = $this->resolvePath($path);
        $raw = $this->transport()->listLines($fullPath);
        if ($raw === null) return [];
        (new ResourcePolicy())->assertDirectoryEntries(count($raw));

        $results = [];
        foreach ($raw as $line) {
            $budget->tick();
            $data = $this->parseRawList($line);
            if (!$data || $data['name'] === '.' || $data['name'] === '..') continue;
            if (!$showHidden && str_starts_with($data['name'], '.')) continue;
            
            $itemRelPath = ($path === '' || $path === '/' ? '' : trim($path, '/') . '/') . $data['name'];
            
            $results[] = [
                'name' => $data['name'],
                'path' => $itemRelPath,
                'type' => $data['type'],
                'size' => $data['size'],
                'mtime' => $data['mtime'],
                'perms' => $data['perms'],
                'owner' => $data['owner'],
                'group' => $data['group'],
                'extension' => $data['type'] === 'dir' ? null : pathinfo($data['name'], PATHINFO_EXTENSION),
                'mime' => $data['type'] === 'dir' ? 'directory' : 'application/octet-stream' // FTP doesn't easily give mime
            ];
        }
        return $results;
    }

    /** Null for links, special files and lines that are not entries, such as the "total" line. */
    private function parseRawList(string $line): ?array
    {
        // drwxr-xr-x    2 www-data www-data     4096 Jan 01 12:34 Documents
        if (preg_match('/^([d-][rwxsStT-]{9})[+.@]?\s+\d+\s+(\S+)\s+(\S+)\s+(\d+)\s+(\w+\s+\d+\s+[\d:]+)\s+(.*)$/', $line, $matches)) {
            return [
                'perms' => $matches[1],
                'owner' => $matches[2],
                'group' => $matches[3],
                'size' => (int)$matches[4],
                'mtime' => strtotime($matches[5]),
                'name' => $matches[6],
                'type' => $matches[1][0] === 'd' ? 'dir' : 'file'
            ];
        }
        // 01-31-26  12:34PM       <DIR>          Documents
        if (preg_match('/^(\d{2})-(\d{2})-(\d{2}|\d{4})\s+(\d{2}:\d{2}(?:[AP]M)?)\s+(<DIR>|\d+)\s+(.*)$/', $line, $matches)) {
            $year = strlen($matches[3]) === 2 ? '20' . $matches[3] : $matches[3];
            return [
                'perms' => '',
                'owner' => 'unknown',
                'group' => 'unknown',
                'size' => (int)$matches[5],
                'mtime' => strtotime("{$year}-{$matches[1]}-{$matches[2]} {$matches[4]}"),
                'name' => $matches[6],
                'type' => $matches[5] === '<DIR>' ? 'dir' : 'file'
            ];
        }
        return null;
    }

    public function readFile(string $path): string
    {
        $policy = new ResourcePolicy();
        $stream = $this->download($path, $policy->maxContentBytes());
        try { return $policy->readStream($stream); }
        finally { fclose($stream); }
    }

    public function openReadStream(string $path)
    {
        return $this->download($path, (new ResourcePolicy())->maxDownloadBytes());
    }

    private function download(string $path, int $limit)
    {
        $temp = tmpfile();
        if ($temp === false) throw new Exception('Unable to allocate FTP download stream.');
        try {
            $this->transport()->download($this->resolvePath($path), $temp, $limit);
            rewind($temp);
            return $temp;
        } catch (\Throwable $error) {
            fclose($temp);
            throw $error;
        }
    }

    public function writeFile(string $path, string $content): bool
    {
        $source = fopen('php://temp', 'w+b');
        if ($source === false) throw new Exception('Unable to allocate content stream.');
        try {
            if (fwrite($source, $content) !== strlen($content)) throw new Exception('Unable to buffer content.');
            rewind($source);
            return $this->writeStream($path, $source);
        } finally { fclose($source); }
    }

    public function writeStream(string $path, $source): bool
    {
        $this->assertWritableTarget($path);
        $relative = RemotePathPolicy::normalizeRelative($path);
        $directory = dirname($relative);
        $temporary = ($directory === '.' ? '' : $directory . '/') . '.extplorer-write-' . bin2hex(random_bytes(16));
        $buffer = tmpfile();
        if ($buffer === false) throw new Exception('Unable to stage remote write.');
        $activated = false;
        try {
            (new ResourcePolicy())->copyStream($source, $buffer);
            if (!$this->transport()->upload($this->remotePath($temporary), $buffer)) throw new Exception('Unable to write remote staging file.');
            if (!$this->transport()->rename($this->remotePath($temporary), $this->remotePath($relative))) throw new Exception('Remote server could not activate the staged file.');
            return $activated = true;
        } finally {
            fclose($buffer);
            if (!$activated) {
                try { $this->transport()->delete($this->remotePath($temporary)); } catch (\Throwable) {}
            }
        }
    }

    public function delete(string $path): bool
    {
        return $this->deleteTree($path, (new ResourcePolicy())->startOperation());
    }

    private function deleteTree(string $path, \App\Services\OperationBudget $budget): bool
    {
        $budget->tick();
        $metadata = $this->getMetadata($path);
        if ($metadata === null) return false;
        if ($metadata['type'] !== 'dir') return $this->transport()->delete($this->remotePath($path));
        foreach ($this->listDirectory($path) as $item) {
            if (!$this->deleteTree($item['path'], $budget)) return false;
        }
        return $this->transport()->removeDirectory($this->remotePath($path));
    }

    public function createDirectory(string $path): bool
    {
        $this->assertWritableTarget($path);
        return $this->transport()->createDirectory($this->resolvePath($path));
    }

    public function rename(string $from, string $to): bool
    {
        $this->assertWritableTarget($to);
        return $this->transport()->rename($this->remotePath($from), $this->remotePath($to));
    }

    public function move(string $from, string $to): bool
    {
        return $this->rename($from, $to);
    }

    public function copy(string $from, string $to): bool
    {
        $this->assertWritableTarget($to);
        $this->assertValidCopyTarget($from, $to);
        return $this->copyTree($from, $to, (new ResourcePolicy())->startOperation());
    }

    private function copyTree(string $from, string $to, \App\Services\OperationBudget $budget): bool
    {
        $budget->tick();
        $meta = $this->getMetadata($from);
        if ($meta === null) throw new Exception("Source not found: $from");
        if ($meta['type'] !== 'dir') {
            $stream = $this->openReadStream($from);
            try { return $this->writeStream($to, $stream); }
            finally { fclose($stream); }
        }
        if (!$this->createDirectory($to)) {
            $existing = $this->getMetadata($to);
            if ($existing === null || $existing['type'] !== 'dir') {
                throw new Exception("Could not create destination directory: $to");
            }
        }
        foreach ($this->listDirectory($from) as $item) {
            if (!$this->copyTree($item['path'], $this->joinRelativePath($to, $item['name']), $budget)) return false;
        }
        return true;
    }

    private function assertValidCopyTarget(string $from, string $to): void
    {
        $source = $this->normalizeRelativePath($from);
        $target = $this->normalizeRelativePath($to);

        if ($source === $target) {
            throw new Exception('Cannot copy a directory onto itself.');
        }

        if ($source !== '' && str_starts_with($target, $source . '/')) {
            throw new Exception('Cannot copy a directory into one of its descendants.');
        }
    }

    private function joinRelativePath(string $base, string $name): string
    {
        $base = trim($base, '/');
        return $base === '' ? $name : $base . '/' . $name;
    }

    private function normalizeRelativePath(string $path): string
    {
        return RemotePathPolicy::normalizeRelative($path);
    }

    private function assertWritableTarget(string $path): void
    {
        $normalized = trim(str_replace('\\', '/', $path), '/');
        if ($normalized === '') {
            throw new Exception('A target filename is required.');
        }
        (new FileNamePolicy())->assertSafePath($normalized);
    }

    public function getMetadata(string $path): ?array
    {
        // Very inefficient on FTP but needed for interface
        $dir = dirname($path);
        $name = basename($path);
        $items = $this->listDirectory($dir === '.' ? '' : $dir);
        foreach ($items as $item) {
            if ($item['name'] === $name) return $item;
        }
        return null;
    }

    public function chmod(string $path, int $mode, bool $recursive = false): bool
    {
        if ($recursive) throw new PublicException("Recursive chmod not supported on FTP", 'unsupported_operation');
        return $this->transport()->chmod($this->remotePath($path), $mode);
    }

    public function chown(string $path, $user, $group, bool $recursive = false): bool
    {
        // Most FTP servers don't support chown via standard commands.
        throw new PublicException("FTP chown not supported", 'unsupported_operation');
    }

    public function archive(array $sources, string $destination): bool { throw new PublicException("Archive not supported on FTP", 'unsupported_operation'); }
    public function extract(string $archive, string $destination, ?AccountFilePolicy $policy = null, bool $overwrite = true, ?\Closure $setAside = null): bool { throw new PublicException("Extract not supported on FTP", 'unsupported_operation'); }
    public function search(string $query, string $path = ''): array { throw new PublicException("Search not supported on FTP", 'unsupported_operation'); }
    public function getDirectorySize(string $path): int { return 0; }
}
