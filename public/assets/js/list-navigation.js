/** Focus and selection in the file list. Only one entry is in the tab order, arrow keys move between entries. */
function useListNavigation(files) {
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
    const isTabStop = (file, index) => {
        const selected = store.selectedItems[0];
        if (selected && files.value.includes(selected)) return selected === file;
        return index === 0;
    };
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
    return { focusItem, isTabStop, moveItemFocus };
}
