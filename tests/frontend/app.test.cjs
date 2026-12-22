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
        document: { title: '', getElementById: () => element, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, documentElement: { getAttribute: () => 'light', setAttribute() {} } },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        fetch: async () => ({ ok: true, json: async () => ({}) }), bootstrap: { Offcanvas: { getInstance: () => null } }, Swal: { fire: async () => ({}) }
    });
    const view = fs.readFileSync('app/Views/app.php', 'utf8');
    const own = [...view.matchAll(/assets\/js\/([\w./-]+\.js)\?v/g)].map((match) => match[1])
        .filter((file) => !/(\.min|\.prod|^theme-init|^sheet-gestures|^safe-alerts)\.?.*js$/.test(file));
    for (const file of own) vm.runInContext(fs.readFileSync(`public/assets/js/${file}`, 'utf8'), context, { filename: file });
    return {
        bindings: options.setup(), store: vm.runInContext('store', context), rules: vm.runInContext('FILE_ACTION_RULES', context),
        Api: vm.runInContext('Api', context), Swal: context.Swal, context
    };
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
    assert.deepEqual(allowed(), ['download', 'delete', 'diff', 'new-folder']);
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

test('a read-only account is offered reading actions only', () => {
    const { bindings: { can, permitted, filteredCommandActions }, store } = loadApp({ permissions: ['read'] });
    store.cwd = 'Home';
    store.isLoading = false;
    store.isTrashMode = false;
    store.clipboard = { mode: 'copy', items: [file('x.txt')] };
    store.selectedItems = [file('notes.zip')];
    const ids = ['open', 'upload', 'new-folder', 'paste', 'download', 'edit', 'rename', 'share', 'history', 'copy', 'cut', 'perms', 'delete', 'properties', 'archive', 'extract'];
    assert.deepEqual(ids.filter(can), ['open', 'download', 'share', 'history', 'properties']);
    assert.equal(permitted('upload'), false);
    assert.equal(filteredCommandActions.value.some((command) => ['upload', 'delete', 'rename'].includes(command.id)), false);
});

test('the command palette finds commands by the start of several words and by their id', () => {
    const { bindings, store } = loadApp();
    store.isLoading = false;
    store.cwd = 'Home';
    store.selectedItems = [file('a.txt'), file('b.txt')];
    const found = (query) => {
        bindings.commandPaletteQuery.value = query;
        return [...bindings.filteredCommandActions.value].map((command) => command.id).join();
    };
    assert.equal(found('archive'), 'archive');
    assert.ok(found('trash').includes('trash'));
    assert.equal(found('no such command'), '');
});

test('folders cannot be created in the storage overview', () => {
    const { bindings: { can }, store } = loadApp();
    store.isLoading = false;
    store.cwd = '';
    assert.equal(can('new-folder'), false);
});

/** A server on which every listed path exists. Records the changes it was asked for. */
function withServer(app, existing, answers) {
    const requests = [];
    const dialogs = [];
    app.Api.get = async () => ({ items: [], total: 0 });
    app.Api.post = async (endpoint, data) => {
        requests.push([endpoint, data.from ?? data.id ?? data.path, data.to, data.conflict].filter((value) => value !== undefined).join(' '));
        if (data.conflict === 'fail' && existing.includes(data.to)) throw Object.assign(new Error('exists'), { code: 'target_exists' });
        return data.conflict === 'replace' ? { path: data.to, replaced_trash_id: 'old' } : { path: data.to + (data.conflict === 'keep_both' ? ' (1)' : '') };
    };
    app.Swal.getInput = () => ({ checked: app.applyToAll });
    app.Swal.fire = async (options) => {
        if (options.toast) return { isConfirmed: Boolean(app.undo) };
        if (options.input === 'text') return { isConfirmed: true, value: app.newName };
        dialogs.push(options);
        options.willClose?.();
        return answers.shift();
    };
    app.store.cwd = 'Target';
    app.store.isLoading = false;
    return { requests, dialogs };
}
/** Actions start without returning a promise, as from a button. */
const act = async (app, id) => { app.bindings.run(id); await new Promise((resolve) => setTimeout(resolve, 20)); };
const KEEP = { isConfirmed: true }, REPLACE = { isDenied: true }, SKIP = { dismiss: 'cancel' }, CLOSE = { dismiss: 'close' };

test('pasting asks for each existing target and never overwrites on its own', async () => {
    const app = loadApp();
    const { requests, dialogs } = withServer(app, ['Target/a', 'Target/b'], [KEEP, SKIP]);
    app.store.clipboard = { mode: 'copy', items: [file('a'), file('b'), file('c')] };
    await act(app, 'paste');
    assert.equal(dialogs.length, 2);
    assert.deepEqual(requests, ['cp Home/a Target/a fail', 'cp Home/a Target/a keep_both', 'cp Home/b Target/b fail', 'cp Home/c Target/c fail']);
});

test('an answer for all conflicts is asked once', async () => {
    const app = loadApp();
    app.applyToAll = true;
    const { requests, dialogs } = withServer(app, ['Target/a', 'Target/b'], [SKIP]);
    app.store.clipboard = { mode: 'cut', items: [file('a'), file('b')] };
    await act(app, 'paste');
    assert.equal(dialogs.length, 1);
    assert.deepEqual(requests, ['mv Home/a Target/a fail', 'mv Home/b Target/b fail']);
    assert.equal(app.store.clipboard.items.length, 0);
});

test('closing the question stops the operation and keeps the remaining items', async () => {
    const app = loadApp();
    const { requests } = withServer(app, ['Target/b'], [CLOSE]);
    app.store.clipboard = { mode: 'cut', items: [file('a'), file('b'), file('c')] };
    await act(app, 'paste');
    assert.deepEqual(requests, ['mv Home/a Target/a fail', 'mv Home/b Target/b fail']);
    assert.deepEqual(Array.from(app.store.clipboard.items, (item) => item.name), ['b', 'c']);
});

test('undoing a rename restores the file it replaced', async () => {
    const app = loadApp();
    Object.assign(app, { newName: 'b', undo: true });
    const { requests } = withServer(app, ['Target/b'], [REPLACE]);
    app.store.selectedItems = [file('a', { path: 'Target/a' })];
    await act(app, 'rename');
    assert.deepEqual(requests, ['mv Target/a Target/b fail', 'mv Target/a Target/b replace', 'mv Target/b Target/a', 'trash/restore old']);
});

test('replacing is only offered with the delete permission', async () => {
    for (const [permissions, offered] of [[['read', 'write', 'rename'], false], [['write', 'rename', 'delete'], true]]) {
        const app = loadApp({ permissions });
        app.newName = 'b';
        const { dialogs } = withServer(app, ['Target/b'], [CLOSE]);
        app.store.selectedItems = [file('a', { path: 'Target/a' })];
        await act(app, 'rename');
        assert.equal(dialogs[0].showDenyButton, offered);
    }
});

/** Shortcuts with a page that only knows what covers the file list. */
function shortcuts(app, { cover = false, editing = false } = {}) {
    const calls = [];
    app.context.document.querySelector = (selector) => (cover && selector.includes('.modal.show') ? {} : null);
    const body = app.context.document.body = { tagName: 'BODY' };
    const none = { isOpen: () => false, handleKey: () => false, close() {} };
    const handle = vm.runInContext('useKeyboardShortcuts', app.context)({
        can: () => true, run: (id) => calls.push(id), files: { value: [] }, openHelp: () => calls.push('help'), focusSearch: () => calls.push('search'),
        editor: { isOpen: () => editing, save: () => calls.push('save') }, palette: { ...none, open: () => calls.push('palette') }, menu: none, sheet: none
    });
    const press = (key, extra = {}) => handle({ key, target: body, preventDefault() {}, ...extra });
    return { press, calls };
}

test('Enter on a control never opens the selected file', () => {
    const { press, calls } = shortcuts(loadApp());
    press('Enter', { target: { tagName: 'BUTTON' } });
    assert.deepEqual(calls, []);
    press('Enter');
    assert.deepEqual(calls, ['open']);
});

test('shortcuts rest while a dialog or menu covers the files', () => {
    const { press, calls } = shortcuts(loadApp(), { cover: true, editing: true });
    for (const key of ['Delete', 'F2', 'e', 'Enter', '?', '/']) press(key);
    press('k', { ctrlKey: true });
    assert.deepEqual(calls, []);
    press('s', { ctrlKey: true });
    assert.deepEqual(calls, ['save']);
});

test('the context menu keeps a selection that contains the entry', () => {
    const { bindings, store } = loadApp();
    const [a, b, c] = [file('a.txt'), file('b.txt'), file('c.txt')];
    store.selectedItems = [a, b];
    bindings.showContextMenu({ clientX: 0, clientY: 0 }, b);
    assert.equal(store.selectedItems.length, 2);
    bindings.showContextMenu({ clientX: 0, clientY: 0 }, c);
    assert.deepEqual(Array.from(store.selectedItems, (item) => item.name), ['c.txt']);
});

test('moving the finger cancels the long press', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { bindings } = loadApp();
    const touch = (x) => ({ touches: [{ clientX: x, clientY: 0 }] });
    bindings.handleTouchStart(touch(0), file('a.txt'));
    bindings.handleTouchMove(touch(30));
    t.mock.timers.tick(700);
    assert.equal(bindings.contextMenu.visible, false);
    bindings.handleTouchStart(touch(0), file('a.txt'));
    t.mock.timers.tick(700);
    assert.equal(bindings.contextMenu.visible, true);
    let swallowed = false;
    bindings.handleTouchEnd({ cancelable: true, preventDefault() { swallowed = true; } });
    assert.equal(swallowed, true);
});

test('a selection changes only the rows it concerns', () => {
    const { bindings: { rowState }, store } = loadApp();
    const files = [file('a.txt'), file('b.txt'), file('c.txt')];
    store.files = files;
    store.selectedItems = [];
    const before = files.map(rowState);
    store.selectedItems = [store.files[1]];
    const changed = files.map((item, index) => rowState(item, index).some((value, i) => value !== before[index][i]));
    // The first row gives up its place in the tab order.
    assert.deepEqual(changed, [true, true, false]);
});

test('the pages do not send the uncompiled templates', () => {
    for (const page of ['app.php', 'shared.php']) {
        const source = fs.readFileSync(`app/Views/${page}`, 'utf8');
        assert.doesNotMatch(source, /view\('(app|shared)_template'\)/);
        assert.doesNotMatch(source, /\{\{/);
    }
});

test('a tap opens an entry, a click selects it, and a double tap opens only once', async () => {
    const { bindings, store } = loadApp();
    const opened = [];
    store.loadPath = async (path) => { opened.push(path); };
    store.selectedItems = [];
    const folder = file('photos', { type: 'dir' });
    const click = { type: 'click' };
    bindings.handleItemClick(click, folder);
    assert.deepEqual(opened, []);
    assert.equal(store.selectedItems.length, 1);

    store.selectedItems = [];
    bindings.handleTouchStart({ touches: [{ clientX: 1, clientY: 1 }] }, folder);
    bindings.cancelPress();
    bindings.handleItemClick(click, folder);
    bindings.handleItemClick(click, folder);
    bindings.handleItemDoubleClick(folder);
    assert.deepEqual(opened, ['Home/photos']);
    assert.equal(store.selectedItems.length, 0);

    store.selectionMode = true;
    bindings.handleItemClick(click, folder);
    assert.equal(store.selectedItems.length, 1);
    assert.equal(opened.length, 1);
});
