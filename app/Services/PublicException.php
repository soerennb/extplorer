<?php

namespace App\Services;

use RuntimeException;

/** A failure whose message is written for the user and whose key identifies it to clients. The code is an HTTP status, or 0. */
final class PublicException extends RuntimeException
{
    public function __construct(string $message, public readonly string $errorKey, ?\Throwable $previous = null, int $status = 0)
    {
        parent::__construct($message, $status, $previous);
    }
}
