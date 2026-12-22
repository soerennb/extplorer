<?php

declare(strict_types=1);

namespace App\Services;

/** Texts of the browser bundles for pages and messages that the server writes itself. */
final class BundleTranslations
{
    /** @var array<string, string> */
    private array $texts = [];
    public readonly string $locale;

    public function __construct(?string $locale)
    {
        $config = config('I18n');
        $this->locale = in_array($locale, $config->supportedLocales(), true) ? (string)$locale : $config->fallbackLocale;
        // The requested language overrides English.
        foreach (array_unique([$config->fallbackLocale, $this->locale]) as $code) {
            $path = FCPATH . 'assets/i18n/' . $code . '.json';
            $decoded = is_file($path) ? json_decode((string)file_get_contents($path), true) : null;
            if (is_array($decoded)) $this->texts = array_merge($this->texts, $decoded);
        }
    }

    /** @return array<string, string> */
    public function all(): array
    {
        return $this->texts;
    }

    /** @param array<string, string|int> $params */
    public function get(string $key, array $params = []): string
    {
        $text = (string)($this->texts[$key] ?? $key);
        $replace = [];
        foreach ($params as $name => $value) {
            $replace['{' . $name . '}'] = (string)$value;
            // Word forms as in formatMessage() of the browser: {count|one|other} or {count|one|few|other}.
            $text = (string)preg_replace_callback('/\\{' . preg_quote($name, '/') . '((?:\\|[^{}|]*)+)\\}/',
                fn(array $match): string => $this->form(explode('|', substr($match[1], 1)), (int)$value), $text);
        }
        return strtr($text, $replace);
    }

    /** @param list<string> $forms */
    private function form(array $forms, int $number): string
    {
        if ($number === 1 || ($number === 0 && $this->locale === 'fr')) return $forms[0];
        return count($forms) > 2 && $number >= 2 && $number <= 4 ? $forms[1] : $forms[count($forms) - 1];
    }

    public function date(int $timestamp): string
    {
        $zone = new \DateTimeZone(config('App')->appTimezone);
        $format = new \IntlDateFormatter($this->locale, \IntlDateFormatter::LONG, \IntlDateFormatter::SHORT, $zone);
        return $format->format($timestamp) . ' ' . (new \DateTimeImmutable('@' . $timestamp))->setTimezone($zone)->format('T');
    }
}
