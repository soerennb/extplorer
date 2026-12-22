/** Changes to files and folders. Operations work on the current selection. */
function useFileOperations(reload) {
    const { onMounted, nextTick, reactive } = Vue;
    const { i18nText, confirmDialog, confirmRecursiveChange, promptName, showToast, showUndoToast, showError, forEachEntry, conflictHandler } = AppDialogs;
    let diffModal = null;
    onMounted(() => { diffModal = new bootstrap.Modal(document.getElementById('diffModal')); });

    const selectedTargetSummary = () => {
        if (store.selectedItems.length === 1) {
            const [item] = store.selectedItems;
            return '/' + (item.path || item.originalPath || item.name);
        }
        return i18n.t('target_selected_items', { count: store.selectedItems.length });
    };

    const keepsReplaced = (capabilities) => capabilities?.trash !== false;
    /** Undo helper: bring back entries that an operation replaced. */
    const restoreReplaced = async (ids) => {
        for (const id of ids) if (id) await Api.post('trash/restore', { id });
    };

    /** Copy or move items into a folder. Returns the items that were not handled because of an error or cancellation. */
    const transferItems = async (items, target, mode, capabilities) => {
        const resolve = conflictHandler({ single: items.length === 1 });
        const done = [];
        const pending = [...items];
        let failure = null;
        while (pending.length) {
            const item = pending[0];
            const to = (target ? target + '/' : '') + item.name;
            if (mode === 'copy' || to !== item.path) {
                const send = (conflict) => Api.post(mode === 'copy' ? 'cp' : 'mv', { from: item.path, to, conflict });
                try {
                    const result = to === item.path
                        ? await send('keep_both')
                        : await resolve({ name: item.name, path: target, permanent: !keepsReplaced(capabilities) }, send);
                    if (result.status === 'canceled') break;
                    if (result.status !== 'skipped') {
                        const path = result.path || to;
                        if (mode !== 'copy') store.moveFolderColors(item.path, path);
                        done.push({ from: item.path, path, replaced: result.replaced_trash_id });
                    }
                } catch (error) { failure = error; break; }
            }
            pending.shift();
        }
        await reload();
        store.refreshTree();
        if (failure) showError(failure);
        else if (done.length && mode === 'copy') showToast(i18n.t('copied'));
        else if (done.length) {
            showUndoToast(i18n.t('moved'), async () => {
                for (const entry of [...done].reverse()) {
                    await Api.post('mv', { from: entry.path, to: entry.from });
                    store.moveFolderColors(entry.path, entry.from);
                    await restoreReplaced([entry.replaced]);
                }
                await reload();
                store.refreshTree();
            });
        }
        return pending;
    };

    /** Select an entry after a change and bring it into view. False when it is not on this page. */
    const reveal = async (path) => {
        const file = store.files.find((item) => item.path === path);
        if (!file) return false;
        store.selectedItems = [file];
        await nextTick();
        [...document.querySelectorAll('[data-file-path]')].find((element) => element.dataset.filePath === path)?.scrollIntoView({ block: 'nearest' });
        return true;
    };

    const createFolder = async () => {
        if (store.isLoading) return;
        const target = store.cwd;
        const name = await promptName({
            title: i18n.t('new_folder'),
            label: i18n.t('input_folder_name'),
            context: i18n.t('destination_folder', { path: '/' + (target || '') })
        });
        if (name) {
            const path = target ? target + '/' + name : name;
            try {
                await Api.post('mkdir', { path });
                await reload();
                store.refreshTree();
                await reveal(path);
                showToast(i18n.t('folder_created', { name }));
            } catch (e) { showError(e); }
        }
    };

    const deleteSelected = async () => {
        if (!store.selectedItems.length || !store.selectedItems.every(f => FileTypes.supports(f, 'trash'))) return;
        const target = selectedTargetSummary();
        const confirmed = await confirmDialog(
            i18n.t('confirm_move_trash_title'),
            i18n.t('confirm_move_trash_text', { target }),
            i18n.t('confirm_move_trash_button')
        );
        if (!confirmed) return;
        const { done, failed, report } = await forEachEntry([...store.selectedItems], (item) => Api.post('rm', { path: item.path }));
        await reload();
        store.refreshTree();
        store.selectedItems = [];
        store.selectionMode = false;
        const undo = async () => {
            const { failed: undoFailed, report: reportUndo } = await forEachEntry(
                done.filter(({ result }) => result?.trash_id).map(({ item, result }) => ({ name: item.name, id: result.trash_id })),
                ({ id }) => Api.post('trash/restore', { id })
            );
            await reload();
            store.refreshTree();
            if (undoFailed) reportUndo();
        };
        if (failed) await report();
        if (done.some(({ result }) => result?.trash_id)) showUndoToast(i18nText('moved_to_trash', 'Moved to Recycle Bin.'), undo);
    };

    const renameSelected = async () => {
        if (store.selectedItems.length !== 1) return;
        const file = store.selectedItems[0];
        const newName = await promptName({
            title: i18n.t('rename'),
            label: i18n.t('input_rename'),
            inputValue: file.name,
            confirmText: i18n.t('rename'),
            context: i18n.t('destination_folder', { path: '/' + (store.cwd || '') })
        });
        if (newName && newName !== file.name) {
            const targetPath = (store.cwd ? store.cwd + '/' : '') + newName;
            try {
                const result = await conflictHandler({ single: true })(
                    { name: newName, path: store.cwd, permanent: !keepsReplaced(store.capabilities) },
                    (conflict) => Api.post('mv', { from: file.path, to: targetPath, conflict })
                );
                if (result.status === 'canceled') return;
                const renamedPath = result.path || targetPath;
                store.moveFolderColors(file.path, renamedPath);
                await reload();
                store.refreshTree();
                if (!await reveal(renamedPath)) store.selectedItems = [];
                showUndoToast(i18n.t('renamed'), async () => {
                    await Api.post('mv', { from: renamedPath, to: file.path });
                    store.moveFolderColors(renamedPath, file.path);
                    await restoreReplaced([result.replaced_trash_id]);
                    reload();
                    store.refreshTree();
                });
            } catch (e) { showError(e); }
        }
    };

    const performUpload = async (files, targetPath = null, silent = false) => {
        const path = targetPath !== null ? targetPath : store.cwd;
        try {
            if (!silent) {
                store.isLoading = true;
                store.uploadTotal = files.length;
                store.uploadCurrent = 0;
            }
            for (let file of files) {
                store.uploadFileName = file.name;
                store.uploadProgress = 0;
                await FileUploadClient.upload(file, {
                    path, relativePath: file.webkitRelativePath || '',
                    onProgress: (fraction) => { store.uploadProgress = Math.round(fraction * 100); }
                });
                store.uploadCurrent++;
            }
            if (!silent) {
                reload();
                store.refreshTree();
                showToast(i18n.t('uploaded') || 'Uploaded!');
            }
        } catch (e) {
            if (!silent) showError(e);
            throw e; // Rethrow to let caller know
        }
        finally {
            if (!silent) {
                store.isLoading = false;
                resetUploadProgress();
            }
        }
    };

    const resetUploadProgress = () => {
        setTimeout(() => {
            store.uploadProgress = 0;
            store.uploadCurrent = 0;
            store.uploadTotal = 0;
            store.uploadFileName = '';
        }, 1000);
    };

    const fillClipboard = (mode, message) => {
        const count = store.selectedItems.length;
        if (!count) return;
        store.clipboard.items = [...store.selectedItems];
        store.clipboard.mode = mode;
        // Small screens show a bar to paste in place of the selection bar.
        if (store.isMobile) { store.clearSelection(); store.selectionMode = false; }
        showToast(i18n.t(count === 1 ? message + '_one' : message, { count }));
    };
    const copySelected = () => fillClipboard('copy', 'clipboard_copied');
    const cutSelected = () => fillClipboard('cut', 'clipboard_cut');
    const clearClipboard = () => { store.clipboard.items = []; store.clipboard.mode = null; };
    const paste = async () => {
        if (store.isLoading || !store.clipboard.items.length) return;
        const generation = store.navigationGeneration;
        const { items, mode } = store.clipboard;
        try {
            store.isLoading = true;
            const pending = await transferItems([...items], store.cwd, mode, store.capabilities);
            if (mode === 'cut') {
                store.clipboard.items = pending;
                if (!pending.length) store.clipboard.mode = null;
            } else if (store.isMobile && !pending.length) clearClipboard();
        } catch (e) { showError(e); }
        finally { if (store.navigationGeneration === generation) store.isLoading = false; }
    };

    /** One entry as it is, several entries as one ZIP. */
    const downloadSelected = async () => {
        const paths = store.selectedItems.map((item) => item.path);
        const start = (query) => { window.location.href = Api.route('api/download') + '?' + query; };
        if (paths.length === 1) start('path=' + encodeURIComponent(paths[0]));
        if (paths.length < 2) return;
        try {
            const { id } = await Api.post('download/selection', { paths });
            showToast(i18n.t('download_zip_started', { count: paths.length }));
            start('selection=' + id);
        } catch (e) { showError(e); }
    };

    const suggestedArchiveName = () => {
        const [first, ...others] = store.selectedItems;
        if (others.length) return (String(store.cwd || '').split('/').pop() || 'archive') + '.zip';
        return (first.type === 'dir' ? first.name : first.name.replace(/(?<=.)\.[^.]+$/, '')) + '.zip';
    };

    const createArchive = async () => {
        if (!store.selectedItems.length) return;
        const name = await promptName({
            title: i18n.t('archive'),
            label: i18n.t('input_archive_name'),
            inputValue: suggestedArchiveName(),
            context: i18n.t('destination_folder', { path: '/' + (store.cwd || '') })
        });
        if (name) {
            try {
                const paths = store.selectedItems.map(f => f.path);
                const cwd = store.cwd;
                const result = await conflictHandler({ single: true })(
                    { name, path: cwd, permanent: !keepsReplaced(store.capabilities) },
                    (conflict) => Api.post('archive', { paths, name, cwd, conflict })
                );
                if (result.status === 'canceled') return;
                reload();
                store.refreshTree();
                showUndoToast(i18n.t('archived'), async () => {
                    await Api.post('rm', { path: result.path || (cwd ? cwd + '/' : '') + name });
                    await restoreReplaced([result.replaced_trash_id]);
                    reload();
                    store.refreshTree();
                });
            } catch (e) { showError(e); }
        }
    };

    const extractArchive = async () => {
        if (store.selectedItems.length !== 1) return;
        const path = store.selectedItems[0].path;
        const cwd = store.cwd;
        try {
            const result = await conflictHandler({
                single: true,
                title: i18n.t('extract_conflict_title'),
                text: i18n.t('extract_conflict_text', { path: '/' + (cwd || '') }),
                keepBothText: i18n.t('extract_conflict_new_folder')
            })({ permanent: true }, (conflict) => Api.post('extract', { path, cwd, conflict }));
            if (result.status === 'canceled') return;
            reload();
            store.refreshTree();
            showToast(i18n.t('extracted_to', { path: '/' + String(result.path || cwd || '').replace(/^\/+/, '') }));
        } catch (e) { showError(e); }
    };

    const chmodSelected = async () => {
        if (!store.selectedItems.length) return;
        const previousModes = store.selectedItems.map((item) => ({ path: item.path, mode: String(item.perms || '') }));
        const rawCurrent = String(store.selectedItems[0].perms || '755');
        const currentMode = /^[0-7]{3,4}$/.test(rawCurrent) ? rawCurrent : '755';
        const form = await askFilePermissions(currentMode);
        if (form) {
            const [mode, recursive] = form;
            if (recursive) {
                const confirmed = await confirmRecursiveChange(
                    i18n.t('confirm_recursive_perms_title'),
                    i18n.t('confirm_recursive_perms_text', { target: selectedTargetSummary(), mode })
                );
                if (!confirmed) return;
            }
            try {
                await Api.post('chmod', { paths: store.selectedItems.map(f => f.path), mode, recursive });
                reload();
                store.selectedItems = [];
                const canUndo = !recursive && previousModes.every((item) => /^[0-7]{3,4}$/.test(item.mode));
                if (canUndo) {
                    showUndoToast(i18n.t('saved'), async () => {
                        for (const item of previousModes) {
                            await Api.post('chmod', { paths: [item.path], mode: item.mode, recursive: false });
                        }
                        await reload();
                    });
                } else {
                    showToast(i18n.t('saved'));
                }
            } catch (e) { showError(e); }
        }
    };

    const diffNames = reactive({ left: '', right: '', identical: false });
    /** Show two texts side by side. `load` returns the requests for both. */
    const showDiff = async (left, right, load) => {
        try {
            store.isLoading = true;
            const [[r1, r2]] = await Promise.all([Promise.all(load()), LazyAssets.diff()]);
            Object.assign(diffNames, { left, right, identical: r1.content === r2.content });
            const patch = diffNames.identical ? '' : Diff.createTwoFilesPatch(left, right, r1.content, r2.content);
            new Diff2HtmlUI(document.getElementById('diffViewer'), patch, { drawFileList: false, matching: 'lines', outputFormat: 'side-by-side' }).draw();
            diffModal.show();
            return true;
        } catch (e) { showError(e); return false; }
        finally { store.isLoading = false; }
    };
    const diffSelected = () => {
        if (store.selectedItems.length !== 2) return;
        const [first, second] = store.selectedItems;
        // Entries of the same name come from different folders in search results.
        const label = (item) => (first.name === second.name ? '/' + item.path : item.name);
        return showDiff(label(first), label(second), () => [first, second].map((item) => Api.get('content', { path: item.path })));
    };
    const compareVersion = (file, version) => showDiff(
        i18n.t('version_from', { date: i18n.formatDate(version.timestamp) }), i18n.t('version_current'),
        () => [Api.get('versions/content', { path: file.path, version_id: version.id }), Api.get('content', { path: file.path })]
    );

    return {
        selectedTargetSummary, transferItems, createFolder, deleteSelected, renameSelected, performUpload, resetUploadProgress, copySelected, cutSelected, clearClipboard,
        paste, downloadSelected, createArchive, extractArchive, chmodSelected, diffSelected, compareVersion, diffNames
    };
}
