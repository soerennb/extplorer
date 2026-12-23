<?php

namespace App\Controllers;

use App\Services\ApiErrorCatalog;
use App\Services\ApiErrorResponder;
use App\Services\PublicException;
use App\Services\StorageFullDetector;
use CodeIgniter\API\ResponseTrait;

/**
 * Keeps every JSON controller on the same safe error contract.
 */
trait ApiResponseTrait
{
    use ResponseTrait { fail as protected responseTraitFail; }

    protected function failWith(\Throwable $exception, int $status = 400)
    {
        if (!$exception instanceof PublicException && StorageFullDetector::caused($exception)) {
            log_message('critical', 'Storage is full: {message}', ['message' => $exception->getMessage()]);
            return $this->fail(StorageFullDetector::MESSAGE, 507, StorageFullDetector::CODE);
        }
        if (!$exception instanceof PublicException) return $this->fail($exception->getMessage(), $status);
        $message = $exception->details === [] ? $exception->getMessage() : ['message' => $exception->getMessage(), 'details' => $exception->details];
        return $this->fail($message, $exception->getCode() ?: $status, $exception->errorKey);
    }

    protected function fail($messages, int $status = 400, ?string $code = null, string $customMessage = '')
    {
        $requestId = ApiErrorResponder::requestId();
        $errorCode = ApiErrorResponder::code($status, $code);
        $rawMessage = is_array($messages)
            ? (string)($messages['error'] ?? $messages['message'] ?? reset($messages) ?: '')
            : (string)$messages;
        $logMessage = trim((string)preg_replace('/[\x00-\x1F\x7F]+/', ' ', $rawMessage));

        log_message('error', sprintf(
            'API failure request_id=%s status=%d code=%s message=%s',
            $requestId,
            $status,
            $errorCode,
            $logMessage
        ));

        $publicMessages = [
            'error' => ApiErrorResponder::message($messages, $status, $code),
        ];

        // Preserve intentionally structured, non-exception details for clients
        // that need them (for example, protected-role usage information).
        if (is_array($messages)) {
            if (isset($messages['status']) && is_string($messages['status'])) {
                $publicMessages['status'] = mb_substr($messages['status'], 0, 64);
            }
            if (isset($messages['message']) && is_string($messages['message'])) {
                $publicMessages['message'] = ApiErrorResponder::message($messages['message'], 400);
            }
            if (isset($messages['details']) && is_array($messages['details'])) {
                $publicMessages['details'] = $messages['details'];
            }
        }

        $payload = [
            'status' => $status,
            'error' => $errorCode,
            'messages' => $publicMessages,
            'request_id' => $requestId,
        ];
        $translation = ApiErrorCatalog::identify($rawMessage, $code)
            ?? ($status >= 500 ? ['key' => 'unexpected_error_generic', 'params' => []] : null);
        if ($translation !== null) {
            $payload['message_key'] = $translation['key'];
            if ($translation['params'] !== []) $payload['message_params'] = $translation['params'];
        }
        if (is_array($messages) && isset($messages['action']) && is_string($messages['action'])) {
            $payload['action'] = $messages['action'];
            if (isset($messages['two_factor'])) $payload['two_factor'] = (bool)$messages['two_factor'];
        }

        return $this->respond($payload, $status, $customMessage)->setHeader('X-Request-ID', $requestId);
    }
}
