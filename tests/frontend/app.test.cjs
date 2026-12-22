const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Vue = require('vue');
const { compile } = require('@vue/compiler-dom');

/** Load the scripts of the main view in their real order, up to but not including the start of the app. */
function loadApp({ permissions = ['*'] } = {}) {
    const element = { textContent: '', classList: { toggle() {} } };
    let options;
    const window = {
        innerWidth: 1200, baseUrl: 'https://files.test/', routeBaseUrl: 'https://files.test/', userPermissions: permissions,
        addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), location: { search: '' }
    };
    const context = vm.createContext({
        // Without a mounted component there is nothing to call the lifecycle hooks.
        Vue: { ...Vue, onMounted() {}, createApp: (value) => { options = value; return { mount() {}, component() {} }; } },
        window, baseUrl: window.baseUrl, console, setTimeout, clearTimeout, URL, URLSearchParams, navigator: { platform: 'Linux' },
        document: { title: '', getElementById: () => element, querySelector: () => null, addEventListener() {}, documentElement: { getAttribute: () => 'light', setAttribute() {} } },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        fetch: async () => ({ ok: true, json: async () => ({}) }), bootstrap: {}, Swal: { fire: async () => ({}) }
    });
    const view = fs.readFileSync('app/Views/app.php', 'utf8');
    const own = [...view.matchAll(/assets\/js\/([\w./-]+\.js)\?v/g)].map((match) => match[1])
        .filter((file) => !/(\.min|\.prod|^theme-init|^sheet-gestures|^safe-alerts)\.?.*js$/.test(file));
    for (const file of own) vm.runInContext(fs.readFileSync(`public/assets/js/${file}`, 'utf8'), context, { filename: file });
    return { bindings: options.setup(), store: vm.runInContext('store', context), rules: vm.runInContext('FILE_ACTION_RULES', context) };
}

const file = (name, extra = {}) => ({ name, path: 'Home/' + name, type: 'file', extension: name.split('.').pop(), ...extra });

test('the main view only uses names that the application provides', () => {
    const { bindings } = loadApp();
    const template = fs.readFileSync('app/Views/app_template.php', 'utf8').replace(/<\?(?:php|=)[\s\S]*?\?>/g, '');
    // With prefixed identifiers the compiler marks every name that comes from the component.
    const { code } = compile(template, { mode: 'function', prefixIdentifiers: true });
    const used = new Set([...code.matchAll(/_ctx\.(\w+)/g)].map((match) => match[1]));
    const names = [...used];
    assert.ok(names.length > 60, `found ${names.length} names`);
    assert.deepEqual(names.filter((name) => !(name in bindings)), []);
});

test('every action used in the main view has a rule', () => {
    const { rules } = loadApp();
    const template = fs.readFileSync('app/Views/app_template.php', 'utf8');
    const used = new Set([...template.matchAll(/\b(?:run|can)\('([\w-]+)'\)/g)].map((match) => match[1]));
    assert.ok(used.size > 15);
    assert.deepEqual([...used].filter((id) => !(id in rules)), []);
});

test('actions follow the selection, the storage and the current view', () => {
    const { bindings: { can }, store } = loadApp();
    store.cwd = 'Home';
    store.isLoading = false;
    store.isTrashMode = false;
    const allowed = () => ['download', 'edit', 'rename', 'share', 'history', 'delete', 'extract', 'diff', 'restore', 'new-folder', 'paste'].filter(can);

    store.selectedItems = [];
    assert.deepEqual(allowed(), ['new-folder']);
    store.selectedItems = [file('notes.txt')];
    assert.deepEqual(allowed(), ['download', 'edit', 'rename', 'share', 'history', 'delete', 'new-folder']);
    store.selectedItems = [file('notes.txt', { capabilities: { trash: false, versions: false, share: false } })];
    assert.deepEqual(allowed(), ['download', 'edit', 'rename', 'new-folder']);
    store.selectedItems = [file('photos', { type: 'dir' })];
    assert.deepEqual(allowed(), ['download', 'rename', 'share', 'delete', 'new-folder']);
    store.selectedItems = [file('a.txt'), file('b.zip')];
    assert.deepEqual(allowed(), ['delete', 'diff', 'new-folder']);
    store.isTrashMode = true;
    assert.deepEqual(allowed(), ['restore']);
});

test('menus and the command palette offer the same actions', () => {
    const { bindings, store } = loadApp();
    store.cwd = 'Home';
    store.isLoading = false;
    store.isTrashMode = false;
    store.selectedItems = [file('remote.txt', { capabilities: { trash: false } })];
    const offered = bindings.filteredCommandActions.value.map((command) => command.id);
    assert.equal(offered.includes('delete'), false);
    assert.equal(offered.includes('rename'), true);
});

test('text files are only editable with write permission', () => {
    const { bindings: { can }, store } = loadApp({ permissions: ['read'] });
    store.isTrashMode = false;
    store.selectedItems = [file('notes.txt')];
    assert.equal(can('edit'), false);
});
