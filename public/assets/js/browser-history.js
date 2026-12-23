/**
 * Keeps the folder, page, search and recycle bin in the address, so the browser's Back button
 * works and a folder can be linked: ?path=Home/Projects&page=2, ?q=report, ?view=trash.
 */
/** @param {{isOpen: () => boolean, close: () => void}[]} layers Menus and sheets of the page, the topmost first */
function useBrowserHistory(layers = []) {
    const parse = (search) => {
        const params = new URLSearchParams(search);
        return {
            path: (params.get('path') || '').replace(/^\/+|\/+$/g, ''),
            page: Math.max(1, Number.parseInt(params.get('page'), 10) || 1),
            query: params.get('q') || '',
            scope: params.get('in') === 'folder' ? 'folder' : 'all',
            trash: params.get('view') === 'trash'
        };
    };
    const addressOf = ({ path, page, query, scope, trash }) => {
        const params = new URLSearchParams();
        if (trash) params.set('view', 'trash');
        if (path) params.set('path', path);
        if (query) params.set('q', query);
        if (query && scope === 'folder') params.set('in', 'folder');
        if (!query && page > 1) params.set('page', String(page));
        // Slashes are allowed in a query and keep the address readable.
        const search = params.toString().replaceAll('%2F', '/');
        return window.location.pathname + (search ? '?' + search : '');
    };
    const current = () => window.history.state?.location || parse(window.location.search);

    /** Close what lies above the file list. True when something was open. */
    const closeOverlay = () => {
        // A dialog counts from the moment it starts to open.
        const modals = [...document.querySelectorAll('.modal')].filter((element) => bootstrap.Modal.getInstance(element)?._isShown);
        const drawer = document.querySelector('.offcanvas-lg.show, .offcanvas.show');
        if (Swal.isVisible() && !Swal.isLoading() && !Swal.getPopup()?.classList.contains('swal2-toast')) Swal.close();
        else if (modals.length) {
            const modal = bootstrap.Modal.getInstance(modals.at(-1));
            // Bootstrap ignores hide() until the dialog has finished opening.
            if (modal._isTransitioning || !modals.at(-1).classList.contains('show')) modals.at(-1).addEventListener('shown.bs.modal', () => modal.hide(), { once: true });
            else modal.hide();
        }
        else if (drawer) bootstrap.Offcanvas.getInstance(drawer)?.hide();
        else {
            const layer = layers.find((entry) => entry.isOpen());
            if (!layer) return false;
            layer.close();
        }
        return true;
    };

    // Back would leave the page while something is open above the first folder. A second entry
    // for the same folder takes that step, so Back closes the layer instead.
    let entries = 0;
    const guard = () => {
        if (entries > 0 || !window.history.state?.location) return;
        entries++;
        window.history.pushState(window.history.state, '', window.location.href);
    };

    const start = () => {
        const requested = parse(window.location.search);
        const linked = requested.path || requested.query || requested.trash;
        const first = linked ? requested : { ...requested, path: accountStorage.get('last_path') || '' };
        store.onNavigate = (location) => {
            const previous = window.history.state?.location;
            const address = addressOf(location);
            // Typing refines one search; it must not leave an entry for every letter.
            const refines = Boolean(previous?.query && location.query);
            if (!previous || refines || address === addressOf(previous)) window.history.replaceState({ location }, '', address);
            else { entries++; window.history.pushState({ location }, '', address); }
        };
        window.addEventListener('popstate', () => {
            const shown = { ...store.location() };
            if (closeOverlay()) {
                window.history.pushState({ location: shown }, '', addressOf(shown));
                return;
            }
            store.show(current());
        });
        return store.show(first);
    };
    return { start, guard };
}
