<?php

/**
 * Disposable explicit-FTPS server on loopback with selectable misbehaviour.
 * Usage: php hostile-ftps-server.php <directory> <scenario>
 * Writes the control port to <directory>/port and every command to <directory>/commands.
 */

[, $directory, $scenario] = $argv;
$context = static fn(string $certificate) => stream_context_create(['ssl' => [
    'local_cert' => "$directory/$certificate.pem", 'verify_peer' => false, 'crypto_method' => STREAM_CRYPTO_METHOD_TLS_SERVER,
]]);
$control = match ($scenario) { 'untrusted' => 'untrusted', 'wrong-host' => 'other-host', default => 'server' };
$dataCertificate = $scenario === 'data-certificate' ? 'untrusted' : 'server';
$tls = static fn($socket): bool => @stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_SERVER) === true;

$listener = stream_socket_server('tcp://127.0.0.1:0', $code, $message, STREAM_SERVER_BIND | STREAM_SERVER_LISTEN, $context($control));
file_put_contents("$directory/port.tmp", substr(strrchr(stream_socket_get_name($listener, false), ':'), 1));
rename("$directory/port.tmp", "$directory/port");

$files = ['/small.txt' => 'small payload'];
$name = '';
while (true) {
    $client = @stream_socket_accept($listener, 30);
    if ($client === false) exit;
    stream_set_timeout($client, 10);
    $say = static function (string $line) use ($client): void { @fwrite($client, $line . "\r\n"); };
    $data = null;
    $transfer = static function (callable $use) use (&$data, $say, $tls): void {
        $say('150 Opening data connection');
        $peer = $data === null ? false : @stream_socket_accept($data, 5);
        if ($peer !== false && $tls($peer)) $use($peer);
        if ($peer !== false) fclose($peer);
        $data = null;
        $say('226 Done');
    };
    $say('220 Ready');
    while (($line = fgets($client)) !== false) {
        $line = rtrim($line, "\r\n");
        file_put_contents("$directory/commands", $line . "\n", FILE_APPEND);
        [$verb, $argument] = explode(' ', $line, 2) + [1 => ''];
        switch (strtoupper($verb)) {
            case 'AUTH':
                if ($scenario === 'no-tls') { $say('502 Not supported'); break; }
                $say('234 Proceed');
                if (!$tls($client)) break 2;
                break;
            case 'USER': $say('331 Password required'); break;
            case 'PASS': $say('230 Signed in'); break;
            case 'PWD': $say('257 "/"'); break;
            case 'EPSV': $say('502 Not supported'); break;
            case 'PASV':
                $data = stream_socket_server('tcp://127.0.0.1:0', $code, $message, STREAM_SERVER_BIND | STREAM_SERVER_LISTEN, $context($dataCertificate));
                $port = (int)substr(strrchr(stream_socket_get_name($data, false), ':'), 1);
                // Always advertise an address the client must not follow.
                $say(sprintf('227 Entering Passive Mode (192,0,2,1,%d,%d)', $port >> 8, $port & 255));
                break;
            case 'LIST':
                $transfer(static function ($peer) use ($scenario): void {
                    $row = "-rw-r--r-- 1 user group 13 Jan 01 12:34 small.txt\r\n";
                    for ($i = 0; $i < ($scenario === 'endless' ? 200000 : 1); $i++) if (@fwrite($peer, $row) === false) return;
                });
                break;
            case 'RETR':
                if (!isset($files[$argument]) && $scenario !== 'endless') { $say('550 Not found'); $data = null; break; }
                $transfer(static function ($peer) use ($scenario, $files, $argument): void {
                    if ($scenario !== 'endless') { fwrite($peer, $files[$argument]); return; }
                    for ($i = 0; $i < 4096; $i++) if (@fwrite($peer, str_repeat('x', 8192)) === false) return;
                });
                break;
            case 'STOR':
                $transfer(static function ($peer) use (&$files, $argument): void { $files[$argument] = (string)stream_get_contents($peer); });
                break;
            case 'SIZE': $say('502 Not supported'); break;
            case 'RNFR':
                if (!isset($files[$argument])) { $say('550 Not found'); break; }
                $name = $argument;
                $say('350 Continue');
                break;
            case 'RNTO': $files[$argument] = $files[$name]; unset($files[$name]); $say('250 Renamed'); break;
            case 'DELE': $say(isset($files[$argument]) ? '250 Deleted' : '550 Not found'); unset($files[$argument]); break;
            case 'QUIT': $say('221 Bye'); break 2;
            default: $say('200 OK');
        }
    }
    fclose($client);
}
