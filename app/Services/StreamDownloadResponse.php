<?php

namespace App\Services;

use CodeIgniter\HTTP\DownloadResponse;

/** Sends a file that is already open, so its name is not resolved a second time. */
final class StreamDownloadResponse extends DownloadResponse
{
    /** @param resource $stream Regular file, readable and seekable */
    public function __construct(string $filename, private $stream)
    {
        parent::__construct($filename, false);
    }

    public function getContentLength(): int
    {
        return (int)(fstat($this->stream)['size'] ?? 0);
    }

    public function sendBody()
    {
        rewind($this->stream);
        while (!feof($this->stream) && ($data = fread($this->stream, 1_048_576)) !== false) echo $data;
        return $this;
    }
}
