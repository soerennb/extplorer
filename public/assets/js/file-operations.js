/** Changes to files and folders. Operations work on the current selection. */
function useFileOperations(reload, openEditor) {
    const { onMounted, nextTick, reactive } = Vue;
    const { confirmDialog, confirmRecursiveChange, promptName, showToast, showUndoToast, replacedEntry, withNewNames, showError, forEachEntry, trackProgress, conflictHandler } = AppDialogs;
    let diffModal = null;
    onMounted(() => { diffModal = new bootstrap.Modal(document.getElementById('diffModal')); });

    const selectedTargetSummary = () => {
        if (store.selectedItems.length === 1) {
            const [item] = store.selectedItems;
            return StorageNames.path(item.path || item.originalPath || item.name);
        }
        return i18n.t('target_selected_items', { count: store.selectedItems.length });
    };

    const keepsReplaced = (capabilities) => capabilities?.trash !== false;
    /** Undo helper: bring back entries that an operation replaced. */
    const restoreReplaced = async (ids) => {
        for (const id of ids) if (id) await Api.post('trash/restore', { id });
    };

    /**
     * The content of a folder that goes into an existing one of the same name. A moved folder follows at the
     * end, when nothing is left in it.
     */
    const mergeSteps = async ({ item, root }, folder, mode) => {
        const { items } = await Api.get('ls', { path: item.path, showHidden: true });
        const steps = items.map((child) => ({ item: child, folder, root }));
        // Without the right to delete, or without a recycle bin, the empty folder stays.
        return mode === 'copy' || !hasPermission('delete') || !keepsReplaced(item.capabilities) ? steps : [...steps, { emptied: item.path, root }];
    };
    /** Remove a folder whose content has moved. Skipped entries keep it. */
    const removeEmptied = async (path) => {
        const { items } = await Api.get('ls', { path, showHidden: true });
        if (items.length) return null;
        const { trash_id: trashId, trash_owner: owner } = await Api.post('rm', { path });
        return { emptied: path, replaced: owner ? { owner } : trashId };
    };

    /** Copy or move items into a folder. Returns the items that were not handled because of an error or cancellation. */
    const transferItems = async (items, target, mode, capabilities) => {
        const resolve = conflictHandler({ merge: true });
        const done = [];
        let skipped = 0;
        const pending = items.map((item) => ({ item, folder: target, root: item }));
        let total = items.length;
        const open = () => pending.filter((step) => !step.emptied).length;
        const searching = Boolean(store.activeQuery);
        let failure = null;
        let canceled = false;
        let progress = trackProgress(total);
        while (pending.length) {
            const step = pending[0];
            const { item, folder } = step;
            try {
                if (step.emptied) {
                    const removed = await removeEmptied(step.emptied);
                    if (removed) done.push(removed);
                } else {
                    const to = (folder ? folder + '/' : '') + item.name;
                    if (mode === 'copy' || to !== item.path) {
                        const send = (conflict) => Api.post(mode === 'copy' ? 'cp' : 'mv', { from: item.path, to, conflict });
                        const result = to === item.path
                            ? await send('keep_both')
                            : await resolve({ name: item.name, path: folder, permanent: !keepsReplaced(capabilities), incoming: item, single: total === 1,
                                position: total > 1 ? i18n.t('progress_position', { index: total - open() + 1, total }) : '' }, send);
                        if (result.status === 'canceled') { canceled = true; break; }
                        if (result.status === 'skipped') skipped++;
                        else if (result.status === 'merge') {
                            const steps = await mergeSteps(step, to, mode);
                            pending.splice(1, 0, ...steps);
                            // Tidying up at the end is no entry of its own.
                            total += steps.filter((entry) => !entry.emptied).length;
                            const handled = total - open();
                            progress.end();
                            progress = trackProgress(total, handled);
                        } else {
                            const path = result.path || to;
                            if (mode !== 'copy') store.followMove(item.path, path);
                            done.push({ from: item.path, path, replaced: replacedEntry(result) });
                        }
                    }
                }
            } catch (error) { failure = error; break; }
            pending.shift();
            if (!step.emptied) progress.step();
        }
        progress.end();
        await reload();
        store.refreshTree();
        const left = open();
        const named = done.filter(({ path }) => path);
        const message = (text) => withNewNames(text, named.map(({ path }) => path.split('/').pop()).filter((name, index) => name !== named[index].from.split('/').pop()))
            + (skipped ? ' ' + i18n.t('skipped_count', { count: skipped }) : '') + (canceled ? ' ' + i18n.t('left_count', { count: left }) : '')
            // Search results hide the folder that is open.
            + (searching ? ' ' + i18n.t('destination_folder', { path: StorageNames.path(target) }) : '');
        const top = named.filter(({ from }) => items.some((item) => item.path === from));
        const what = (key) => (top.length === 1 && items.length === 1 ? i18n.t(key + '_one', { name: StorageNames.name(items[0]) }) : i18n.t(key));
        const replacedIds = done.map(({ replaced }) => replaced);
        if (failure) showError(failure);
        else if (!done.length && (skipped || canceled)) showToast([skipped && i18n.t('skipped_count', { count: skipped }), canceled && i18n.t('left_count', { count: left })].filter(Boolean).join(' '), 'info');
        else if (done.length && mode === 'copy') {
            // A copy on a storage without recycle bin could only be removed for good.
            if (!keepsReplaced(capabilities) || !hasPermission('delete')) showToast(message(what('copied')));
            else showUndoToast(message(what('copied')), async () => {
                for (const entry of [...done].reverse()) {
                    await Api.post('rm', { path: entry.path });
                    await restoreReplaced([entry.replaced]);
                }
                await reload();
                store.refreshTree();
            }, replacedIds);
        } else if (done.length) {
            showUndoToast(message(what('moved')), async () => {
                for (const entry of [...done].reverse()) {
                    if (entry.emptied) {
                        await restoreReplaced([entry.replaced]);
                        continue;
                    }
                    await Api.post('mv', { from: entry.path, to: entry.from });
                    store.followMove(entry.path, entry.from);
                    await restoreReplaced([entry.replaced]);
                }
                await reload();
                store.refreshTree();
                if (named.length) await reveal(named[0].from);
            }, replacedIds);
        }
        return [...new Set(pending.map(({ root }) => root))];
    };

    /** Select an entry after a change and bring it into view. False when it is not on this page. */
    const reveal = async (path) => {
        const file = store.files.find((item) => item.path === path);
        if (!file) return false;
        store.selectedItems = [file];
        await nextTick();
        const element = [...document.querySelectorAll('#contentArea [data-file-path]')].find((item) => item.dataset.filePath === path);
        // Enter and Delete act on the entry with the focus. A dialog that is closing takes the focus once more.
        const focus = () => { if (!document.querySelector('.modal.show, .swal2-container.swal2-backdrop-show')) element?.focus({ preventScroll: true }); };
        element?.scrollIntoView({ block: 'nearest' });
        focus();
        setTimeout(focus, 250);
        return true;
    };

    /** Say why a new entry with a leading dot does not appear, and offer to show it. */
    const reportCreated = async (message, path) => {
        if (store.showHidden || !path.split('/').pop().startsWith('.')) return showToast(message);
        return showToast(message + ' ' + i18n.t('hidden_not_shown'), 'info', 2600, {
            label: i18n.t('show'),
            run: async () => {
                if (!store.showHidden) await store.toggleHidden();
                await reveal(path);
            }
        });
    };

    const createFolder = async () => {
        if (store.isLoading) return;
        const target = store.cwd;
        const name = await promptName({
            title: i18n.t('new_folder'),
            label: i18n.t('input_folder_name'),
            context: i18n.t('destination_folder', { path: StorageNames.path(target) }),
            submit: async (value) => { await Api.post('mkdir', { path: target ? target + '/' + value : value }); return value; }
        });
        if (!name) return;
        await reload();
        store.refreshTree();
        await reveal(target ? target + '/' + name : name);
        reportCreated(i18n.t('folder_created', { name }), target ? target + '/' + name : name);
    };

    /** Create an empty text file and open it. A name without extension becomes a .txt file. */
    const createTextFile = async () => {
        if (store.isLoading) return;
        const target = store.cwd;
        const capabilities = store.capabilities;
        const path = await promptName({
            title: i18n.t('new_text_file'),
            label: i18n.t('input_file_name'),
            inputValue: i18n.t('new_text_file_name') + '.txt',
            context: i18n.t('destination_folder', { path: StorageNames.path(target) }),
            submit: async (value) => {
                const created = (target ? target + '/' : '') + (/\.[^.]+$/.test(value) ? value : value + '.txt');
                try { await Api.post('save', { path: created, content: '', revision: '' }); }
                catch (error) { throw error.code === 'content_changed' ? new Error(i18n.t('target_exists')) : error; }
                return created;
            }
        });
        if (!path) return;
        await reload();
        await reveal(path);
        const name = path.split('/').pop();
        const file = store.files.find((item) => item.path === path)
            || { name, path, type: 'file', extension: name.split('.').pop(), capabilities };
        const editable = FileTypes.isEditable(file);
        if (editable) await openEditor(file);
        if (!editable || (name.startsWith('.') && !store.showHidden)) reportCreated(i18n.t('file_created', { name }), path);
    };

    /** Open the folder of a search result and select the entry there. */
    const showInFolder = async (entry = store.selectedItems[0]) => {
        if (!entry?.path) return;
        await store.loadPath(entry.path.split('/').slice(0, -1).join('/'), 1, entry.name);
        await reveal(entry.path);
    };

    const deleteSelected = async () => {
        if (!store.selectedItems.length || !store.selectedItems.every(f => FileTypes.supports(f, 'trash'))) return;
        // The recycle bin and undo bring entries back. Ask only where more is at stake.
        const shared = store.selectedItems.some((item) => item.is_shared);
        const sharedByOthers = store.selectedItems.some((item) => item.is_shared_by_others);
        if (shared || sharedByOthers || store.selectedItems.length > 10) {
            const confirmed = await confirmDialog(
                i18n.t('confirm_move_trash_title'),
                i18n.t('confirm_move_trash_text', { target: selectedTargetSummary() }) + (shared ? ' ' + i18n.t('confirm_trash_shared') : '')
                    + (sharedByOthers ? ' ' + i18n.t('confirm_trash_shared_others') : ''),
                i18n.t('confirm_move_trash_button')
            );
            if (!confirmed) return;
        }
        const items = [...store.selectedItems];
        store.selectedItems = [];
        store.selectionMode = false;
        const { done, failed, report } = await forEachEntry(items, (item) => Api.post('rm', { path: item.path }));
        await reload();
        store.refreshTree();
        const undo = async () => {
            const { done: restored, failed: undoFailed, report: reportUndo } = await forEachEntry(
                done.filter(({ result }) => result?.trash_id).map(({ item, result }) => ({ name: item.name, id: result.trash_id })),
                ({ id }) => Api.post('trash/restore', { id })
            );
            await reload();
            store.refreshTree();
            if (undoFailed) {
                await reportUndo();
                return false;
            }
            return withNewNames(i18n.t('undone'), restored.filter(({ item, result }) => result?.path && result.path.split('/').pop() !== item.name)
                .map(({ result }) => result.path.split('/').pop()));
        };
        if (failed) await report();
        const foreign = done.filter(({ result }) => result?.trash_owner);
        if (foreign.length && !failed) {
            const name = foreign[0].result.trash_owner;
            showToast(foreign.length === 1 ? i18n.t('moved_to_trash_of_one', { name: foreign[0].item.name, owner: name }) : i18n.t('moved_to_trash_of_count', { count: foreign.length, owner: name }), 'success', 6000);
        }
        const trashed = done.filter(({ result }) => result?.trash_id);
        if (trashed.length) showUndoToast(trashed.length === 1 ? i18n.t('moved_to_trash_one', { name: trashed[0].item.name }) : i18n.t('moved_to_trash_count', { count: trashed.length }), undo, trashed.map(({ result }) => result.trash_id));
    };

    /** Take a folder of someone else off the own list. */
    const leaveShare = async () => {
        const [folder] = store.selectedItems;
        const confirmed = await confirmDialog(i18n.t('folder_share_leave_title'),
            i18n.t('folder_share_leave_text', { name: folder.display_name, owner: folder.shared_by }), i18n.t('folder_share_leave'));
        if (!confirmed) return;
        try {
            await Api.post('folder-shares/leave', { id: folder.share_id });
            store.selectedItems = [];
            await reload();
            store.refreshTree();
            showToast(i18n.t('folder_share_left', { name: folder.display_name }));
        } catch (e) { showError(e); }
    };

    const renameSelected = async () => {
        if (store.selectedItems.length !== 1) return;
        const file = store.selectedItems[0];
        // Search results show files from other folders, so the open folder is not always the parent.
        const parent = file.path.split('/').slice(0, -1).join('/');
        const move = (name, conflict) => Api.post('mv', { from: file.path, to: (parent ? parent + '/' : '') + name, conflict });
        const answer = await promptName({
            title: i18n.t('rename'),
            label: i18n.t('input_rename'),
            inputValue: file.name,
            confirmText: i18n.t('rename'),
            keepExtension: file.type !== 'dir',
            context: i18n.t('containing_folder', { path: StorageNames.path(parent) }),
            // A name that the server refuses can be corrected in the same dialog.
            submit: async (name) => {
                try { return { name, result: name === file.name ? null : await move(name, 'fail') }; }
                catch (error) {
                    if (error.code !== 'target_exists') throw error;
                    return { name, existing: error.details || {} };
                }
            }
        });
        const newName = answer?.name;
        if (newName && newName !== file.name) {
            const targetPath = (parent ? parent + '/' : '') + newName;
            try {
                const result = answer.result || await conflictHandler({ single: true })(
                    { name: newName, path: parent, permanent: !keepsReplaced(file.capabilities || store.capabilities), incoming: file },
                    (conflict) => move(newName, conflict), answer.existing
                );
                if (result.status === 'canceled') return;
                const renamedPath = result.path || targetPath;
                store.followMove(file.path, renamedPath);
                await reload();
                store.refreshTree();
                if (!await reveal(renamedPath)) store.selectedItems = [];
                const hidden = !store.showHidden && renamedPath.split('/').pop().startsWith('.') ? ' ' + i18n.t('hidden_not_shown') : '';
                const renamedTo = renamedPath.split('/').pop();
                showUndoToast(withNewNames(i18n.t('renamed_to', { name: StorageNames.name(file), next: newName }), renamedTo === newName ? [] : [renamedTo]) + hidden, async () => {
                    await Api.post('mv', { from: renamedPath, to: file.path });
                    store.followMove(renamedPath, file.path);
                    await restoreReplaced([replacedEntry(result)]);
                    await reload();
                    store.refreshTree();
                    await reveal(file.path);
                }, [replacedEntry(result)]);
            } catch (e) { showError(e); }
        }
    };

    const fillClipboard = (mode, message) => {
        const count = store.selectedItems.length;
        if (!count) return;
        store.clipboard.items = [...store.selectedItems];
        store.clipboard.mode = mode;
        // Small screens show a bar to paste in place of the selection bar.
        if (store.isMobile) { store.clearSelection(); store.selectionMode = false; return; }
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
        const entered = await promptName({
            title: i18n.t('archive'),
            label: i18n.t('input_archive_name'),
            inputValue: suggestedArchiveName(),
            context: i18n.t('destination_folder', { path: StorageNames.path(store.cwd) }) + '. ' + i18n.t('archive_formats')
        });
        if (entered) {
            const name = /\.(zip|tar|tar\.gz)$/i.test(entered) ? entered : entered + '.zip';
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
                    await restoreReplaced([replacedEntry(result)]);
                    reload();
                    store.refreshTree();
                }, [replacedEntry(result)]);
            } catch (e) { showError(e); }
        }
    };

    /** Unpack into a folder of its own, so that the files do not mix with the open folder and can be removed again. */
    const extractArchive = async () => {
        if (store.selectedItems.length !== 1) return;
        const { path } = store.selectedItems[0];
        const { cwd, capabilities } = store;
        try {
            const { path: folder } = await Api.post('extract', { path, cwd, conflict: 'keep_both' });
            await reload();
            store.refreshTree();
            await reveal(folder);
            const message = i18n.t('extracted_to', { path: StorageNames.path(folder) });
            if (!keepsReplaced(capabilities) || !hasPermission('delete')) return showToast(message);
            showUndoToast(message, async () => {
                await Api.post('rm', { path: folder });
                await reload();
                store.refreshTree();
            });
        } catch (e) { showError(e); }
    };

    const chmodSelected = async () => {
        if (!store.selectedItems.length) return;
        const previousModes = store.selectedItems.map((item) => ({ path: item.path, type: item.type, mode: String(item.perms || '') }));
        const modeOf = (item) => /^[0-7]{3,4}$/.test(item.mode) ? item.mode : '755';
        const form = await askFilePermissions(previousModes.map(modeOf), selectedTargetSummary());
        if (form) {
            const [newMode, recursive] = form;
            // Several items can keep different modes, so there is one request for each resulting mode.
            const groups = new Map();
            for (const item of previousModes) {
                const mode = newMode(modeOf(item));
                groups.set(mode, [...(groups.get(mode) || []), item.path]);
            }
            // Without these rights eXtplorer itself can no longer open the entry.
            const locksOut = (item) => {
                const owner = Number(newMode(modeOf(item)).slice(-3)[0]);
                return item.type === 'dir' ? (owner & 5) !== 5 : (owner & 4) !== 4;
            };
            if (previousModes.some(locksOut) && !(await confirmDialog(
                i18n.t('confirm_lock_out_title'), i18n.t('confirm_lock_out_text', { target: selectedTargetSummary() }), i18n.t('confirm_lock_out_apply'), true
            ))) return;
            if (recursive) {
                const confirmed = await confirmRecursiveChange(
                    i18n.t('confirm_recursive_perms_title'),
                    i18n.t('confirm_recursive_perms_text', { target: selectedTargetSummary(), mode: [...groups.keys()].join(', ') })
                );
                if (!confirmed) return;
            }
            try {
                try {
                    for (const [mode, paths] of groups) await Api.post('chmod', { paths, mode, recursive });
                } finally { reload(); }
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

    const diffNames = reactive({ title: '', left: '', right: '', identical: false, newlineOnly: false });
    /** The line positions of the format say nothing to most people; a gap between two changes is enough. */
    const hideHunkHeaders = (viewer) => viewer.querySelectorAll('tbody').forEach((body) => {
        [...body.querySelectorAll('tr')].filter((row) => row.querySelector('td.d2h-info:not(.d2h-code-side-linenumber)')).forEach((row, index) => {
            const text = row.querySelector('td.d2h-info:not(.d2h-code-side-linenumber) div');
            if (index === 0) row.remove();
            else if (text && text.textContent.trim()) text.textContent = '⋯';
        });
    });
    /** Show two texts side by side. `load` returns the requests for both. */
    const showDiff = async (title, left, right, load) => {
        try {
            store.isLoading = true;
            const [[r1, r2]] = await Promise.all([Promise.all(load()), LazyAssets.diff()]);
            const identical = r1.content === r2.content;
            // A missing line break at the end would mark the last line and add a note of the format in English.
            const [first, second] = [r1.content, r2.content].map((text) => text.replace(/\r?\n$/, '') + '\n');
            const newlineOnly = !identical && first === second;
            Object.assign(diffNames, { title, left, right, identical, newlineOnly });
            const patch = identical || newlineOnly ? '' : Diff.createTwoFilesPatch(left, right, first, second);
            const viewer = document.getElementById('diffViewer');
            new Diff2HtmlUI(viewer, patch, { drawFileList: false, matching: 'lines', outputFormat: 'side-by-side',
                colorScheme: document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light' }).draw();
            hideHunkHeaders(viewer);
            diffModal.show();
            return true;
        } catch (e) { showError(e); return false; }
        finally { store.isLoading = false; }
    };
    const diffSelected = () => {
        if (store.selectedItems.length !== 2) return;
        const [first, second] = store.selectedItems;
        // Entries of the same name come from different folders in search results.
        const label = (item) => (first.name === second.name ? StorageNames.path(item.path) : item.name);
        return showDiff(i18n.t('compare_files_title'), label(first), label(second), () => [first, second].map((item) => Api.get('content', { path: item.path })));
    };
    const compareVersion = (file, version) => showDiff(
        i18n.t('compare_versions_title', { name: file.name }),
        i18n.t('version_from', { date: i18n.formatDate(version.timestamp, { timeStyle: 'medium' }) }), i18n.t('version_current'),
        () => [Api.get('versions/content', { path: file.path, version_id: version.id }), Api.get('content', { path: file.path })]
    );

    return {
        selectedTargetSummary, transferItems, createFolder, createTextFile, showInFolder, deleteSelected, renameSelected, leaveShare, copySelected, cutSelected, clearClipboard,
        paste, downloadSelected, createArchive, extractArchive, chmodSelected, diffSelected, compareVersion, diffNames
    };
}
