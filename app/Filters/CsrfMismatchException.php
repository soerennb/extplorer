<?php

declare(strict_types=1);

namespace App\Filters;

use CodeIgniter\Security\Exceptions\SecurityException;

/** An outdated or missing CSRF token, which clients can tell apart from a missing permission. */
final class CsrfMismatchException extends SecurityException
{
}
