<?php

namespace App\Filters;

use CodeIgniter\Filters\DebugToolbar as BaseDebugToolbar;

/**
 * Keeps the CodeIgniter debug toolbar opt-in even in local development.
 * Production already has CI_DEBUG disabled; this prevents the toolbar from
 * leaking into deployed/preview instances that run with development config
 * unless EXTPLORER_DEBUG_TOOLBAR=1 is explicitly set.
 */
class DebugToolbar extends BaseDebugToolbar
{
    public function after(\CodeIgniter\HTTP\RequestInterface $request, \CodeIgniter\HTTP\ResponseInterface $response, $arguments = null)
    {
        if (getenv('EXTPLORER_DEBUG_TOOLBAR') !== '1') {
            return null;
        }

        return parent::after($request, $response, $arguments);
    }
}
