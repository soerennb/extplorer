/** Changes to files and folders. Operations work on the current selection. */
function useFileOperations(reload) {
    const { onMounted } = Vue;
    const { i18nText, confirmDialog, confirmRecursiveChange, promptName, showToast, showUndoToast, showError } = AppDialogs;
    let diffModal = null;
    onMounted(() => { diffModal = new bootstrap.Modal(document.getElementById('diffModal')); });

    const selectedTargetSummary = () => {
        if (store.selectedItems.length === 1) {
            return '/' + (store.selectedItems[0].path || '');
        }
        return i18n.t('target_selected_items', { count: store.selectedItems.length });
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
            try { await Api.post('mkdir', { path: target ? target + '/' + name : name }); reload(); store.refreshTree(); }
            catch (e) { showError(e); }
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
        try {
            const trashIds = [];
            for (const f of store.selectedItems) {
                const res = await Api.post('rm', { path: f.path });
                if (res && res.trash_id) trashIds.push(res.trash_id);
            }
            reload();
            store.refreshTree();
            store.selectedItems = [];
            store.selectionMode = false;
            if (trashIds.length) {
                showUndoToast(i18nText('moved_to_trash', 'Moved to Recycle Bin.'), async () => {
                    for (const id of trashIds) await Api.post('trash/restore', { id });
                    await reload();
                    store.refreshTree();
                });
            }
        } catch (e) { showError(e); }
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
                await Api.post('mv', { from: file.path, to: targetPath });
                store.moveFolderColors(file.path, targetPath);
                reload();
                store.refreshTree();
                store.selectedItems = [];
                showUndoToast(i18n.t('renamed'), async () => {
                    await Api.post('mv', { from: targetPath, to: file.path });
                    store.moveFolderColors(targetPath, file.path);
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

    const copySelected = () => { if (store.selectedItems.length) { store.clipboard.items = [...store.selectedItems]; store.clipboard.mode = 'copy'; } };
    const cutSelected = () => { if (store.selectedItems.length) { store.clipboard.items = [...store.selectedItems]; store.clipboard.mode = 'cut'; } };
    const paste = async () => {
        if (store.isLoading || !store.clipboard.items.length) return;
        const target = store.cwd;
        const generation = store.navigationGeneration;
        const mode = store.clipboard.mode;
        const movedItems = mode === 'cut' ? [...store.clipboard.items] : [];
        try {
            store.isLoading = true;
            for (const file of store.clipboard.items) {
                const to = (target ? target + '/' : '') + file.name;
                await Api.post(mode === 'copy' ? 'cp' : 'mv', { from: file.path, to });
                if (mode !== 'copy') store.moveFolderColors(file.path, to);
            }
            if (mode === 'cut') { store.clipboard.items = []; store.clipboard.mode = null; }
            await reload();
            if (movedItems.length) {
                showUndoToast(i18n.t('moved'), async () => {
                    for (const file of movedItems) {
                        await Api.post('mv', { from: (target ? target + '/' : '') + file.name, to: file.path });
                        store.moveFolderColors((target ? target + '/' : '') + file.name, file.path);
                    }
                    await reload();
                    store.refreshTree();
                });
            } else {
                Swal.fire(i18n.t('success'), '', 'success');
            }
        } catch (e) { showError(e); }
        finally { if (store.navigationGeneration === generation) store.isLoading = false; }
    };

    const downloadSelected = () => {
        if (store.selectedItems.length === 1) window.location.href = (window.routeBaseUrl || window.baseUrl) + 'api/download?path=' + encodeURIComponent(store.selectedItems[0].path);
    };

    const createArchive = async () => {
        if (!store.selectedItems.length) return;
        const name = await promptName({
            title: i18n.t('archive'),
            label: i18n.t('input_archive_name'),
            inputValue: 'archive.zip',
            context: i18n.t('destination_folder', { path: '/' + (store.cwd || '') })
        });
        if (name) {
            const archivePath = (store.cwd ? store.cwd + '/' : '') + name;
            try {
                await Api.post('archive', { paths: store.selectedItems.map(f => f.path), name, cwd: store.cwd });
                reload();
                store.refreshTree();
                showUndoToast(i18n.t('archived'), async () => {
                    await Api.post('rm', { path: archivePath });
                    reload();
                    store.refreshTree();
                });
            } catch (e) { showError(e); }
        }
    };

    const extractArchive = async () => {
        if (store.selectedItems.length === 1) {
            try { await Api.post('extract', { path: store.selectedItems[0].path, cwd: store.cwd }); reload(); store.refreshTree(); }
            catch (e) { showError(e); }
        }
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
                    Swal.fire(i18n.t('saved'), '', 'success');
                }
            } catch (e) { showError(e); }
        }
    };

    const diffSelected = async () => {
        if (store.selectedItems.length !== 2) return;
        try {
            store.isLoading = true;
            const [r1, r2] = await Promise.all([Api.get('content', { path: store.selectedItems[0].path }), Api.get('content', { path: store.selectedItems[1].path }), LazyAssets.diff()]);
            const udiff = Diff.createPatch(store.selectedItems[0].name, r1.content, r2.content);
            new Diff2HtmlUI(document.getElementById('diffViewer'), udiff, { drawFileList: true, matching: 'lines', outputFormat: 'side-by-side' }).draw();
            diffModal.show();
        } catch (e) { showError(e); }
        finally { store.isLoading = false; }
    };

    return {
        selectedTargetSummary, createFolder, deleteSelected, renameSelected, performUpload, resetUploadProgress, copySelected, cutSelected,
        paste, downloadSelected, createArchive, extractArchive, chmodSelected, diffSelected
    };
}
