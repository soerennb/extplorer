/** Rights of the signed-in account. The server checks them again on every request. */
const hasPermission = (...names) => {
    const granted = window.userPermissions || [];
    return granted.includes('*') || names.every((name) => granted.includes(name));
};

const FOLDER_COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'purple', 'pink', 'gray'];

/**
 * What this browser remembers for one account: names of files must not appear for the next person who signs in here.
 */
const accountStorage = {
    key: (name) => 'extplorer_' + name + ':' + (window.username || ''),
    get(name) {
        // Earlier versions kept one entry for everybody. Its owner is unknown, so only bookmarks, which were
        // set on purpose, go to the first account that signs in; the names of opened files are forgotten.
        const shared = localStorage.getItem('extplorer_' + name);
        if (shared !== null) {
            localStorage.removeItem('extplorer_' + name);
            if (name === 'bookmarks' && localStorage.getItem(this.key(name)) === null) localStorage.setItem(this.key(name), shared);
        }
        return localStorage.getItem(this.key(name));
    },
    set: (name, value) => localStorage.setItem(accountStorage.key(name), value),
    list(name) {
        try {
            const value = JSON.parse(this.get(name) || '[]');
            return Array.isArray(value) ? value : [];
        } catch (e) { return []; }
    }
};

const store = Vue.reactive({
    cwd: '',
    files: [],
    capabilities: {},
    selectedItems: [],
    selectionMode: false,
    /** The last change that can be taken back: { message, visible, run }. */
    undoOffer: null,
    /** Places the last search could not look into */
    searchSkipped: [],
    /** Whether the keys E, / and ? work without a modifier. */
    singleKeys: localStorage.getItem('extplorer_single_keys') !== 'false',
    searchQuery: '',
    sortBy: ['name', 'type', 'size', 'mtime'].includes(localStorage.getItem('extplorer_sort_by')) ? localStorage.getItem('extplorer_sort_by') : 'name',
    sortDesc: localStorage.getItem('extplorer_sort_desc') === 'true',
    clipboard: { items: [], mode: null },
    treeFocus: null,
    bookmarks: accountStorage.list('bookmarks'),
    recentFiles: accountStorage.list('recent_files'),
    // Folder colour labels are stored per account; this browser keeps a copy for the first paint.
    folderColors: (() => {
        try {
            const parsed = JSON.parse(localStorage.getItem('extplorer_folder_colors:' + (window.username || '')) || '{}');
            return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
        } catch (e) { return {}; }
    })(),
    showHidden: localStorage.getItem('extplorer_show_hidden') === 'true',
    viewMode: localStorage.getItem('extplorer_view_mode') || 'grid',
    isMobile: window.innerWidth < 992,
    isLoading: false,
    navigationGeneration: 0,
    isDraggingOver: false,
    treeVersion: 0,
    /** Folders that others share with this account, by the name of their storage */
    sharedFolders: {},
    /** State of the upload queue for the bar outside of its dialog. */
    uploadQueue: { active: false, dialogOpen: false, name: '', done: 0, failed: 0, summary: '', total: 0, progress: 0 },
    error: null,
    
    // Trash State
    isTrashMode: false,
    trashItems: [],

    /** The overview of the storages names the shared folders. */
    rememberSharedFolders(entries) {
        this.sharedFolders = Object.fromEntries(entries.filter((entry) => entry.share_id).map((entry) => [entry.path,
            { id: entry.share_id, name: entry.display_name, owner: entry.shared_by, isNew: entry.share_new && this.sharedFolders[entry.path]?.isNew !== false }]));
    },
    /** Opening a shared folder takes away its mark. */
    async noticeSharedFolder(path) {
        const folder = this.sharedFolders[String(path || '').split('/')[0]];
        if (!folder?.isNew) return;
        folder.isNew = false;
        // The mark comes back with the next visit if this fails.
        await Api.post('folder-shares/seen', { id: folder.id }).catch(() => {});
    },

    refreshTree() {
        this.treeVersion++;
    },

    // Called with every place the user goes to; the browser history registers here.
    onNavigate: null,
    // Search whose results are shown, as opposed to the text being typed.
    activeQuery: '',
    searchScope: 'all',
    /** Text about a running change to several entries */
    progress: '',
    /** Why the list on screen could not be updated */
    staleReason: '',
    listedPath: null,

    location() {
        return { path: this.cwd, page: this.pagination.page, query: this.activeQuery, scope: this.searchScope, trash: this.isTrashMode };
    },

    async show({ path = '', page = 1, query = '', scope = 'all', trash = false }) {
        if (trash) {
            this.cwd = path;
            return this.loadTrash();
        }
        if (!query) return this.loadPath(path, page);
        this.cwd = path;
        this.isTrashMode = false;
        this.searchScope = scope;
        this.searchQuery = query;
        return this.performSearch(query);
    },

    async reload() {
        await this.show(this.location());
        this.refreshTree();
    },

    pagination: {
        page: 1,
        pageSize: Number(localStorage.getItem('extplorer_page_size')) || 100,
        total: 0
    },

    toggleViewMode(mode) {
        if (!mode) {
            this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
        } else {
            this.viewMode = mode;
        }
        localStorage.setItem('extplorer_view_mode', this.viewMode);
    },

    toggleHidden() {
        this.showHidden = !this.showHidden;
        localStorage.setItem('extplorer_show_hidden', this.showHidden);
        const loaded = this.isTrashMode ? null : this.show(this.location());
        this.refreshTree();
        return loaded;
    },

    setPageSize(size) {
        const next = Number(size) || this.pagination.pageSize;
        if (next === this.pagination.pageSize) return;
        this.pagination.pageSize = next;
        localStorage.setItem('extplorer_page_size', String(next));
        this.loadPath(this.cwd, 1);
    },
    
    // Trash Actions
    async loadTrash() {
        const generation = ++this.navigationGeneration;
        this.isLoading = true;
        this.error = null;
        this.staleReason = '';
        this.isTrashMode = true;
        this.selectedItems = [];
        this.selectionMode = false;
        this.searchQuery = '';
        this.activeQuery = '';
        this.pagination.page = 1;
        this.onNavigate?.(this.location());
        try {
            const res = await Api.get('trash/list');
            if (generation !== this.navigationGeneration) return;
            this.trashItems = res.items.map(i => ({...i, mtime: i.deletedAt})); // Map deletedAt to mtime for sorting
            this.pagination.total = this.trashItems.length;
        } catch (e) {
            if (generation === this.navigationGeneration) this.error = e.message;
        } finally {
            if (generation === this.navigationGeneration) this.isLoading = false;
        }
    },

    exitTrash() {
        this.isTrashMode = false;
        this.loadPath(this.cwd || '');
    },

    addToRecent(file) {
        if (file.type === 'dir') return;
        // Remove if already exists to move to top
        this.recentFiles = this.recentFiles.filter(f => f.path !== file.path);
        this.recentFiles.unshift(file);
        // Keep only last 10
        if (this.recentFiles.length > 10) this.recentFiles.pop();
        this.saveRecent();
    },

    clearRecent() {
        this.recentFiles = [];
        this.saveRecent();
    },

    saveRecent() {
        accountStorage.set('recent_files', JSON.stringify(this.recentFiles));
    },

    folderColor(path) {
        const color = this.folderColors[String(path || '')];
        return FOLDER_COLORS.includes(color) ? color : '';
    },

    setFolderColor(path, color) {
        const key = String(path || '');
        if (!key) return;
        const next = { ...this.folderColors };
        if (color && FOLDER_COLORS.includes(color)) next[key] = color;
        else delete next[key];
        this.folderColors = next;
        this.saveFolderColors();
    },

    // Direct FTP/SFTP logins have no local account, so their labels and bookmarks stay in this browser.
    syncsWithAccount() {
        return (window.connectionMode || 'local') === 'local';
    },

    async loadFolderColors() {
        if (!this.syncsWithAccount()) return;
        const local = Object.fromEntries(Object.entries(this.folderColors).filter(([, color]) => FOLDER_COLORS.includes(color)));
        let result = await Api.get('profile/folder-labels');
        if (!result.stored && Object.keys(local).length > 0) result = await Api.put('profile/folder-labels', { labels: local });
        this.folderColors = result.labels || {};
        this.saveFolderColors();
    },

    async updateFolderColor(path, color) {
        const previous = this.folderColor(path);
        this.setFolderColor(path, color);
        if (!this.syncsWithAccount()) return;
        try {
            await Api.put('profile/folder-labels', { labels: { [String(path)]: color || null } });
        } catch (error) {
            this.setFolderColor(path, previous);
            throw error;
        }
    },

    removeRecent(path) {
        this.recentFiles = this.recentFiles.filter((file) => file.path !== path);
        this.saveRecent();
    },

    /** What this browser remembers about an entry follows it to its new place. */
    followMove(from, to) {
        this.moveFolderColors(from, to);
        const follow = (entry) => {
            if (entry.path !== from && !entry.path.startsWith(from + '/')) return entry;
            const path = to + entry.path.slice(from.length);
            const name = path.split('/').pop();
            return { ...entry, path, name, ...(entry.type === 'dir' ? {} : { extension: name.includes('.') ? name.split('.').pop() : '' }) };
        };
        this.bookmarks = this.bookmarks.map(follow);
        this.saveBookmarks();
        this.recentFiles = this.recentFiles.map(follow);
        this.saveRecent();
    },

    // Mirrors the server, which moves the stored labels itself when a folder (or one of its ancestors) moves.
    moveFolderColors(from, to) {
        const source = String(from || '');
        const target = String(to || '');
        if (!source || !target || source === target) return;
        let changed = false;
        const next = {};
        for (const [path, color] of Object.entries(this.folderColors)) {
            if (path === source || path.startsWith(source + '/')) {
                next[target + path.slice(source.length)] = color;
                changed = true;
            } else if (!(path in next)) {
                next[path] = color;
            }
        }
        if (!changed) return;
        this.folderColors = next;
        this.saveFolderColors();
    },

    saveFolderColors() {
        try {
            localStorage.setItem('extplorer_folder_colors:' + (window.username || ''), JSON.stringify(this.folderColors));
        } catch (e) { /* storage full or disabled: keep the in-memory labels */ }
    },

    saveBookmarks() {
        accountStorage.set('bookmarks', JSON.stringify(this.bookmarks));
    },

    addBookmark(file) {
        if (!file || typeof file.path === 'undefined') return;
        const entry = {
            name: file.name || file.path || '/',
            path: file.path || '',
            type: file.type || 'dir',
            mime: file.mime || (file.type === 'dir' ? 'directory' : '')
        };
        this.bookmarks = this.bookmarks.filter((item) => item.path !== entry.path);
        this.bookmarks.unshift(entry);
        const dropped = this.bookmarks.splice(20);
        this.saveBookmarks();
        return this.storeBookmarks({ ...Object.fromEntries(dropped.map((item) => [item.path, null])), [entry.path]: entry.type === 'dir' ? 'dir' : 'file' });
    },

    removeBookmark(path) {
        this.bookmarks = this.bookmarks.filter((item) => item.path !== path);
        this.saveBookmarks();
        return this.storeBookmarks({ [path]: null });
    },

    /** Bookmarks belong to the account; this browser keeps a copy for the first paint and for direct remote logins. */
    async loadBookmarks() {
        if (!this.syncsWithAccount()) return;
        let result = await Api.get('profile/bookmarks');
        const local = this.bookmarks.filter((item) => item.path);
        if (!result.stored && local.length) {
            result = await Api.put('profile/bookmarks', { bookmarks: Object.fromEntries([...local].reverse().map((item) => [item.path, item.type === 'dir' ? 'dir' : 'file'])) });
        }
        this.applyBookmarks(result.items);
    },

    applyBookmarks(items) {
        // The start level has no path of its own on the server.
        const root = this.bookmarks.filter((item) => !item.path);
        this.bookmarks = [...root, ...items.map(({ path, type }) => {
            const name = path.split('/').pop();
            return { name, path, type, mime: type === 'dir' ? 'directory' : '', ...(type === 'dir' ? {} : { extension: name.includes('.') ? name.split('.').pop() : '' }) };
        })];
        this.saveBookmarks();
    },

    async storeBookmarks(changes) {
        delete changes[''];
        if (!this.syncsWithAccount() || !Object.keys(changes).length) return;
        const { items } = await Api.put('profile/bookmarks', { bookmarks: changes });
        this.applyBookmarks(items);
    },

    toggleBookmark(file) {
        if (!file || typeof file.path === 'undefined') return;
        if (this.isBookmarked(file)) {
            return this.removeBookmark(file.path);
        }
        return this.addBookmark(file);
    },

    isBookmarked(file) {
        return Boolean(file && this.bookmarks.some((item) => item.path === file.path));
    },

    setSingleKeys(enabled) {
        this.singleKeys = enabled;
        localStorage.setItem('extplorer_single_keys', String(enabled));
    },

    /** @param {string} [locate] Name of an entry; its page is shown instead of `page`. */
    async loadPath(path, page = 1, locate = '') {
        const generation = ++this.navigationGeneration;
        this.isLoading = true;
        this.cwd = path;
        this.isTrashMode = false; // Always exit trash mode when navigating
        this.error = null;
        this.staleReason = '';
        this.selectedItems = []; // Clear selection on navigate
        this.selectionMode = false;
        this.searchQuery = ''; // Clear search query when navigating
        this.activeQuery = '';
        this.pagination.page = page;
        this.onNavigate?.(this.location());

        try {
            const offset = (page - 1) * this.pagination.pageSize;
            const res = await Api.get('ls', { 
                path, 
                showHidden: this.showHidden,
                limit: this.pagination.pageSize,
                offset: offset,
                sortBy: this.sortBy,
                sortDesc: this.sortDesc,
                ...(locate ? { locate } : {})
            });
            
            if (generation !== this.navigationGeneration) return;
            if (locate && res.offset > 0) {
                page = Math.floor(res.offset / this.pagination.pageSize) + 1;
                this.pagination.page = page;
                this.onNavigate?.(this.location());
            }
            this.capabilities = res.capabilities || {};
            const items = res.items;
            this.pagination.total = res.total;
            // The last entry of the last page may be gone.
            const lastPage = Math.max(1, Math.ceil(res.total / this.pagination.pageSize));
            if (page > lastPage) return this.loadPath(path, lastPage);
            this.files = items;
            if (!path && res.total === items.length) this.rememberSharedFolders(items);
            this.listedPath = path;
            
            // Persist Last Path
            accountStorage.set('last_path', path);
        } catch (e) {
            if (generation === this.navigationGeneration) {
                // Without a connection the list of this folder is still the best answer.
                if (e.offline && this.listedPath === path) this.staleReason = e.message;
                else this.error = e.message;
            }
            console.error(e);
        } finally {
            if (generation === this.navigationGeneration) this.isLoading = false;
        }
    },

    async performSearch(query) {
        if (this.isTrashMode) {
            this.searchQuery = '';
            return this.loadTrash();
        }
        const generation = ++this.navigationGeneration;
        if (!query) {
            return this.loadPath(this.cwd);
        }
        this.isLoading = true;
        this.error = null;
        this.staleReason = '';
        this.selectedItems = [];
        this.selectionMode = false;
        this.activeQuery = query;
        this.searchSkipped = [];
        this.pagination.page = 1;
        this.onNavigate?.(this.location());
        try {
            const res = await Api.get('search', { q: query, ...(this.searchScope === 'folder' && this.cwd ? { path: this.cwd } : {}) });
            if (generation !== this.navigationGeneration) return;
            this.files = res.items;
            this.listedPath = null;
            this.searchSkipped = res.skipped || [];
            this.pagination.total = res.total;
        } catch (e) {
            if (generation === this.navigationGeneration) this.error = e.message;
        } finally {
            if (generation === this.navigationGeneration) this.isLoading = false;
        }
    },

    /** Search everywhere or only below the open folder. */
    setSearchScope(scope) {
        if (scope === this.searchScope) return;
        this.searchScope = scope;
        if (this.activeQuery) return this.performSearch(this.activeQuery);
    },

    itemKey(file) {
        return String(file?.path ?? file?.originalPath ?? file?.name ?? '');
    },

    toggleSelectionMode() {
        this.selectionMode = !this.selectionMode;
    },

    toggleSelection(file) {
        const key = this.itemKey(file);
        const index = this.selectedItems.findIndex(f => this.itemKey(f) === key);
        if (index === -1) {
            this.selectedItems.push(file);
        } else {
            this.selectedItems.splice(index, 1);
        }
    },

    selectRange(anchor, target, items = []) {
        if (!Array.isArray(items) || items.length === 0) {
            this.selectedItems = target ? [target] : [];
            return;
        }
        const anchorKey = this.itemKey(anchor);
        const targetKey = this.itemKey(target);
        const anchorIndex = items.findIndex((item) => this.itemKey(item) === anchorKey);
        const targetIndex = items.findIndex((item) => this.itemKey(item) === targetKey);
        if (anchorIndex < 0 || targetIndex < 0) {
            this.selectedItems = target ? [target] : [];
            return;
        }
        const start = Math.min(anchorIndex, targetIndex);
        const end = Math.max(anchorIndex, targetIndex);
        this.selectedItems = items.slice(start, end + 1);
    },

    isSelected(file) {
        const key = this.itemKey(file);
        return this.selectedItems.some(f => this.itemKey(f) === key);
    },

    clearSelection() {
        this.selectedItems = [];
    },

    /** Add the entries on the other pages of the folder to the selection. */
    async selectAllPages() {
        const generation = this.navigationGeneration;
        const res = await Api.get('ls', { path: this.cwd, showHidden: this.showHidden, sortBy: this.sortBy, sortDesc: this.sortDesc });
        if (generation === this.navigationGeneration) this.selectedItems = res.items;
    }
});

// Global resize listener
window.addEventListener('resize', () => {
    store.isMobile = window.innerWidth < 992;
});
