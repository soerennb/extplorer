const FileUploadClient = {
    chunkSize: 1024 * 1024,
    async upload(file, { path, relativePath = '', conflict = 'keep_both', signal, onProgress = () => {} }) {
        if (file.size <= this.chunkSize) {
            const form = new FormData();
            form.append('file', file);
            form.append('path', path);
            form.append('relativePath', relativePath);
            form.append('conflict', conflict);
            return Api.upload('api/upload', form, { signal, onProgress });
        }
        const totalChunks = Math.ceil(file.size / this.chunkSize);
        let id;
        try {
            const session = await Api.post('upload/session', {
                filename: file.name, path, relativePath, conflict, totalSize: file.size,
                chunkSize: this.chunkSize, totalChunks
            }, { signal });
            id = session.id;
            if (!id) throw new Error(Api.genericServerError());
            const endpoint = 'upload/session/' + encodeURIComponent(id);
            for (let index = 0; index < totalChunks; index++) {
                await Api.put(endpoint + '/chunk/' + index,
                    file.slice(index * this.chunkSize, (index + 1) * this.chunkSize),
                    { contentType: 'application/octet-stream', signal });
                onProgress((index + 1) / totalChunks);
            }
            const result = await Api.post(endpoint + '/complete', {}, { signal });
            id = null;
            return result;
        } finally {
            // A canceled request must still release its server-side chunks and reservation.
            if (id) await Api.delete('upload/session/' + encodeURIComponent(id)).catch(() => {});
        }
    }
};

/** Files and folders that were dropped from the computer. */
const DroppedFiles = {
    /**
     * Browsers empty the drop data as soon as the handler waits for anything, so every entry is taken first.
     * @returns {Promise<{files: {file: File, relativePath: string}[], emptyFolders: string[], unreadable: string[]}>}
     */
    collect(dataTransfer) {
        const entries = [...dataTransfer.items]
            .filter((item) => item.kind === 'file')
            .map((item) => item.webkitGetAsEntry?.() || item.getAsFile())
            .filter(Boolean);
        return this.read(entries);
    },
    async read(entries) {
        const result = { files: [], emptyFolders: [], unreadable: [] };
        const visit = async (entry, folder) => {
            const path = folder + entry.name;
            try {
                if (entry.isDirectory) {
                    const children = await this.children(entry.createReader());
                    if (!children.length) result.emptyFolders.push(path);
                    for (const child of children) await visit(child, path + '/');
                } else {
                    const file = entry.isFile ? await new Promise((resolve, reject) => entry.file(resolve, reject)) : entry;
                    result.files.push({ file, relativePath: folder ? path : '' });
                }
            } catch (error) { result.unreadable.push(path); }
        };
        for (const entry of entries) await visit(entry, '');
        return result;
    },
    /** A reader returns large folders in parts. */
    async children(reader) {
        const entries = [];
        while (true) {
            const part = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
            if (!part.length) return entries;
            entries.push(...part);
        }
    }
};
