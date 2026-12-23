<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index(): string
    {
        $settingsService = new \App\Services\SettingsService();
        $data = [
            'webdavEnabled' => $settingsService->get('webdav_enabled', true)
                && \App\Services\ExternalAuth\ExternalWebDavPolicy::forUser((new \App\Models\UserModel())->getUser((string)session('username')) ?? [])['enabled'],
        ];
        return view('app', $data);
    }

    public function admin()
    {
        if (!can('admin_users') && !can('admin_settings')) {
            return redirect()->to(site_url('/?notice=admin-denied'));
        }

        return view('admin');
    }
}
