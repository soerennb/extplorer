<?php

namespace App\Controllers;

use App\Services\StepUpAuthenticationService;

/** Asks for a recent re-authentication before sensitive changes. */
trait StepUpTrait
{
    /** @return true|\CodeIgniter\HTTP\ResponseInterface */
    private function requireStepUp(string $action)
    {
        if ((new StepUpAuthenticationService())->consume($this->request, $action)) return true;

        return $this->fail([
            'error' => 'Additional authentication is required.',
            'action' => $action,
        ], 428, 'step_up_required');
    }
}
