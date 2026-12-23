<?php

declare(strict_types=1);

namespace App\Services\Dav;

use App\Services\BookmarkService;
use App\Services\FolderLabelService;
use App\Services\MoveFollower;
use App\Services\VFS\VfsFactory;
use Sabre\DAV\Server;
use Sabre\DAV\ServerPlugin;

/** Shared links, versions, bookmarks and folder colours follow a rename or move that a WebDAV client makes. */
final class MovePlugin extends ServerPlugin
{
    private ?MoveFollower $follower = null;

    public function __construct(private readonly string $username) {}

    public function initialize(Server $server): void
    {
        $server->on('beforeMove', $this->beforeMove(...));
        $server->on('afterMove', $this->afterMove(...));
    }

    /** WebDAV shows only the home folder of the account. */
    private function virtualPath(string $path): string
    {
        return 'Home/' . trim($path, '/');
    }

    private function beforeMove(string $from): void
    {
        $this->follower = null;
        $this->quietly(function () use ($from): void {
            $this->follower = new MoveFollower($this->username, VfsFactory::createFileSystem($this->username), $this->virtualPath($from));
        });
    }

    private function afterMove(string $from, string $to): void
    {
        $this->quietly(fn() => (new FolderLabelService())->move($this->username, $this->virtualPath($from), $this->virtualPath($to)));
        $this->quietly(fn() => (new BookmarkService())->move($this->username, $this->virtualPath($from), $this->virtualPath($to)));
        $this->quietly(fn() => $this->follower?->follow($this->virtualPath($to)));
    }

    /** The move itself must not fail because something cannot follow it. */
    private function quietly(callable $step): void
    {
        try {
            $step();
        } catch (\Throwable $exception) {
            log_message('error', 'Links, versions or labels could not follow a WebDAV move: {message}', ['message' => $exception->getMessage()]);
        }
    }
}
