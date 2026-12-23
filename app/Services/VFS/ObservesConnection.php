<?php

namespace App\Services\VFS;

/** Reports the outcome of opening a remote connection. */
trait ObservesConnection
{
    private ?\Closure $connectionObserver = null;

    public function onConnection(\Closure $observer): void
    {
        $this->connectionObserver = $observer;
    }

    /**
     * @template T
     * @param \Closure(): T $open
     * @return T
     */
    private function observed(\Closure $open): mixed
    {
        try {
            $connection = $open();
        } catch (\Throwable $error) {
            if ($this->connectionObserver !== null) ($this->connectionObserver)($error);
            throw $error;
        }
        if ($this->connectionObserver !== null) ($this->connectionObserver)(null);
        return $connection;
    }
}
