/** Focus and selection in the file list. Only one entry is in the tab order, arrow keys move between entries. */
function useListNavigation(files) {
    const { computed } = Vue;
    const itemElements = () => [...document.querySelectorAll('#contentArea [data-testid="file-item"]')];
    const elementKey = (element) => element.dataset.filePath || element.dataset.fileName || '';
    const fileKey = (file) => file?.path || file?.originalPath || file?.name || '';

    /** True when the entry is in the list and now has the focus. */
    const focusItem = (file) => {
        const key = fileKey(file);
        const element = key ? itemElements().find((item) => elementKey(item) === key) : null;
        element?.focus();
        return Boolean(element);
    };
    // Computed once per change: asking the store for every row takes too long in large folders.
    const selectedKeys = computed(() => new Set(store.selectedItems.map((item) => store.itemKey(item))));
    const isSelected = (file) => selectedKeys.value.has(store.itemKey(file));
    const tabStop = computed(() => {
        const selected = store.selectedItems[0];
        return selected && files.value.includes(selected) ? selected : null;
    });
    const isTabStop = (file, index) => (tabStop.value ? tabStop.value === file : index === 0);
    const cutKeys = computed(() => new Set(store.clipboard.mode === 'cut' ? store.clipboard.items.map((item) => store.itemKey(item)) : []));
    const isCut = (file) => cutKeys.value.has(store.itemKey(file));
    /** Everything a row shows. A row is drawn again only when one of these values changes. */
    const rowState = (file, index) => [
        file, isSelected(file), isCut(file), isTabStop(file, index), file.isDragOver, file.is_shared, file.thumbFailed, FileTypes.getIcon(file),
        store.viewMode, store.selectionMode, store.isTrashMode, Boolean(store.searchQuery), i18n.messages
    ];
    const moveItemFocus = (event, direction) => {
        const container = event.currentTarget.closest('.grid-view, .list-view');
        const items = [...container.querySelectorAll('[data-testid="file-item"]')];
        let step = direction === 'next' || direction === 'down' ? 1 : -1;
        if (store.viewMode === 'grid' && (direction === 'down' || direction === 'up')) {
            step *= getComputedStyle(container).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
        }
        const target = items[items.indexOf(event.currentTarget) + step];
        if (!target) return;
        const file = files.value.find((item) => fileKey(item) === elementKey(target));
        if (file) store.selectedItems = [file];
        target.focus();
    };
    return { focusItem, isSelected, isCut, isTabStop, rowState, moveItemFocus };
}
