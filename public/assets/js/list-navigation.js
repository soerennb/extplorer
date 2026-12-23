/**
 * Focus and selection in the file list. Only one entry is in the tab order, arrow keys move between entries.
 * @param open Called with the entry to open
 */
function useListNavigation(files, open) {
    const { computed, ref } = Vue;
    const TYPE_PAUSE = 700; // ms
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
    const focusedKey = ref('');
    const keepFocused = (file) => { focusedKey.value = fileKey(file); };
    const tabStop = computed(() => {
        const keys = files.value.map(fileKey);
        return [focusedKey.value, fileKey(store.selectedItems[0])].find((key) => key && keys.includes(key)) || keys[0];
    });
    const isTabStop = (file) => fileKey(file) === tabStop.value;
    const cutKeys = computed(() => new Set(store.clipboard.mode === 'cut' ? store.clipboard.items.map((item) => store.itemKey(item)) : []));
    const isCut = (file) => cutKeys.value.has(store.itemKey(file));
    /** Everything a row shows. A row is drawn again only when one of these values changes. */
    const rowState = (file) => [
        file, isSelected(file), isCut(file), isTabStop(file), file.isDragOver, file.is_shared, file.is_shared_by_others, file.thumbFailed, FileTypes.getIcon(file),
        store.viewMode, store.selectionMode, store.isTrashMode, Boolean(store.searchQuery), i18n.messages
    ];

    // Where a range starts: the entry that was last selected on its own.
    let anchor = null;
    const selectOnly = (file) => { anchor = file; store.selectedItems = [file]; };
    const toggle = (file) => { anchor = file; store.toggleSelection(file); };
    const selectTo = (file) => store.selectRange(files.value.some((item) => fileKey(item) === fileKey(anchor)) ? anchor : store.selectedItems[0] || file, file, files.value);

    /** The position that a key leads to, or null when the key does not move. */
    const destination = (key, index, container) => {
        const last = files.value.length - 1;
        const columns = store.viewMode === 'grid' ? getComputedStyle(container).gridTemplateColumns.split(' ').filter(Boolean).length || 1 : 1;
        const next = { ArrowDown: index + columns, ArrowUp: index - columns, ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: last }[key];
        if (next === undefined) return null;
        return next < 0 || next > last ? index : next;
    };

    let typed = '';
    let typedAt = 0;
    /** Typing the start of a name goes to the next entry with that name. */
    const typeAhead = (key, index) => {
        typed = Date.now() - typedAt < TYPE_PAUSE ? typed + key : key;
        typedAt = Date.now();
        const text = typed.toLocaleLowerCase();
        // One letter goes on to the next match, more letters refine the current one.
        const start = index + (typed.length === 1 ? 1 : 0);
        return [...files.value.slice(start), ...files.value.slice(0, start)].find((file) => StorageNames.name(file).toLocaleLowerCase().startsWith(text));
    };

    const handleItemKey = (event, file) => {
        // Buttons inside an entry use the keys themselves.
        if (event.target !== event.currentTarget) return;
        const modifier = event.ctrlKey || event.metaKey;
        const done = () => { event.preventDefault(); event.stopPropagation(); };
        if (event.key === 'Enter') { done(); open(file); return; }
        if (event.key === ' ' && !(typed && Date.now() - typedAt < TYPE_PAUSE)) { done(); toggle(file); return; }

        const index = files.value.findIndex((item) => fileKey(item) === fileKey(file));
        const position = event.altKey ? null : destination(event.key, index, event.currentTarget.closest('.grid-view, .list-view'));
        if (position !== null) {
            done();
            const target = files.value[position];
            if (event.shiftKey) {
                // Without a selection the range starts at the entry with the focus.
                if (!store.selectedItems.length) anchor = file;
                selectTo(target);
            }
            else if (!modifier) selectOnly(target);
            focusItem(target);
            return;
        }
        const continues = Boolean(typed) && Date.now() - typedAt < TYPE_PAUSE;
        const isLetter = event.key.length === 1 && !modifier && !event.altKey && !['/', '?'].includes(event.key);
        // "E" on its own opens the editor.
        if (!isLetter || (!continues && event.key.toLowerCase() === 'e' && FileTypes.isEditable(file))) return;
        done();
        const match = typeAhead(event.key, index);
        if (match) { selectOnly(match); focusItem(match); }
    };
    return { focusItem, isSelected, isCut, isTabStop, keepFocused, rowState, handleItemKey, selectOnly, toggle, selectTo };
}
