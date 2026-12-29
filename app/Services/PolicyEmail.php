<?php

namespace App\Services;

use CodeIgniter\Email\Email;

/** Connect to a checked SMTP address while authenticating the configured TLS peer. */
final class PolicyEmail extends Email
{
    protected function SMTPConnect(): bool
    {
        if ($this->isSMTPConnected()) return true;

        $host = trim($this->SMTPHost, '[]');
        try {
            $addresses = (new MailEndpointPolicy())->allowedAddresses($host);
        } catch (MailConfigurationException $exception) {
            $this->setErrorMessage(lang('Email.SMTPError', [$exception->reason]));
            return false;
        }
        $implicitTls = $this->SMTPPort === 465 || $this->SMTPCrypto === 'ssl';
        $context = stream_context_create(['ssl' => [
            'peer_name' => $host,
            'verify_peer' => true,
            'verify_peer_name' => true,
        ]]);
        $deadline = microtime(true) + $this->SMTPTimeout;
        foreach ($addresses as $address) {
            $remaining = $deadline - microtime(true);
            if ($remaining <= 0) break;
            $target = str_contains($address, ':') ? '[' . $address . ']' : $address;
            $transport = $implicitTls ? 'tls' : 'tcp';
            $this->SMTPConnect = @stream_socket_client(
                $transport . '://' . $target . ':' . $this->SMTPPort,
                $errno,
                $error,
                $remaining,
                STREAM_CLIENT_CONNECT,
                $context,
            );
            if ($this->isSMTPConnected()) break;
        }
        if (!$this->isSMTPConnected()) {
            $this->setErrorMessage(lang('Email.SMTPError', [$error ?? 'Connection timed out']));
            return false;
        }

        stream_set_timeout($this->SMTPConnect, $this->SMTPTimeout);
        $this->setErrorMessage($this->getSMTPData());
        if ($this->SMTPCrypto === 'tls' && !$implicitTls) {
            if (!$this->sendCommand('hello') || !$this->sendCommand('starttls')
                || stream_socket_enable_crypto($this->SMTPConnect, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) {
                fclose($this->SMTPConnect);
                $this->SMTPConnect = null;
                $this->setErrorMessage(lang('Email.SMTPError', ['TLS negotiation failed']));
                return false;
            }
        }
        return $this->sendCommand('hello');
    }
}
