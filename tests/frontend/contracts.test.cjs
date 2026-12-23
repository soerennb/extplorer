const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(file, name, overrides = {}) {
    const context = vm.createContext({
        Vue: { reactive: (value) => value },
        window: { innerWidth: 1200, addEventListener() {} },
        localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
        i18n: { t: (key) => key }, console, TextEncoder, ...overrides
    });
    const shared = file.includes('/Admin') ? ['password-rules.js', 'admin-shared.js'] : [];
    for (const script of [...shared, file]) vm.runInContext(fs.readFileSync(`public/assets/js/${script}`, 'utf8'), context);
    const value = vm.runInContext(name, context);
    if (value.mixins) value.methods = Object.assign({}, ...value.mixins.map((mixin) => mixin.methods), value.methods);
    return value;
}

test('latest navigation owns files and loading even when an older response arrives last', async () => {
    const pending = [];
    const store = load('store.js', 'store', { Api: { get: () => new Promise((resolve) => pending.push(resolve)) } });
    const old = store.loadPath('Home/old');
    const current = store.loadPath('Home/current');
    pending[0]({ items: [{ name: 'old' }], total: 1 });
    await old;
    assert.equal(store.isLoading, true);
    pending[1]({ items: [{ name: 'current' }], total: 1 });
    await current;
    assert.equal(store.cwd, 'Home/current');
    assert.equal(store.files[0].name, 'current');
    assert.equal(store.isLoading, false);
});

test('selection is keyed by path when basenames collide', () => {
    const store = load('store.js', 'store');
    const first = { name: 'report.txt', path: 'Home/alpha/report.txt' };
    const second = { name: 'report.txt', path: 'Home/beta/report.txt' };
    store.selectedItems = [];
    store.toggleSelection(first);
    assert.equal(store.isSelected(first), true);
    assert.equal(store.isSelected(second), false);
    store.toggleSelection(second);
    assert.equal(store.selectedItems.length, 2);
    store.toggleSelection(first);
    assert.deepEqual(store.selectedItems, [second]);
});

test('folder colour labels follow renames and moves, including subfolders', () => {
    const saved = {};
    const localStorage = { getItem: (key) => saved[key] ?? null, setItem: (key, value) => { saved[key] = value; }, removeItem() {} };
    const store = load('store.js', 'store', { localStorage, window: { innerWidth: 1280, username: 'alice', addEventListener() {} } });
    store.setFolderColor('Home/Projects', 'teal');
    store.setFolderColor('Home/Projects/2026', 'red');
    store.setFolderColor('Home/Projects-old', 'gray');
    store.setFolderColor('Home/Other', 'not-a-colour');
    assert.equal(store.folderColor('Home/Other'), '');
    store.moveFolderColors('Home/Projects', 'Archive/Projects');
    assert.equal(store.folderColor('Archive/Projects'), 'teal');
    assert.equal(store.folderColor('Archive/Projects/2026'), 'red');
    assert.equal(store.folderColor('Home/Projects'), '');
    assert.equal(store.folderColor('Home/Projects-old'), 'gray');
    assert.equal(saved['extplorer_folder_colors:alice'], JSON.stringify(store.folderColors));
    store.setFolderColor('Archive/Projects', '');
    assert.equal(store.folderColor('Archive/Projects'), '');
});

test('folder colours move to the account once and a failed change is reverted', async () => {
    const saved = { 'extplorer_folder_colors:alice': JSON.stringify({ 'Home/A': 'teal', 'Home/B': 'bogus' }) };
    const localStorage = { getItem: (key) => saved[key] ?? null, setItem: (key, value) => { saved[key] = value; }, removeItem() {} };
    const sent = [];
    let server = { stored: false, labels: {} };
    let offline = false;
    const Api = { get: async () => server, put: async (_, payload) => {
        if (offline) throw new Error('offline');
        sent.push(JSON.parse(JSON.stringify(payload)));
        return server = { stored: true, labels: { ...payload.labels } };
    } };
    const window = { innerWidth: 1280, username: 'alice', connectionMode: 'local', addEventListener() {} };
    const store = load('store.js', 'store', { localStorage, window, Api });
    await store.loadFolderColors();
    assert.deepEqual(sent, [{ labels: { 'Home/A': 'teal' } }]);
    server = { stored: true, labels: { 'Home/C': 'red' } };
    await store.loadFolderColors();
    assert.equal(sent.length, 1);
    assert.equal(store.folderColor('Home/A'), '');
    assert.equal(store.folderColor('Home/C'), 'red');
    offline = true;
    await assert.rejects(store.updateFolderColor('Home/C', 'pink'), /offline/);
    assert.equal(store.folderColor('Home/C'), 'red');
});

test('navigation after search discards the stale search result', async () => {
    const pending = [];
    const store = load('store.js', 'store', { Api: { get: () => new Promise((resolve) => pending.push(resolve)) } });
    const search = store.performSearch('old');
    const navigation = store.loadPath('Home');
    pending[1]({ items: [{ name: 'current' }], total: 1 }); await navigation;
    pending[0]({ items: [{ name: 'old-search' }], total: 1 }); await search;
    assert.equal(store.files[0].name, 'current');
});

for (const name of ['AdminUsers']) {
    test(`${name} omits an unchanged password and sends a deliberate replacement`, async () => {
        const sent = [];
        const component = load(`components/${name}.js`, name, { Api: { put: async (_, payload) => sent.push(payload) } });
        const context = { ...component.methods, editingUser: { username: 'alice', password: '', role: 'user' },
            isNew: false, loadUsers: async () => {}, loadEffectivePermissions() {}, toastSuccess() {}, toastError() {} };
        await context.saveUser();
        assert.equal(Object.hasOwn(sent[0], 'password'), false);
        context.editingUser = { username: 'alice', password: 'replacement-password', role: 'user' };
        await context.saveUser();
        assert.equal(sent[1].password, 'replacement-password');
    });
}


test('the compiled quick administration overview renders without the removed mode', async () => {
    const Vue = require('vue');
    const { renderToString } = require('@vue/server-renderer');
    const component = load('compiled/components/UserAdmin.js', 'UserAdmin', {
        Vue, Api: { route: (path) => 'https://example.test/' + path }
    });
    const app = Vue.createSSRApp(component);
    app.config.warnHandler = () => {};
    const html = await renderToString(app);
    assert.match(html, /Recent activity/);
    assert.match(html, /https:\/\/example.test\/admin#users/);
});


test('a reload during navigation refreshes the requested destination', async () => {
    const pending = [];
    const paths = [];
    const store = load('store.js', 'store', { Api: { get: (_, params) => {
        paths.push(params.path);
        return new Promise((resolve) => pending.push(resolve));
    } } });
    store.cwd = 'Home/previous';
    const navigation = store.loadPath('Home/current');
    assert.equal(store.cwd, 'Home/current');
    const reload = store.reload();
    assert.deepEqual(paths, ['Home/current', 'Home/current']);
    pending[0]({ items: [{ name: 'stale' }], total: 1 }); await navigation;
    assert.equal(store.isLoading, true);
    pending[1]({ items: [{ name: 'fresh' }], total: 1 }); await reload;
    assert.equal(store.files[0].name, 'fresh');
    assert.equal(store.cwd, 'Home/current');
});


test('settings writes omit operator-only paths and computed readiness fields', () => {
    const component = load('components/AdminSettings.js', 'AdminSettings');
    const payload = component.methods.editableSettings.call({ settings: {
        smtp_host: 'saved.example.test', smtp_port: 587, sendmail_path: '/tmp/program',
        email_delivery_ready: true, email_delivery_verified_fingerprint: 'forged',
        remote_endpoint_allowlist_text: 'sftp://example.test:22'
    } });
    assert.equal(payload.smtp_host, 'saved.example.test');
    assert.equal(payload.smtp_port, 587);
    assert.equal(payload.remote_endpoint_allowlist_text, 'sftp://example.test:22');
    assert.equal(Object.hasOwn(payload, 'sendmail_path'), false);
    assert.equal(Object.hasOwn(payload, 'email_delivery_ready'), false);
    assert.equal(Object.hasOwn(payload, 'email_delivery_verified_fingerprint'), false);
});

test('admin settings translations forward interpolation parameters', () => {
    const seen = [];
    const component = load('components/AdminSettings.js', 'AdminSettings', {
        i18n: {
            t: (key, params) => {
                seen.push([key, params]);
                return key === 'upload_php_limit_warning' ? `Server ${params.php} / ${params.configured}` : key;
            }
        }
    });
    const value = component.methods.t('upload_php_limit_warning', 'fallback', { php: '2M', configured: '100 MB' });
    assert.equal(value, 'Server 2M / 100 MB');
    assert.deepEqual(seen[0], ['upload_php_limit_warning', { php: '2M', configured: '100 MB' }]);
});

test('a cancelled identity check is silent and other failures are reported', () => {
    const shown = [];
    const { methods } = load('components/AdminUsers.js', 'AdminUsers', { window: {} });
    const context = { error: null, toastError: (text) => shown.push(text) };
    methods.reportFailure.call(context, Object.assign(new Error('Cancelled'), { cancelled: true }), 'Not saved');
    assert.deepEqual([shown.length, context.error], [0, null]);
    methods.reportFailure.call(context, new Error('Reason'), 'Not saved');
    assert.deepEqual([...shown, context.error], ['Not saved', 'Reason']);
});

test('mail checks send only a recipient or an empty body', async () => {
    const requests = [];
    const component = load('components/AdminSettings.js', 'AdminSettings', {
        i18n: { locale: 'en', t: (key) => key },
        Api: { post: async (route, payload) => { requests.push([route, payload]); return {}; } }
    });
    const context = { ...component.methods, settings: { smtp_host: 'unsaved.example.test', smtp_pass: '********' },
        promptForEmail: async () => 'recipient@example.test', toastSuccess() {}, toastError() {}, setEmailValidation() {}, clearEmailValidation() {} };
    await context.testEmail();
    await context.validateEmailSettings();
    assert.equal(JSON.stringify(requests), JSON.stringify([
        ['settings/test-email', { email: 'recipient@example.test', locale: 'en' }], ['settings/validate-email', {}]
    ]));
});

for (const [permissions, expected] of [
    [['admin_settings'], ['settings']],
    [['admin_users'], ['users', 'groups', 'roles', 'shares', 'logs', 'system']],
    [['*'], ['users', 'groups', 'roles', 'shares', 'logs', 'settings', 'system']]
]) {
    test(`administration navigation respects ${permissions}`, () => {
        const location = { hash: '' };
        const component = load('components/AdminApp.js', 'AdminApp', {
            window: { userPermissions: permissions, location }, Api: { route: (value) => value }
        });
        const data = component.data();
        assert.equal(JSON.stringify(data.navItems.map((item) => item.section)), JSON.stringify(expected));
        assert.equal(data.activeSection, expected[0]);
        // The address chooses the first section, but only one the account may open.
        location.hash = '#settings/mounts';
        assert.equal(component.data().activeSection, expected.includes('settings') ? 'settings' : expected[0]);
        location.hash = '#logs';
        assert.equal(component.data().activeSection, expected.includes('logs') ? 'logs' : expected[0]);
    });
}

test('opening the console adds no step to the history of the browser', async () => {
    const steps = [];
    const window = { userPermissions: ['*'], innerWidth: 1200, location: { hash: '' }, history: { state: null, replaceState: (state, title, hash) => { steps.push(hash); window.location.hash = hash; } } };
    const component = load('components/AdminApp.js', 'AdminApp', { window, Api: { route: (value) => value } });
    const view = { ...component.data(), ...component.methods, confirmDiscard: async () => true };
    await view.applyHash();
    assert.deepEqual(steps, ['#users']);
    await view.navigate('groups');
    assert.deepEqual(steps, ['#users']);
    assert.equal(window.location.hash, '#groups');
});

test('bookmarks belong to the account and an earlier list moves there once', async () => {
    const saved = { 'extplorer_bookmarks:alice': JSON.stringify([{ name: 'New', path: 'Home/New', type: 'dir' }, { name: 'a.txt', path: 'Home/a.txt', type: 'file' }]) };
    const localStorage = { getItem: (key) => saved[key] ?? null, setItem: (key, value) => { saved[key] = value; }, removeItem() {} };
    const sent = [];
    let items = [];
    let stored = false;
    const Api = { get: async () => ({ stored, items }), put: async (_, { bookmarks }) => {
        sent.push(JSON.parse(JSON.stringify(bookmarks)));
        stored = true;
        for (const [path, type] of Object.entries(bookmarks)) {
            items = items.filter((item) => item.path !== path);
            if (type) items.unshift({ path, type });
        }
        return { stored, items };
    } };
    const store = load('store.js', 'store', { localStorage, Api, window: { innerWidth: 1280, username: 'alice', connectionMode: 'local', addEventListener() {} } });
    const paths = () => Array.from(store.bookmarks, (item) => item.path);
    await store.loadBookmarks();
    assert.deepEqual(sent, [{ 'Home/a.txt': 'file', 'Home/New': 'dir' }]);
    assert.deepEqual(paths(), ['Home/New', 'Home/a.txt']);
    items = [{ path: 'Home/Other', type: 'dir' }];
    await store.loadBookmarks();
    assert.deepEqual(paths(), ['Home/Other']);
    await store.toggleBookmark({ name: 'b.txt', path: 'Home/b.txt', type: 'file' });
    assert.deepEqual(paths(), ['Home/b.txt', 'Home/Other']);
    await store.toggleBookmark({ path: 'Home/Other' });
    assert.deepEqual(sent.slice(1), [{ 'Home/b.txt': 'file' }, { 'Home/Other': null }]);
});

test('range selection covers the anchor-to-target span and selection mode toggles', () => {
    const store = load('store.js', 'store');
    const items = [
        { name: 'a.txt', path: 'Home/a.txt' },
        { name: 'b.txt', path: 'Home/b.txt' },
        { name: 'c.txt', path: 'Home/c.txt' }
    ];
    store.selectionMode = false;
    store.toggleSelectionMode();
    assert.equal(store.selectionMode, true);
    store.selectRange(items[0], items[2], items);
    assert.deepEqual(store.selectedItems, items);
    store.selectRange(items[2], items[1], items);
    assert.deepEqual(store.selectedItems, [items[1], items[2]]);
    store.toggleSelectionMode();
    assert.equal(store.selectionMode, false);
});

test('admin add user requires an explicit home directory and validates inline', async () => {
    const sent = [];
    let focused = null;
    const component = load('components/AdminUsers.js', 'AdminUsers', {
        Api: { post: async (route, payload) => { sent.push([route, payload]); return { status: 'success' }; } },
        document: { getElementById: (id) => ({ focus: () => { focused = id; } }) }
    });
    const context = {
        ...component.methods,
        isNew: true,
        isSavingUser: false,
        formError: null,
        fieldErrors: { username: '', password: '', home_dir: '' },
        editingUser: null,
        savedForm: '',
        rolesList: {},
        $options: component,
        $el: { querySelector: () => null },
        $nextTick: (fn) => fn(),
        loadUsers: async () => {},
        toastSuccess() {},
        toastError() {}
    };
    await context.showAddForm();
    assert.equal(context.editingUser.home_dir, '');
    context.editingUser = { username: 'alice', password: 'short', home_dir: '', groups: [], role: 'user' };
    await context.saveUser();
    assert.equal(sent.length, 0);
    assert.match(context.fieldErrors.password, /at least 12/);
    assert.match(context.fieldErrors.home_dir, /required/i);
    assert.equal(focused, 'adminUserPassword');
    context.editingUser.password = 'x'.repeat(16);
    context.editingUser.home_dir = 'Home/alice';
    await context.saveUser();
    assert.equal(sent.length, 1);
    assert.equal(sent[0][1].home_dir, 'Home/alice');
});

test('audit log export fetches every matching page before downloading', async () => {
    const pages = [];
    const all = Array.from({ length: 250 }, (_, index) => ({
        timestamp: 1700000000 + index, user: 'admin', action: 'Test', path: `item-${index}`, ip: '127.0.0.1'
    }));
    const component = load('components/AdminLogs.js', 'AdminLogs', {
        Api: {
            get: async (route, params) => {
                pages.push(params.page);
                const start = (params.page - 1) * params.pageSize;
                const items = all.slice(start, start + params.pageSize);
                return { items, total: all.length, totalPages: Math.ceil(all.length / params.pageSize) };
            }
        }
    });
    let downloaded = null;
    const context = {
        ...component.methods,
        logFilters: { user: '', action: '', path_contains: '', date_from: '', date_to: '' },
        logsMeta: { total: 250 },
        exportingLogs: false,
        error: null,
        downloadBlob: (content, filename) => { downloaded = { content, filename }; },
        toastSuccess() {}
    };
    const fetched = await context.fetchAllFilteredLogs();
    assert.equal(fetched.length, 250);
    assert.deepEqual(pages, [1, 2]);
    downloaded = null;
    await context.exportLogs('json');
    assert.ok(downloaded.filename.endsWith('.json'));
    assert.equal(JSON.parse(downloaded.content).length, 250);
});

test('settings changed while the system information loads can still be saved', async () => {
    let finishSystem;
    const component = load('compiled/components/AdminSettings.js', 'AdminSettings', { Vue: require('vue'), Api: {
        get: (route) => route === 'settings'
            ? Promise.resolve({ email_protocol: 'smtp', remote_endpoint_allowlist: [{ protocol: 'sftp', host: 'files.example.com', port: 22 }] })
            : new Promise((resolve) => { finishSystem = resolve; })
    } });
    const form = { ...component.data(), ...component.methods, clearEmailValidation() {} };
    Object.defineProperty(form, 'settingsDirty', { get() { return component.computed.settingsDirty.call(form); } });

    const loading = form.loadSettings();
    await new Promise(setImmediate);
    assert.equal(form.settings.remote_endpoint_allowlist_text, 'sftp://files.example.com:22');
    assert.equal(form.settingsDirty, false);
    form.settings.remote_endpoint_allowlist_text = '';
    finishSystem({ php: '8.5' });
    await loading;
    assert.equal(form.settingsDirty, true);
    assert.equal(form.systemInfo.php, '8.5');
});
