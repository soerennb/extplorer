<?php

declare(strict_types=1);

namespace App\Filters;

use CodeIgniter\Filters\InvalidChars;
use CodeIgniter\HTTP\IncomingRequest;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\Security\Exceptions\SecurityException;

/**
 * Checks form fields, cookies and text bodies, but not the bytes of uploaded files.
 * The framework filter would reject most binary files and quote their content in the log.
 */
final class InvalidCharsFilter extends InvalidChars
{
    public function before(RequestInterface $request, $arguments = null)
    {
        if (!$request instanceof IncomingRequest) return null;

        $data = ['get' => $request->getGet(), 'post' => $request->getPost(), 'cookie' => $request->getCookie()];
        if (!self::carriesFile($request)) $data['rawInput'] = $request->getRawInput();
        foreach ($data as $source => $values) {
            $this->source = $source;
            try {
                $this->checkEncoding($values);
                $this->checkControl($values);
            } catch (SecurityException) {
                throw new SecurityException('Invalid characters in ' . $source . '.', 400);
            }
        }

        return null;
    }

    private static function carriesFile(IncomingRequest $request): bool
    {
        return strtoupper($request->getMethod()) === 'PUT'
            && preg_match('#\A(?:api/upload/session/[^/]+/chunk/\d+|dav(?:/.*)?)\z#s', trim($request->getPath(), '/')) === 1;
    }
}
