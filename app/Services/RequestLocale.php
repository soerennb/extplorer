<?php

declare(strict_types=1);

namespace App\Services;

use CodeIgniter\HTTP\RequestInterface;

/** Picks the language for pages that are shown before anybody has signed in. */
final class RequestLocale
{
    public static function preferred(RequestInterface $request): string
    {
        $i18n = config('I18n');
        $fallback = $i18n->fallbackLocale;
        $supported = $i18n->supportedLocales();

        foreach (self::parse($request->getHeaderLine('Accept-Language')) as $candidate) {
            if (in_array($candidate, $supported, true)) {
                return $candidate;
            }

            $base = explode('-', $candidate)[0];
            if (in_array($base, $supported, true)) {
                return $base;
            }
        }

        return in_array($fallback, $supported, true) ? $fallback : 'en';
    }

    /**
     * @return list<string>
     */
    private static function parse(string $header): array
    {
        $locales = [];
        foreach (explode(',', $header) as $part) {
            $segments = array_map('trim', explode(';', $part));
            $locale = strtolower(str_replace('_', '-', $segments[0]));
            if (!preg_match('/\A[a-z]{2,3}(?:-[a-z0-9]{2,8})?\z/', $locale)) {
                continue;
            }

            $quality = 1.0;
            foreach (array_slice($segments, 1) as $segment) {
                if (str_starts_with($segment, 'q=')) {
                    $quality = max(0.0, min(1.0, (float)substr($segment, 2)));
                }
            }

            $locales[] = ['locale' => $locale, 'quality' => $quality];
        }

        usort($locales, static fn(array $a, array $b): int => $b['quality'] <=> $a['quality']);
        return array_column($locales, 'locale');
    }
}
