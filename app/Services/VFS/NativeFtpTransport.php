<?php

declare(strict_types=1);

namespace App\Services\VFS;

use App\Services\PublicException;
use Exception;

/** Plain FTP through PHP's ftp extension. It cannot verify a TLS peer, so FTPS never uses it. */
final class NativeFtpTransport implements FtpTransport
{
    private \FTP\Connection $conn;

    public function __construct(string $connectHost, int $port, string $user, string $pass, int $timeout)
    {
        if (!function_exists('ftp_connect')) {
            throw new Exception("FTP extension not installed");
        }
        $conn = @ftp_connect($connectHost, $port, $timeout);
        if (!$conn) throw new PublicException('Could not connect to the FTP server.', 'remote_connect_failed');
        $this->conn = $conn;

        ftp_set_option($this->conn, FTP_TIMEOUT_SEC, $timeout);
        // An allowlisted FTP server must not redirect the data connection to
        // loopback, metadata services or another unapproved PASV address.
        if (!ftp_set_option($this->conn, FTP_USEPASVADDRESS, false)) {
            throw new Exception(lang('Remote.passive_address_denied'));
        }

        if (!@ftp_login($this->conn, $user, $pass)) {
            throw new PublicException('FTP Login failed.', 'remote_login_rejected');
        }

        if (!ftp_pasv($this->conn, true)) {
            throw new PublicException('Could not enable passive FTP mode.', 'remote_connect_failed');
        }
    }

    public function __destruct()
    {
        try { @ftp_close($this->conn); } catch (\Throwable) {}
    }

    public function listLines(string $path): ?array
    {
        $lines = ftp_rawlist($this->conn, $path);
        return $lines === false ? null : array_values($lines);
    }

    public function download(string $path, $target, int $limit): void
    {
        if (@ftp_size($this->conn, $path) > $limit) {
            throw new Exception('Remote file exceeds the configured resource limit.');
        }
        if (!ftp_fget($this->conn, $target, $path, FTP_BINARY)) {
            throw new Exception("Could not open FTP file: {$path}");
        }
        $stats = fstat($target);
        if ($stats === false || $stats['size'] > $limit) {
            throw new Exception('Remote file exceeds the configured resource limit.');
        }
    }

    public function upload(string $path, $source): bool
    {
        rewind($source);
        return ftp_fput($this->conn, $path, $source, FTP_BINARY);
    }

    public function rename(string $from, string $to): bool
    {
        return ftp_rename($this->conn, $from, $to);
    }

    public function delete(string $path): bool
    {
        return @ftp_delete($this->conn, $path);
    }

    public function createDirectory(string $path): bool
    {
        return (bool)@ftp_mkdir($this->conn, $path);
    }

    public function removeDirectory(string $path): bool
    {
        return ftp_rmdir($this->conn, $path);
    }

    public function chmod(string $path, int $mode): bool
    {
        return (bool)ftp_chmod($this->conn, $mode, $path);
    }
}
