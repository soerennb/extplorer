<?php

namespace Tests\Unit;

use CodeIgniter\Test\CIUnitTestCase;

final class AssetVersioningTest extends CIUnitTestCase
{
    public function testI18nScriptUsesApplicationVersionInAllApplicationViews(): void
    {
        $appView = (string) file_get_contents(ROOTPATH . 'app/Views/app.php');
        $adminView = (string) file_get_contents(ROOTPATH . 'app/Views/admin.php');
        $expected = "assets/js/i18n.js?v=' . config('App')->version";

        $this->assertStringContainsString($expected, $appView);
        $this->assertStringContainsString($expected, $adminView);
    }

    public function testApplicationRuntimeDoesNotUsePerRequestTimestampForOwnAssets(): void
    {
        $appView = (string) file_get_contents(ROOTPATH . 'app/Views/app.php');

        $this->assertStringContainsString(
            "assets/js/app.js?v=' . config('App')->version",
            $appView
        );
        $this->assertStringNotContainsString("assets/js/app.js?v=' . time()", $appView);
    }

    public function testEveryScriptAndStylesheetIsVersioned(): void
    {
        // Web servers cache versioned assets for a year and revalidate the rest.
        $views = array_merge(glob(ROOTPATH . 'app/Views/*.php') ?: [], glob(ROOTPATH . 'app/Views/install/*.php') ?: []);
        $this->assertNotEmpty($views);
        foreach ($views as $view) {
            preg_match_all("~base_url\\('assets/(?:css|js)/[^']*'~", (string) file_get_contents($view), $matches);
            foreach ($matches[0] as $asset) {
                $this->assertStringEndsWith("?v='", $asset, basename($view));
            }
        }
    }

    public function testMainViewLoadsExistingStylesheetsInsteadOfInlineRules(): void
    {
        $view = (string) file_get_contents(ROOTPATH . 'app/Views/app.php');
        preg_match_all("~base_url\\('(assets/[^?']+)~", $view, $assets);
        $this->assertContains('assets/css/app.css', $assets[1]);
        foreach ($assets[1] as $asset) $this->assertFileExists(FCPATH . $asset);

        // Only the empty element that positions the context menu stays inline.
        preg_match_all('~<style .*?</style>~s', $view, $styles);
        $this->assertSame(['<style <?= csp_style_nonce() ?> id="context-menu-style"></style>'], $styles[0]);
    }
}
