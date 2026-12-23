/** Entries of the list travel under an own type, so text from elsewhere is never taken for them. */
const ENTRY_DRAG_TYPE = 'application/x-extplorer-entries';

function useFileDragDrop({ transferItems }, queueUpload) {
    const { ref } = Vue;
    const dragIndicatorMode = ref(null);
    /** Name of the folder that takes the files */
    const dropTarget = ref('');

    /** Entries that cannot be removed where they are can only be copied. */
    let copyOnly = false;
    const getInternalDropOperation = (e) => (copyOnly || e.ctrlKey || e.metaKey ? 'copy' : 'move');

    const isExternalFileDrag = (e) => {
        const items = e.dataTransfer?.items;
        return Boolean(items && items.length > 0 && items[0].kind === 'file');
    };

    const onDragStart = (e, f) => {
        const items = store.isSelected(f) ? store.selectedItems : [f];
        copyOnly = !items.every((item) => FileTypes.supports(item, 'write'));
        e.dataTransfer.setData(ENTRY_DRAG_TYPE, JSON.stringify(items));
        e.dataTransfer.effectAllowed = 'copyMove';
    };

    const onDragEnd = () => {
        dragIndicatorMode.value = null;
        store.isDraggingOver = false;
        dropTarget.value = '';
    };

    /** Files from the computer need the upload right, moving also needs the rename right. */
    const mayDrop = (e, target = null) => {
        if (store.isTrashMode) return false;
        // The top level only lists the storages, it cannot hold files itself.
        if (!target && (!store.cwd || store.capabilities?.upload === false)) return false;
        if (target?.capabilities?.write === false) return false;
        if (isExternalFileDrag(e)) return hasPermission('upload');
        if (![...(e.dataTransfer?.types || [])].includes(ENTRY_DRAG_TYPE)) return false;
        return getInternalDropOperation(e) === 'copy' ? hasPermission('write') : hasPermission('write', 'rename');
    };

    const onDragOver = (e, file = null) => {
        e.preventDefault();
        if (file) {
            // The folder is the target, not the list around it.
            e.stopPropagation();
            store.isDraggingOver = false;
        }
        if (!mayDrop(e, file)) {
            e.dataTransfer.dropEffect = 'none';
            dropTarget.value = '';
            return;
        }
        const operation = isExternalFileDrag(e) ? 'copy' : getInternalDropOperation(e);
        e.dataTransfer.dropEffect = operation === 'copy' ? 'copy' : 'move';
        dragIndicatorMode.value = isExternalFileDrag(e) ? null : operation;
        dropTarget.value = StorageNames.path(file?.type === 'dir' ? file.path : store.cwd).split('/').pop();
        if (file && file.type === 'dir') {
            file.isDragOver = true;
        } else if (!file) {
            store.isDraggingOver = true;
        }
    };

    const onDragLeave = (file = null) => {
        if (file) file.isDragOver = false;
        else {
            store.isDraggingOver = false;
            dragIndicatorMode.value = null;
        }
        dropTarget.value = '';
    };

    const onDrop = async (e, target) => {
        e.preventDefault();
        // The list around a folder would take the same files once more.
        if (target) e.stopPropagation();
        store.isDraggingOver = false;
        dragIndicatorMode.value = null;
        dropTarget.value = '';
        if (target) target.isDragOver = false;
        if (!mayDrop(e, target)) return;

        // 1. External Files/Folders (Upload)
        if (isExternalFileDrag(e)) {
            const targetPath = target ? target.path : store.cwd;
            // Start reading before anything else; the drop data is gone after the first wait.
            const dropped = DroppedFiles.collect(e.dataTransfer);
            try { await queueUpload(await dropped, targetPath); }
            catch (error) { AppDialogs.showError(error); }
            return;
        }

        // 2. Internal Transfer
        try {
            const s = e.dataTransfer.getData(ENTRY_DRAG_TYPE);
            if (!s) return;
            const items = JSON.parse(s);
            const list = Array.isArray(items) ? items : [items];
            if (!target) return;
            const operation = getInternalDropOperation(e);

            const moved = list.filter((item) => item.path !== target.path);
            await transferItems(moved, target.path, operation === 'copy' ? 'copy' : 'cut', target.capabilities);
            store.selectedItems = [];
        } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
    };
    return { dragIndicatorMode, dropTarget, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop };
}
