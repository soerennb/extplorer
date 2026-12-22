/** Rights that an action needs. Actions without an entry only read. */
const FILE_ACTION_PERMISSIONS = {
    upload: ['upload'], 'new-folder': ['write'], edit: ['write'], rename: ['write', 'rename'],
    copy: ['write'], cut: ['write', 'rename'], paste: ['write'], perms: ['chmod'], archive: ['archive'], extract: ['extract'],
    delete: ['delete'], restore: ['delete'], 'delete-permanent': ['delete']
};

/** When each permitted action is available. Toolbar, menus, command palette and shortcuts all use these rules. */
const FILE_ACTION_RULES = {
    open: ({ item }) => Boolean(item),
    upload: ({ busy, trash, canUploadHere }) => !busy && !trash && canUploadHere,
    'new-folder': ({ busy, trash }) => !busy && !trash && Boolean(store.cwd),
    paste: ({ busy, trash }) => !busy && !trash && Boolean(store.cwd) && store.clipboard.items.length > 0,
    download: ({ items, trash }) => items.length > 0 && !trash,
    edit: ({ item }) => FileTypes.isEditable(item),
    rename: ({ item, trash }) => Boolean(item) && !trash,
    share: ({ item, trash }) => !trash && FileTypes.supports(item, 'share'),
    history: ({ item, trash }) => !trash && FileTypes.supports(item, 'versions') && item.type !== 'dir',
    copy: ({ items, trash }) => items.length > 0 && !trash,
    cut: ({ items, trash }) => items.length > 0 && !trash,
    perms: ({ items, trash }) => items.length > 0 && !trash,
    delete: ({ items, trash }) => items.length > 0 && !trash && items.every((item) => FileTypes.supports(item, 'trash')),
    properties: ({ items }) => items.length > 0,
    archive: ({ items, trash }) => items.length > 0 && !trash,
    extract: ({ item, trash }) => Boolean(item) && !trash && FileTypes.isArchive(item),
    diff: ({ items, trash }) => items.length === 2 && !trash && items.every((item) => item.type !== 'dir'),
    restore: ({ items, trash }) => items.length > 0 && trash,
    'delete-permanent': ({ items, trash }) => items.length > 0 && trash
};

/**
 * @param canUploadHere Ref that tells whether the current folder accepts uploads
 * @param handlers Function for each action
 * @param closeMenus Called before an action starts
 */
function useFileActions(canUploadHere, handlers, closeMenus) {
    /** Whether the account may ever do this. Controls for anything else are hidden. */
    const permitted = (id) => hasPermission(...(FILE_ACTION_PERMISSIONS[id] || []));
    const can = (id) => {
        if (!permitted(id)) return false;
        const items = store.selectedItems;
        return FILE_ACTION_RULES[id]({
            items,
            item: items.length === 1 ? items[0] : null,
            trash: store.isTrashMode,
            busy: store.isLoading,
            canUploadHere: canUploadHere.value
        });
    };
    const run = (id) => {
        closeMenus();
        if (can(id)) handlers[id]();
    };
    return { can, permitted, run };
}
