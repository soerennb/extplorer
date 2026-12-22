/**
 * Shortcuts of the file manager. They only work while nothing covers the file list,
 * so a key pressed in a dialog or menu never acts on the files behind it.
 */
function useKeyboardShortcuts({ can, run, files, editor, palette, menu, sheet, openHelp, focusSearch }) {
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
        if (e.key === 'Delete') start(store.isTrashMode ? 'delete-permanent' : 'delete');
        else if (e.key === 'F2') start('rename');
        else if (plain && e.key.toLowerCase() === 'e') { if (can('edit')) start('edit'); }
        // File entries handle Enter themselves; on any other control Enter belongs to that control.
        else if (e.key === 'Enter') { if (e.target === document.body && can('open')) start('open'); }
        else if (e.key === 'Escape') store.clearSelection();
        else if (e.key === '?') { e.preventDefault(); openHelp(); }
        else if (plain && e.key === '/') { e.preventDefault(); focusSearch(); }
        else if (modifier && e.key.toLowerCase() === 'a') { e.preventDefault(); store.selectedItems = [...files.value]; }
    };
}
