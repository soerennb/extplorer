/**
 * Keeps the keyboard focus on the page when the element that had it disappears, for example
 * after opening a folder, deleting an entry or closing a dialog. Also tells screen readers what is shown.
 * @param summary Function that returns the text for the list that was just loaded
 */
function useFocusKeeper(summary) {
    const { nextTick, onMounted, ref, watch } = Vue;
    const announcement = ref('');
    let note = '';
    let last = null;
    let used = false;
    /** Button of the menu that was used last; its entries are gone once the menu is closed. */
    let menuButton = null;
    const items = () => [...document.querySelectorAll('#contentArea [data-testid="file-item"]')];
    const keyOf = (element) => element.dataset.filePath || element.dataset.fileName || '';
    const isLost = () => !document.activeElement || document.activeElement === document.body;
    const isUsable = (element) => element && document.contains(element) && element.getClientRects().length > 0 && !element.disabled;

    /** Focus the entry used last, its neighbour if it is gone, or the first entry of another folder. */
    const focusList = () => {
        const entries = items();
        const sameFolder = last?.cwd === store.cwd;
        const known = entries.find((element) => keyOf(element) === last?.key)
            // One level up: the folder that was left.
            || (last && !sameFolder && entries.find((element) => (last.cwd + '/').startsWith(keyOf(element) + '/')))
            || (sameFolder && entries[Math.min(last.index, entries.length - 1)])
            || entries[0]
            || document.querySelector('#contentArea h1');
        known?.focus();
    };
    const keep = () => {
        if (!used || !isLost()) return;
        if (isUsable(menuButton)) menuButton.focus();
        else focusList();
    };
    const settle = () => {
        nextTick(keep);
        // Confirmation dialogs give the focus back only after their closing animation.
        setTimeout(keep, 300);
    };
    const announce = (text) => {
        announcement.value = text;
        // While a folder is loading, its summary would replace the text. Later loads have nothing to do with it.
        if (store.isLoading) note = text;
    };

    watch(() => store.isLoading, (loading) => {
        if (loading) return;
        settle();
        if (!store.error) announcement.value = [note, summary()].filter(Boolean).join('. ');
        note = '';
    });

    onMounted(() => {
        document.addEventListener('focusin', (event) => {
            used = true;
            const menu = event.target.closest?.('.dropdown-menu');
            // Dialogs that open from a menu do not change where to return to.
            if (menu || event.target.closest?.('#contentArea, .app-navbar, .app-toolbar, .sidebar')) {
                menuButton = menu?.parentElement.querySelector('[data-bs-toggle="dropdown"]') || null;
            }
            const element = event.target.closest?.('#contentArea [data-testid="file-item"]');
            if (element) last = { key: keyOf(element), index: items().indexOf(element), cwd: store.cwd };
        });
        const openers = new WeakMap();
        document.addEventListener('show.bs.modal', (event) => openers.set(event.target, event.relatedTarget || document.activeElement));
        document.addEventListener('hidden.bs.modal', (event) => setTimeout(() => {
            if (!isLost() || document.querySelector('.modal.show')) return;
            const opener = openers.get(event.target);
            if (opener !== document.body && isUsable(opener)) opener.focus();
            else keep();
        }));
    });
    return { announcement, announce, focusList, settle };
}
