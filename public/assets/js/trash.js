function useTrash(selectedTargetSummary, closeOffcanvas) {
    const { showToast, confirmDialog, showError, forEachEntry } = AppDialogs;
    const toggleTrash = () => {
        if (store.isTrashMode) {
            store.exitTrash();
        } else {
            store.loadTrash();
            closeOffcanvas();
        }
    };

    const restoreSelected = async () => {
        if (!store.selectedItems.length) return;
        try {
            store.isLoading = true;
            const { failed, report } = await forEachEntry([...store.selectedItems], (item) => Api.post('trash/restore', { id: item.id }));
            await store.loadTrash();
            if (failed) report();
            else showToast(i18n.t('restored') || 'Restored');
        } catch(e) { showError(e); }
        finally { store.isLoading = false; }
    };

    const restoreTrashItem = async (item) => {
        if (!item || !item.id) return;
        try {
            store.isLoading = true;
            await Api.post('trash/restore', { id: item.id });
            await store.loadTrash();
            showToast(i18n.t('restored') || 'Restored');
        } catch (e) {
            showError(e);
        } finally {
            store.isLoading = false;
        }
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
            const { failed, report } = await forEachEntry([...store.selectedItems], (item) => Api.post('trash/delete', { id: item.id }));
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
            await store.loadTrash();
            showToast(i18n.t('trash_emptied'));
        } catch(e) { showError(e); }
    };
    return { toggleTrash, restoreSelected, restoreTrashItem, deletePermanent, emptyTrash };
}
