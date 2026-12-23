/**
 * The file list inside the editor. It reaches every folder and searches all of them, so that
 * another file can be opened while the open ones stay on the screen.
 * @param currentFile Function that returns the file of the active tab
 * @param openFile Function that opens a file in a tab
 * @param focusText Function that gives the focus back to the text
 */
function useEditorFiles(currentFile, openFile, focusText) {
    const { computed, nextTick, reactive, ref } = Vue;
    const state = reactive({ open: false, path: '', query: '', items: [], loading: false, error: '', skipped: [] });
    const input = ref(null);
    let request = 0;
    let timer = null;

    const folderOf = (path) => path.split('/').slice(0, -1).join('/');
    /** Read a folder or, with a query, search all folders. Only the answer to the last request counts. */
    const load = async () => {
        clearTimeout(timer);
        const number = ++request;
        const query = state.query.trim();
        Object.assign(state, { loading: true, error: '', skipped: [] });
        try {
            const result = query
                ? await Api.get('search', { q: query })
                : await Api.get('ls', { path: state.path, showHidden: store.showHidden });
            if (number !== request) return;
            state.items = result.items.filter((item) => item.type === 'dir' || FileTypes.opensAsText(item));
            state.skipped = result.skipped || [];
        } catch (e) {
            if (number === request) Object.assign(state, { items: [], error: e.message });
        } finally {
            if (number === request) state.loading = false;
        }
    };
    const search = () => { clearTimeout(timer); timer = setTimeout(load, 250); };
    const goTo = (path) => {
        Object.assign(state, { path, query: '', items: [] });
        input.value?.focus();
        return load();
    };
    const show = () => {
        state.open = true;
        nextTick(() => input.value?.focus());
        return goTo(folderOf(currentFile()?.path || ''));
    };
    const reset = () => {
        clearTimeout(timer);
        request++;
        Object.assign(state, { open: false, query: '', items: [], loading: false, error: '' });
    };
    const close = () => { reset(); focusText(); };
    const choose = async (item) => {
        if (item.type === 'dir') return goTo(item.path);
        // On a small screen the list covers the text.
        if (window.matchMedia('(max-width: 767.98px)').matches) reset();
        await openFile(item);
    };
    const crumbs = computed(() => {
        const parts = state.path.split('/').filter(Boolean);
        return parts.map((name, index) => {
            const path = parts.slice(0, index + 1).join('/');
            return { path, name: StorageNames.name({ name, path }) };
        });
    });
    /** Where a search result is */
    const place = (item) => StorageNames.path(folderOf(item.path));
    return reactive({ state, input, crumbs, load, search, goTo, show, reset, close, choose, place, toggle: () => (state.open ? close() : show()) });
}
