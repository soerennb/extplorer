<?php

namespace Tests\Unit;

use CodeIgniter\CLI\CLI;
use CodeIgniter\Debug\ExceptionHandler;
use CodeIgniter\Test\CIUnitTestCase;
use CodeIgniter\Test\StreamFilterTrait;
use PHPUnit\Framework\Attributes\DataProvider;

/** Error pages run when something is already broken, so they must not fail themselves. */
final class ErrorViewsTest extends CIUnitTestCase
{
    use StreamFilterTrait;

    #[DataProvider('pages')]
    public function testErrorPageShowsTheProblem(string $view, int $status, array $expected): void
    {
        $output = $this->render($view, $status) . $this->getStreamFilterBuffer();
        foreach ($expected as $text) $this->assertStringContainsString($text, $output);
    }

    public static function pages(): array
    {
        return [
            'web 400' => ['html/error_400.php', 400, ['outer problem']],
            'web 404' => ['html/error_404.php', 404, ['outer problem', 'name="viewport"', '<main', 'Page not found', 'href=']],
            'web production' => ['html/production.php', 500, ['name="viewport"', '<html lang="en">', 'Something went wrong']],
            'web exception' => ['html/error_exception.php', 500, ['outer problem', 'class="source"', 'ErrorViewsTest', 'array_map()', 'at line <b>', ' MB</td>']],
            'console 404' => ['cli/error_404.php', 404, ['ERROR: 404', 'outer problem']],
            'console exception' => ['cli/error_exception.php', 500, ['outer problem', 'Caused by:', 'inner problem', 'Backtrace:', '  1    ', 'array_map(']],
        ];
    }

    private function render(string $view, int $status): string
    {
        try {
            array_map(static fn() => throw new \RuntimeException('inner problem'), [1]);
        } catch (\RuntimeException $inner) {
            try {
                array_map(static fn() => throw new \LogicException('outer problem', 7, $inner), [1]);
            } catch (\LogicException $exception) {
                $handler = new ExceptionHandler(config('Exceptions'));
                CLI::init();
                // The exception page reports the status that the handler has already set.
                http_response_code($status);
                ob_start();
                try {
                    (new \ReflectionMethod($handler, 'render'))->invoke($handler, $exception, $status, APPPATH . 'Views/errors/' . $view);
                } finally {
                    $output = (string)ob_get_clean();
                }
                return $output;
            }
        }
        return '';
    }
}
