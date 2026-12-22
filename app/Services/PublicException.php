<?php

namespace App\Services;

use RuntimeException;

/** A failure whose message is written for the user and whose key identifies it to clients. */
final class PublicException extends RuntimeException
{
    public function __construct(string $message, public readonly string $errorKey, ?\Throwable $previous = null)
    {
        parent::__construct($message, 0, $previous);
    }
}
