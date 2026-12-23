<?php

namespace App\Commands;

use App\Models\UserModel;
use App\Services\AuthenticationService;
use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;
use Throwable;

class AdminResetTwoFactor extends BaseCommand
{
    protected $group = 'eXtplorer';
    protected $name = 'admin:reset-2fa';
    protected $description = 'Turns off two-factor sign-in for an account that lost its device and recovery codes.';
    protected $usage = 'admin:reset-2fa [username]';
    protected $arguments = ['username' => 'Account name'];

    public function run(array $params)
    {
        try {
            $username = trim((string)($params[0] ?? ''));
            $model = new UserModel();
            if ($username === '' || $model->getUser($username) === null) {
                CLI::error('Account not found: ' . $username);
                return EXIT_ERROR;
            }
            (new AuthenticationService($model))->resetTwoFactor($username);
            CLI::write("Two-factor sign-in is off for '{$username}'. All of its sessions have ended.", 'green');
            return EXIT_SUCCESS;
        } catch (Throwable $exception) {
            CLI::error($exception->getMessage());
            return EXIT_ERROR;
        }
    }
}
