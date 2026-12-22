<?php

namespace App\Controllers;

use App\Services\PublicException;
use App\Services\TargetConflictService;
use App\Services\VFS\IFileSystem;
use App\Services\VFS\VfsFactory;

abstract class ApiBaseController extends BaseController
{
    use ApiResponseTrait;
    use JsonInputTrait;

    protected IFileSystem $fs;

    public function __construct()
    {
        $connection = session('connection') ?? ['mode' => 'local'];
        $this->fs = VfsFactory::createFileSystem(session('username'), $connection);
    }

    /** What the client wants to happen to an existing target. Without a choice it stays untouched. */
    protected function conflictMode(?object $json): string
    {
        $mode = TargetConflictService::mode($json->conflict ?? null);
        if ($mode === TargetConflictService::REPLACE && !can('delete')) {
            throw new PublicException(lang('Files.replace_not_allowed'), 'replace_not_allowed', null, 403);
        }
        return $mode;
    }

    protected function targetConflicts(): TargetConflictService
    {
        return new TargetConflictService($this->fs, (string)session('username'));
    }
}
