function useTrash(selectedTargetSummary, closeOffcanvas) {
    const { showToast, confirmDialog, showError, forEachEntry, withNewNames, forgetUndo } = AppDialogs;
    const toggleTrash = () => {
        if (store.isTrashMode) {
            store.exitTrash();
        } else {
            store.loadTrash();
            closeOffcanvas();
        }
    };

    /** Another entry may have taken the name in the meantime. */
    const restoredMessage = (entries) => withNewNames(i18n.t('restored'), entries
        .filter(({ item, result }) => result?.path && result.path.split('/').pop() !== item.name)
        .map(({ result }) => result.path.split('/').pop()));

    const restoreSelected = async () => {
        if (!store.selectedItems.length) return;
        try {
            store.isLoading = true;
            const { done, failed, report } = await forEachEntry([...store.selectedItems], (item) => Api.post('trash/restore', { id: item.id }));
            forgetUndo(done.map(({ item }) => item.id));
            await store.loadTrash();
            store.refreshTree();
            if (failed) report();
            else showToast(restoredMessage(done));
        } catch(e) { showError(e); }
        finally { store.isLoading = false; }
    };

    const restoreTrashItem = async (item) => {
        if (!item || !item.id) return;
        try {
            store.isLoading = true;
            const result = await Api.post('trash/restore', { id: item.id });
            forgetUndo([item.id]);
            await store.loadTrash();
            store.refreshTree();
            showToast(restoredMessage([{ item, result }]));
        } catch (e) {
            showError(e);
        } finally {
            store.isLoading = false;
        }
    };

    /** Entries in the recycle bin cannot be opened, only brought back. */
    const offerRestore = async (item) => {
        store.selectedItems = [item];
        const result = await Swal.fire({
            icon: 'info',
            title: item.name,
            text: i18n.t('trash_open_restore', { path: StorageNames.path(item.originalPath || item.name) }),
            showConfirmButton: hasPermission('delete'),
            confirmButtonText: i18n.t('restore'),
            showCancelButton: true,
            cancelButtonText: i18n.t('close')
        });
        if (result.isConfirmed) await restoreTrashItem(item);
    };

    const deletePermanent = async () => {
        if (!store.selectedItems.length) return;
        const target = selectedTargetSummary();
        const confirmed = await confirmDialog(
            i18n.t('confirm_delete_permanent_title'),
            i18n.t('confirm_delete_permanent_text', { target }),
            i18n.t('confirm_delete_permanent_button'),
            true
        );
        if (!confirmed) return;
        try {
            store.isLoading = true;
            const { done, failed, report } = await forEachEntry([...store.selectedItems], (item) => Api.post('trash/delete', { id: item.id }));
            forgetUndo(done.map(({ item }) => item.id));
            await store.loadTrash();
            if (failed) report();
            else showToast(i18n.t('deleted_permanently'));
        } catch(e) { showError(e); }
        finally { store.isLoading = false; }
    };

    const emptyTrash = async () => {
        if (!store.trashItems.length) return;
        const confirmed = await confirmDialog(
            i18n.t('confirm_empty_trash_title'),
            i18n.t('confirm_empty_trash_text', { count: store.trashItems.length }),
            i18n.t('confirm_empty_trash_button'),
            true
        );
        if (!confirmed) return;
        try {
            await Api.post('trash/empty', {});
            forgetUndo();
            await store.loadTrash();
            showToast(i18n.t('trash_emptied'));
        } catch(e) { showError(e); }
    };
    return { toggleTrash, restoreSelected, restoreTrashItem, offerRestore, deletePermanent, emptyTrash };
}
