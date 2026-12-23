function useFileSearch(settle) {
    const { ref, nextTick } = Vue;
    const mobileSearchOpen = ref(false);
    let searchTimer = null;
    const focusSearch = () => {
        if (store.isTrashMode) return;
        if (window.matchMedia && window.matchMedia('(max-width: 991.98px)').matches) {
            openMobileSearch();
            return;
        }
        const input = document.getElementById('navbarSearchInput');
        if (input) {
            input.focus();
            input.select();
        }
    };
    const openMobileSearch = () => {
        mobileSearchOpen.value = true;
        nextTick(() => {
            const input = document.getElementById('mobileSearchInput');
            if (input) {
                input.focus();
                input.select();
            }
        });
    };
    const closeMobileSearch = () => { mobileSearchOpen.value = false; settle(); };
    const runSearch = () => {
        if (store.isTrashMode) return;
        if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
        store.performSearch(store.searchQuery.trim());
    };
    const onSearchInput = () => {
        if (store.isTrashMode) return;
        if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
        const query = store.searchQuery.trim();
        if (!query) {
            store.performSearch('');
            return;
        }
        searchTimer = setTimeout(() => {
            searchTimer = null;
            store.performSearch(store.searchQuery.trim());
        }, 250);
    };
    const clearSearch = () => {
        if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
        store.searchQuery = '';
        if (store.isTrashMode) {
            store.loadTrash();
            return;
        }
        store.performSearch('');
    };
    return { mobileSearchOpen, focusSearch, openMobileSearch, closeMobileSearch, runSearch, onSearchInput, clearSearch };
}
