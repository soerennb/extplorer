/**
 * Shortcuts of the file manager. They only work while nothing covers the file list,
 * so a key pressed in a dialog or menu never acts on the files behind it.
 */
function useKeyboardShortcuts({ can, run, files, editor, palette, menu, sheet, openHelp, focusSearch, undo, goUp }) {
    const COVERS = '.modal.show, .swal2-popup:not(.swal2-toast), .dropdown-menu.show, .offcanvas.show, .offcanvas-lg.show';
    const isTextField = (element) => element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName);

    return (e) => {
        const modifier = e.ctrlKey || e.metaKey;
        if (palette.handleKey(e)) return;
        if (menu.handleKey(e)) return;
        if (sheet.isOpen() && e.key === 'Escape') {
            e.preventDefault();
            sheet.close();
            return;
        }
        const alertOpen = Boolean(document.querySelector('.swal2-popup:not(.swal2-toast)'));
        if (modifier && e.key.toLowerCase() === 's' && editor.isOpen()) {
            e.preventDefault();
            if (!alertOpen) editor.save();
            return;
        }
        const covered = palette.isOpen() || sheet.isOpen() || Boolean(document.querySelector(COVERS));
        if (modifier && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (!covered) palette.open();
            return;
        }
        if (covered || isTextField(e.target)) return;

        const plain = !modifier && !e.altKey;
        const start = (id) => { e.preventDefault(); run(id); };
        const letter = modifier && !e.shiftKey && !e.altKey ? e.key.toLowerCase() : '';
        const entry = document.activeElement?.closest?.('#contentArea [data-testid="file-item"]');
        /** Without a selection the keys act on the entry that has the focus, as Enter and the menu key do. */
        const useFocused = () => {
            if (store.selectedItems.length || !entry) return;
            const key = entry.dataset.filePath || entry.dataset.fileName;
            store.selectedItems = files.value.filter((file) => (file.path || file.originalPath || file.name) === key);
        };
        // Single letters can be switched off, because speech input and slips of the finger trigger them.
        const single = plain && store.singleKeys;
        const missing = { Delete: 'delete', F2: 'rename' }[e.key];
        if (missing && !hasPermission(missing)) { e.preventDefault(); AppDialogs.showToast(i18n.t('read_only_here'), 'info'); }
        else if (e.key === 'Delete') { useFocused(); start(store.isTrashMode ? 'delete-permanent' : 'delete'); }
        else if (e.key === 'F2') { useFocused(); start('rename'); }
        else if (single && e.key.toLowerCase() === 'e') {
            if (!entry && e.target !== document.body) return;
            useFocused();
            if (can('edit')) start('edit');
        }
        else if (letter === 'c' || letter === 'x') {
            // Marked text on the page is copied by the browser.
            if (String(window.getSelection?.() ?? '').trim()) return;
            useFocused();
            const id = letter === 'c' ? 'copy' : 'cut';
            if (can(id)) start(id);
        }
        else if (e.altKey && !modifier && e.key === 'ArrowUp') { e.preventDefault(); goUp(); }
        else if (letter === 'v') { if (can('paste')) start('paste'); }
        else if (letter === 'z') { if (undo.available()) { e.preventDefault(); undo.run(); } }
        // File entries handle Enter themselves; on any other control Enter belongs to that control.
        else if (e.key === 'Enter') { if (e.target === document.body && can('open')) start('open'); }
        else if (e.key === 'Escape') store.clearSelection();
        else if (store.singleKeys && e.key === '?') { e.preventDefault(); openHelp(); }
        else if (single && e.key === '/') { e.preventDefault(); focusSearch(); }
        else if (modifier && e.key.toLowerCase() === 'a') { e.preventDefault(); store.selectedItems = [...files.value]; }
    };
}
