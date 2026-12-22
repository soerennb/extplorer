<?php

declare(strict_types=1);

namespace App\Services\VFS;

use App\Services\PublicException;
use RuntimeException;

/**
 * Explicit FTPS (AUTH TLS) that authenticates the connections in use.
 *
 * libcurl verifies the CA chain, the host name and an optional SPKI pin on the
 * control connection before it sends credentials, and again on every data
 * connection. Name resolution is pinned to the address the endpoint policy
 * authorized, and data connections always go to that same address.
 */
final class CurlFtpsTransport implements FtpTransport
{
    private const MAX_LISTING_BYTES = 32 * 1024 * 1024;

    // libcurl codes without a PHP constant.
    private const LOGIN_DENIED = 67;
    private const REMOTE_FILE_NOT_FOUND = 78;

    /** The server understood the request and refused it. */
    private const REFUSED = [CURLE_FTP_ACCESS_DENIED, CURLE_FTP_COULDNT_RETR_FILE, CURLE_FTP_QUOTE_ERROR, CURLE_FTP_COULDNT_STOR_FILE, self::REMOTE_FILE_NOT_FOUND];
    /** TLS was refused, or the certificate, host name or pin did not match. */
    private const UNVERIFIED = [CURLE_SSL_CONNECT_ERROR, CURLE_SSL_PEER_CERTIFICATE, CURLE_SSL_CACERT, CURLE_FTP_SSL_FAILED, CURLE_SSL_CACERT_BADFILE, CURLE_SSL_PINNEDPUBKEYNOTMATCH];

    private \CurlHandle $curl;
    /** @var array<int, mixed> */
    private array $options;
    private string $base;

    /** @param string $pin Normalized hexadecimal SHA-256 digest of the SPKI, or an empty string. */
    public function __construct(
        string $host,
        string $connectHost,
        int $port,
        string $user,
        string $pass,
        int $timeout,
        private readonly int $maxEntries,
        string $pin = '',
        string $caFile = ''
    ) {
        if (!function_exists('curl_init') || !in_array('ftps', curl_version()['protocols'] ?? [], true)) {
            throw new RuntimeException('FTPS requires the PHP cURL extension with TLS support.');
        }
        if ($caFile !== '' && (!is_file($caFile) || !is_readable($caFile))) {
            throw new RuntimeException('Configured FTPS CA file is not readable.');
        }
        $this->assertSingleLine($user);
        $this->assertSingleLine($pass);

        $isAddress = filter_var($host, FILTER_VALIDATE_IP) !== false;
        $this->base = sprintf('ftp://%s:%d/', $this->formatAddress($host), $port);
        $this->options = [
            CURLOPT_PROTOCOLS => CURLPROTO_FTP,
            // Environment proxies would bypass the authorized address.
            CURLOPT_PROXY => '',
            CURLOPT_USE_SSL => CURLUSESSL_ALL,
            CURLOPT_FTPSSLAUTH => CURLFTPAUTH_TLS,
            CURLOPT_SSLVERSION => CURL_SSLVERSION_TLSv1_2,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
            CURLOPT_USERNAME => $user,
            CURLOPT_PASSWORD => $pass,
            CURLOPT_FTP_SKIP_PASV_IP => true,
            CURLOPT_FTP_FILEMETHOD => CURLFTPMETHOD_NOCWD,
            CURLOPT_CONNECTTIMEOUT => $timeout,
            CURLOPT_FTP_RESPONSE_TIMEOUT => $timeout,
            CURLOPT_LOW_SPEED_LIMIT => 1,
            CURLOPT_LOW_SPEED_TIME => $timeout,
            CURLOPT_NOSIGNAL => true,
        ];
        if (!$isAddress) $this->options[CURLOPT_RESOLVE] = [sprintf('%s:%d:%s', $host, $port, $this->formatAddress($connectHost))];
        if ($caFile !== '') $this->options[CURLOPT_CAINFO] = $caFile;
        if ($pin !== '') $this->options[CURLOPT_PINNEDPUBLICKEY] = 'sha256//' . base64_encode((string)hex2bin($pin));

        $this->curl = $this->newHandle();
        // Connect and sign in now so that callers learn about failures immediately.
        $this->request('/', [CURLOPT_NOBODY => true]);
    }

    public function listLines(string $path): ?array
    {
        $listing = '';
        $exceeded = false;
        $entries = 0;
        $ok = $this->request(rtrim($path, '/') . '/', [
            CURLOPT_WRITEFUNCTION => function ($curl, string $data) use (&$listing, &$exceeded, &$entries): int {
                $entries += substr_count($data, "\n");
                // Allow for the "total", "." and ".." lines, which are not entries.
                if ($entries > $this->maxEntries + 3 || strlen($listing) + strlen($data) > self::MAX_LISTING_BYTES) {
                    $exceeded = true;
                    return 0;
                }
                $listing .= $data;
                return strlen($data);
            },
        ], $exceeded);
        if (!$ok) return null;
        return array_values(array_filter(preg_split('/\r?\n/', $listing) ?: [], static fn(string $line): bool => $line !== ''));
    }

    public function download(string $path, $target, int $limit): void
    {
        $received = 0;
        $exceeded = false;
        $ok = $this->request($path, [
            CURLOPT_WRITEFUNCTION => static function ($curl, string $data) use ($target, $limit, &$received, &$exceeded): int {
                $received += strlen($data);
                if ($received > $limit) {
                    $exceeded = true;
                    return 0;
                }
                return (int)fwrite($target, $data);
            },
        ], $exceeded);
        if (!$ok) throw new RuntimeException("Could not open FTP file: {$path}");
    }

    public function upload(string $path, $source): bool
    {
        rewind($source);
        $stats = fstat($source);
        if ($stats === false) return false;
        return $this->request($path, [
            CURLOPT_UPLOAD => true,
            CURLOPT_INFILE => $source,
            CURLOPT_INFILESIZE => $stats['size'],
        ]);
    }

    public function rename(string $from, string $to): bool
    {
        return $this->command('RNFR ' . $from, 'RNTO ' . $to);
    }

    public function delete(string $path): bool
    {
        return $this->command('DELE ' . $path);
    }

    public function createDirectory(string $path): bool
    {
        return $this->command('MKD ' . $path);
    }

    public function removeDirectory(string $path): bool
    {
        return $this->command('RMD ' . $path);
    }

    public function chmod(string $path, int $mode): bool
    {
        return $this->command(sprintf('SITE CHMOD %o %s', $mode, $path));
    }

    private function command(string ...$commands): bool
    {
        array_map($this->assertSingleLine(...), $commands);
        return $this->request('/', [CURLOPT_NOBODY => true, CURLOPT_QUOTE => $commands]);
    }

    /**
     * @param array<int, mixed> $options
     * @return bool false when the server refused the request; every other failure throws
     */
    private function request(string $path, array $options, bool &$exceeded = false): bool
    {
        $this->assertSingleLine($path);
        // Resetting keeps the verified connection and its login.
        curl_reset($this->curl);
        // The encoded leading slash makes the path absolute instead of relative to the login directory.
        $url = $this->base . '%2F' . str_replace('%2F', '/', rawurlencode(substr($path, 1)));
        if (!curl_setopt_array($this->curl, [CURLOPT_URL => $url, CURLOPT_RETURNTRANSFER => true] + $options + $this->options)) {
            throw new RuntimeException('Could not configure the verified FTPS connection.');
        }
        curl_exec($this->curl);
        $error = curl_errno($this->curl);
        if ($error === CURLE_OK) return true;
        if (!$exceeded && in_array($error, self::REFUSED, true)) return false;

        // The server may still owe replies, which the next request would take for its own.
        $failed = $this->curl;
        $this->curl = $this->newHandle();
        if ($exceeded) throw new RuntimeException('Remote file or directory exceeds the configured resource limit.');
        if ($error === self::LOGIN_DENIED) throw new PublicException('FTP Login failed.', 'remote_login_rejected');
        // libcurl can report a refused data connection as an unexpected reply; the verification result remains.
        if (in_array($error, self::UNVERIFIED, true) || curl_getinfo($failed, CURLINFO_SSL_VERIFYRESULT) !== 0) {
            log_message('error', 'FTPS verification failed: {message}', ['message' => curl_error($failed)]);
            throw new PublicException('FTPS certificate verification failed.', 'remote_certificate_failed');
        }
        throw new PublicException('Could not complete the FTPS request: ' . curl_strerror($error), 'remote_connect_failed');
    }

    private function newHandle(): \CurlHandle
    {
        $curl = curl_init();
        if ($curl === false) throw new RuntimeException('Could not initialize the FTPS client.');
        return $curl;
    }

    /** Line breaks would let a name inject further FTP commands. */
    private function assertSingleLine(string $value): void
    {
        if (strpbrk($value, "\r\n\0") !== false) throw new RuntimeException('Invalid characters in FTPS request.');
    }

    private function formatAddress(string $address): string
    {
        return str_contains($address, ':') && !str_starts_with($address, '[') ? '[' . $address . ']' : $address;
    }
}
