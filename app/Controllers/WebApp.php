<?php

namespace App\Controllers;

/** What browsers need to install eXtplorer as an app. Reachable without signing in. */
final class WebApp extends BaseController
{
    public function manifest()
    {
        $version = '?v=' . config('App')->version;
        $icon = static fn(string $file, int $size, string $purpose): array
            => ['src' => base_url('assets/icons/' . $file . $version), 'sizes' => $size . 'x' . $size, 'type' => 'image/png', 'purpose' => $purpose];
        // The worker adds received files to this address; see public/sw.js.
        $start = rtrim(site_url(), '/') . '/';

        return $this->response->setContentType('application/manifest+json')->setBody((string)json_encode([
            'id' => base_url(),
            'name' => 'eXtplorer',
            'short_name' => 'eXtplorer',
            'start_url' => $start,
            'scope' => base_url(),
            'display' => 'standalone',
            'background_color' => '#eef2f8',
            'theme_color' => '#0c1933',
            'icons' => [$icon('app-192.png', 192, 'any'), $icon('app-512.png', 512, 'any'), $icon('app-maskable-512.png', 512, 'maskable')],
            'share_target' => [
                'action' => $start . 'share-target',
                'method' => 'POST',
                'enctype' => 'multipart/form-data',
                'params' => ['title' => 'title', 'text' => 'text', 'url' => 'url', 'files' => [['name' => 'files', 'accept' => ['*/*']]]],
            ],
        ], JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR));
    }

    /**
     * Shared files normally stay in the browser until a folder is chosen. They only get here when the
     * worker is missing. Nothing is stored: this request has no protection against forgery.
     */
    public function shareTarget()
    {
        return redirect()->to(site_url('/?received=failed'), 303);
    }
}
