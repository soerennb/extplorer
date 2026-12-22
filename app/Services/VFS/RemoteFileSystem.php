<?php

namespace App\Services\VFS;

/** Storage behind a network connection, which is opened by the first operation that needs it. */
interface RemoteFileSystem extends IFileSystem, StreamWritableFileSystem
{
    /** Connect and sign in now. Does nothing when connected. */
    public function connect(): void;

    /** Protocol shown to clients: ftp, ftps or ssh2. */
    public function protocol(): string;

    /** @param \Closure(?\Throwable): void $observer Receives null after connecting, or the failure */
    public function onConnection(\Closure $observer): void;
}
