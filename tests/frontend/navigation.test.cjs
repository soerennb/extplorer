const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function page(address, { lastPath = '', total = 1, languages = ['sk-SK'], accountLocale = '' } = {}) {
    const entries = [{ state: null, url: address }];
    let position = 0;
    let onPopstate = null;
    const requests = [];
    const location = { pathname: '/files/', get search() { return new URL(entries[position].url, 'https://x.test').search; } };
    const history = {
        get state() { return entries[position].state; },
        pushState(state, _, url) { entries.splice(position + 1); entries.push({ state: structuredClone(state), url }); position++; },
        replaceState(state, _, url) { entries[position] = { state: structuredClone(state), url }; }
    };
    const window = { accountLocale, innerWidth: 1200, location, history, addEventListener: (name, listener) => { if (name === 'popstate') onPopstate = listener; } };
    const context = vm.createContext({
        window, history, URLSearchParams, console, navigator: { languages },
        document: { querySelectorAll: () => [], querySelector: () => null }, Swal: { isVisible: () => false }, bootstrap: {},
        Vue: { reactive: (value) => value }, localStorage: { getItem: (key) => (key === 'extplorer_last_path:' ? lastPath : null), setItem() {}, removeItem() {} },
        Api: { get: async (endpoint, params) => { requests.push([endpoint, { ...params }]); return { items: [], total }; }, put: async (endpoint, data) => { requests.push([endpoint, { ...data }]); } }
    });
    for (const file of ['store.js', 'browser-history.js', 'i18n.js']) vm.runInContext(fs.readFileSync('public/assets/js/' + file, 'utf8'), context);
    const store = vm.runInContext('store', context);
    return { window, store, requests, i18n: vm.runInContext('i18n', context), start: (layers = []) => vm.runInContext('useBrowserHistory', context)(layers).start(),
        address: () => entries[position].url, count: () => entries.length, back: async () => { position--; onPopstate({}); await new Promise(setImmediate); } };
}

test('Back returns to the previous folder and folders have an address', async () => {
    const app = page('/files/');
    await app.start();
    await app.store.loadPath('Home');
    await app.store.loadPath('Home/Größe & Co');
    assert.equal(app.address(), '/files/?path=Home/Gr%C3%B6%C3%9Fe+%26+Co');
    await app.back();
    assert.equal(app.store.cwd, 'Home');
    await app.back();
    assert.equal(app.store.cwd, '');
});

test('an address opens its folder and page instead of the last folder', async () => {
    const app = page('/files/?path=Home/Projekte&page=3', { lastPath: 'Home/alt', total: 500 });
    await app.start();
    assert.deepEqual([app.store.cwd, app.store.pagination.page, app.count()], ['Home/Projekte', 3, 1]);
    assert.equal(app.requests[0][1].offset, 200);
});

test('reloading keeps the page and moves to the last page when entries are gone', async () => {
    const app = page('/files/?path=Home&page=3', { total: 250 });
    await app.start();
    await app.store.reload();
    assert.equal(app.store.pagination.page, 3);
    const shorter = page('/files/?path=Home&page=3', { total: 200 });
    await shorter.start();
    assert.equal(shorter.store.pagination.page, 2);
});

test('typing a search leaves one history entry and can be limited to the folder', async () => {
    const app = page('/files/?path=Home/Projekte');
    await app.start();
    for (const query of ['k', 'ko', 'kontakte']) { app.store.searchQuery = query; await app.store.performSearch(query); }
    assert.deepEqual([app.count(), app.address()], [2, '/files/?path=Home/Projekte&q=kontakte']);
    await app.store.setSearchScope('folder');
    assert.deepEqual(app.requests.at(-1), ['search', { q: 'kontakte', path: 'Home/Projekte' }]);
    await app.back();
    assert.deepEqual([app.store.cwd, app.store.activeQuery, app.store.searchQuery], ['Home/Projekte', '', '']);
});

test('the interface starts in the language of the browser', () => {
    assert.equal(page('/files/', { languages: ['pl', 'sk-SK', 'en'] }).i18n.preferredLocale(), 'sk');
    assert.equal(page('/files/', { languages: ['pl'] }).i18n.preferredLocale(), 'en');
});

test('the language of the account comes before the one of the browser and is stored there', async () => {
    const app = page('/files/', { languages: ['sk'], accountLocale: 'fr' });
    assert.equal(app.i18n.preferredLocale(), 'fr');
    app.i18n.load = async (locale) => { app.i18n.locale = locale; };
    await app.i18n.setLocale('de');
    assert.deepEqual(app.requests.at(-1), ['profile/locale', { locale: 'de' }]);
    assert.equal(app.i18n.preferredLocale(), 'de');
    app.window.accountLocale = 'xx';
    assert.equal(app.i18n.preferredLocale(), 'sk');
    app.window.remoteSession = true;
    const count = app.requests.length;
    await app.i18n.setLocale('fr');
    assert.equal(app.requests.length, count);
});

test('names of files stay with the account that opened them', () => {
    const saved = new Map([['extplorer_recent_files', '[{"path":"Home/salary.txt"}]'], ['extplorer_bookmarks', '[{"path":"Home/Projects"}]']]);
    const localStorage = { getItem: (key) => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, value), removeItem: (key) => saved.delete(key) };
    const signIn = (username) => {
        const context = vm.createContext({ window: { username, innerWidth: 1200, addEventListener() {} }, localStorage, console, Vue: { reactive: (value) => value } });
        vm.runInContext(fs.readFileSync('public/assets/js/store.js', 'utf8'), context);
        return vm.runInContext('store', context);
    };
    const first = signIn('anna');
    assert.deepEqual([first.recentFiles.length, first.bookmarks.length], [0, 1]);
    first.addToRecent({ path: 'Home/a.txt', type: 'file' });
    const second = signIn('berta');
    assert.deepEqual([second.recentFiles.length, second.bookmarks.length], [0, 0]);
    assert.deepEqual(Array.from(signIn('anna').recentFiles, (entry) => entry.path), ['Home/a.txt']);
});

test('Back closes an open sheet and stays in the folder', async () => {
    const app = page('/files/');
    let open = false;
    await app.start([{ isOpen: () => open, close: () => { open = false; } }]);
    await app.store.loadPath('Home');
    open = true;
    await app.back();
    assert.deepEqual([open, app.store.cwd, app.address()], [false, 'Home', '/files/?path=Home']);
});
