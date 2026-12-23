const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { createElement } = require('./fake-element.js');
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
        document: { title: '', getElementById: () => element, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement, documentElement: { getAttribute: () => 'light', setAttribute() {} } },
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
    store.selectedItems = [file('a.txt'), file('b.txt')];
    // Each text gets its own tab in the editor.
    assert.deepEqual(allowed(), ['download', 'edit', 'delete', 'diff', 'new-folder']);
    // Only texts can be edited and compared.
    store.selectedItems = [file('a.txt'), file('b.zip')];
    assert.deepEqual(allowed(), ['download', 'delete', 'new-folder']);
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
    assert.deepEqual(ids.filter(can), ['open', 'download', 'history', 'properties']);
    assert.deepEqual(['upload', 'share', 'send-files'].filter(permitted), []);
    assert.equal(filteredCommandActions.value.some((command) => ['upload', 'delete', 'rename', 'share', 'send-files'].includes(command.id)), false);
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
        if (options.toast) return {};
        if (options.input === 'text') return { isConfirmed: await options.preConfirm?.(app.newName) !== false, value: app.newName };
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
    app.newName = 'b';
    const { requests } = withServer(app, ['Target/b'], [REPLACE]);
    app.store.selectedItems = [file('a', { path: 'Target/a' })];
    await act(app, 'rename');
    assert.equal(app.store.undoOffer.visible, true);
    await app.bindings.undoLast();
    assert.deepEqual(requests, ['mv Target/a Target/b fail', 'mv Target/a Target/b replace', 'mv Target/b Target/a', 'trash/restore old']);
    assert.equal(app.store.undoOffer, null);
});

test('undoing a copy removes it and restores what it replaced', async () => {
    const app = loadApp();
    const { requests } = withServer(app, ['Target/a'], [REPLACE]);
    app.store.clipboard = { mode: 'copy', items: [file('a'), file('b')] };
    await act(app, 'paste');
    requests.length = 0;
    await app.bindings.undoLast();
    assert.deepEqual(requests, ['rm Target/b', 'rm Target/a', 'trash/restore old']);
});

/** Folders by path. Reports conflicts and moves entries like the server. */
function withFolders(app, folders, answers) {
    const { dialogs } = withServer(app, [], answers);
    const typeOf = (path) => { const [name, ...parents] = path.split('/').reverse(); return folders[parents.reverse().join('/')]?.[name]; };
    const requests = [];
    app.Api.get = async (endpoint, { path }) => ({ items: Object.entries(folders[path] || {}).map(([name, type]) => file(name, { path: path + '/' + name, type })), total: 0 });
    app.Api.post = async (endpoint, { from, to, path, id, conflict }) => {
        requests.push([endpoint, from ?? path ?? id, to].filter(Boolean).join(' '));
        if (endpoint === 'rm') return { trash_id: 'trashed' };
        if (endpoint === 'trash/restore') return {};
        if (conflict === 'fail' && typeOf(to)) { requests.pop(); throw Object.assign(new Error('exists'), { code: 'target_exists', details: { type: typeOf(to) } }); }
        const split = from.lastIndexOf('/');
        if (endpoint === 'mv') delete folders[from.slice(0, split)]?.[from.slice(split + 1)];
        return { path: to, ...(conflict === 'replace' ? { replaced_trash_id: 'old' } : {}) };
    };
    const fire = app.Swal.fire;
    app.Swal.clickConfirm = () => {};
    app.Swal.fire = async (options) => {
        const merge = answers[0] === MERGE;
        const answer = fire(options);
        if (merge) options.html.find(({ dataset }) => dataset.testid === 'conflict-merge')?.click();
        return answer;
    };
    return { dialogs, requests };
}
const MERGE = { isConfirmed: true };

test('a folder can be merged into one of the same name, and back', async () => {
    const app = loadApp();
    app.applyToAll = false;
    const folders = { Target: { Plans: 'dir' }, 'Target/Plans': { 'a.txt': 'file' }, 'Home/Plans': { 'a.txt': 'file', 'b.txt': 'file' } };
    const { dialogs, requests } = withFolders(app, folders, [MERGE, REPLACE]);
    app.store.clipboard = { mode: 'cut', items: [file('Plans', { type: 'dir' })] };
    await act(app, 'paste');
    assert.equal(dialogs.length, 2);
    // A folder with several files needs a way to skip one, also when it was the only entry.
    assert.equal(dialogs[0].input, undefined);
    assert.equal(dialogs[1].input, 'checkbox');
    assert.deepEqual(requests, ['mv Home/Plans/a.txt Target/Plans/a.txt', 'mv Home/Plans/b.txt Target/Plans/b.txt', 'rm Home/Plans']);
    assert.equal(app.store.clipboard.items.length, 0);
    requests.length = 0;
    await app.bindings.undoLast();
    assert.deepEqual(requests, ['trash/restore trashed', 'mv Target/Plans/b.txt Home/Plans/b.txt', 'mv Target/Plans/a.txt Home/Plans/a.txt', 'trash/restore old']);
});

test('a merged folder keeps what was skipped', async () => {
    const app = loadApp();
    const folders = { Target: { Plans: 'dir' }, 'Target/Plans': { 'a.txt': 'file' }, 'Home/Plans': { 'a.txt': 'file', 'b.txt': 'file' } };
    const { requests } = withFolders(app, folders, [MERGE, SKIP]);
    app.store.clipboard = { mode: 'cut', items: [file('Plans', { type: 'dir' })] };
    await act(app, 'paste');
    assert.deepEqual(requests, ['mv Home/Plans/b.txt Target/Plans/b.txt']);
});

test('replacing all files does not replace a folder without asking', async () => {
    const app = loadApp();
    app.applyToAll = true;
    const folders = { Target: { 'a.txt': 'file', Plans: 'dir' } };
    const { dialogs } = withFolders(app, folders, [REPLACE, SKIP]);
    app.store.clipboard = { mode: 'copy', items: [file('a.txt'), file('Plans', { type: 'dir' })] };
    await act(app, 'paste');
    assert.equal(dialogs.length, 2);
});

test('a failed undo reports the reason and no success', async () => {
    const app = loadApp();
    withServer(app, [], []);
    const shown = [];
    app.Swal.fire = async (options, text) => { shown.push(typeof options === 'object' ? options.title : text); return {}; };
    app.Api.post = async (endpoint) => { if (endpoint === 'rm') return { trash_id: 't1' }; throw new Error('gone'); };
    app.store.selectedItems = [file('a.txt')];
    await act(app, 'delete');
    await app.bindings.undoLast();
    assert.deepEqual(shown, ['gone']);
});

test('the offer to undo ends when the recycle bin no longer holds the entry', async () => {
    const app = loadApp();
    withServer(app, [], [{ isConfirmed: true }]);
    app.Api.post = async () => ({ trash_id: 't1' });
    app.store.selectedItems = [file('a.txt')];
    await act(app, 'delete');
    assert.ok(app.store.undoOffer);
    app.store.loadTrash = async () => {};
    app.store.trashItems = [{ id: 't1' }];
    await app.bindings.emptyTrash();
    assert.equal(app.store.undoOffer, null);
});

test('a copy on a storage without recycle bin offers no undo', async () => {
    const app = loadApp();
    withServer(app, [], []);
    app.store.capabilities = { trash: false };
    app.store.clipboard = { mode: 'copy', items: [file('a')] };
    await act(app, 'paste');
    assert.equal(app.store.undoOffer, null);
});

test('the name dialog stays open and shows why a folder could not be created', async () => {
    const app = loadApp();
    withServer(app, [], []);
    const shown = [];
    app.Api.post = async () => { throw new Error('taken <b>'); };
    app.Swal.showValidationMessage = (message) => shown.push(message);
    app.Swal.fire = async (options) => ({ isConfirmed: await options.preConfirm('x') !== false });
    await act(app, 'new-folder');
    assert.deepEqual(shown, ['taken &lt;b&gt;']);
});

test('an archive name without a known ending becomes a ZIP file', async () => {
    for (const [entered, name] of [['backup', 'backup.zip'], ['v1.2', 'v1.2.zip'], ['a.tar.gz', 'a.tar.gz']]) {
        const app = loadApp();
        withServer(app, [], []);
        app.newName = entered;
        const sent = [];
        app.Api.post = async (endpoint, data) => { sent.push(data.name); return {}; };
        app.store.selectedItems = [file('a.txt')];
        await act(app, 'archive');
        assert.deepEqual(sent, [name]);
    }
});

test('the storages in the overview can be opened but not renamed, cut or deleted', () => {
    const { bindings: { can }, store } = loadApp();
    store.selectedItems = [file('Home', { path: 'Home', type: 'dir', is_mount: true })];
    assert.deepEqual(['open', 'copy', 'rename', 'cut', 'delete', 'archive'].filter(can), ['open', 'copy']);
});

test('bookmarks and recent files follow a renamed folder', () => {
    const { store } = loadApp();
    store.bookmarks = [{ name: 'Old', path: 'Home/Old', type: 'dir' }, { name: 'Older', path: 'Home/Older', type: 'dir' }];
    store.recentFiles = [file('a.txt', { path: 'Home/Old/a.txt' })];
    store.followMove('Home/Old', 'Home/New');
    assert.deepEqual(Array.from(store.bookmarks, (item) => [item.name, item.path].join()), ['New,Home/New', 'Older,Home/Older']);
    assert.equal(store.recentFiles[0].path, 'Home/New/a.txt');
    store.followMove('Home/New/a.txt', 'Home/New/b.md');
    assert.deepEqual([store.recentFiles[0].name, store.recentFiles[0].extension], ['b.md', 'md']);
});

test('clicking beside the entries keeps what the selection mode collected', () => {
    const { bindings, store } = loadApp();
    store.selectedItems = [file('a.txt')];
    store.selectionMode = true;
    bindings.clickEmpty();
    assert.equal(store.selectedItems.length, 1);
    store.selectionMode = false;
    bindings.clickEmpty();
    assert.equal(store.selectedItems.length, 0);
});

test('a search is pending until its results are shown', () => {
    const { bindings, store } = loadApp();
    store.files = [file('Notes.txt')];
    store.searchQuery = 'zz';
    assert.equal(bindings.searchPending.value, true);
    // Results of the server stay visible even if they match in a way the browser would not.
    Object.assign(store, { searchQuery: 'é', activeQuery: 'é' });
    assert.equal(bindings.searchPending.value, false);
    assert.equal(bindings.filteredFiles.value.length, 1);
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
        editor: { isOpen: () => editing, save: () => calls.push('save') }, palette: { ...none, open: () => calls.push('palette') }, menu: none, sheet: none,
        undo: { available: () => true, run: () => calls.push('undo') }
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

test('clipboard and undo shortcuts leave marked text to the browser', () => {
    const app = loadApp();
    const { press, calls } = shortcuts(app);
    for (const key of ['c', 'x', 'v', 'z']) press(key, { ctrlKey: true });
    assert.deepEqual(calls, ['copy', 'cut', 'paste', 'undo']);
    calls.length = 0;
    app.context.window.getSelection = () => 'marked';
    for (const key of ['c', 'x']) press(key, { ctrlKey: true });
    press('Z', { ctrlKey: true, shiftKey: true });
    assert.deepEqual(calls, []);
});

test('single keys can be switched off and E needs the file list', () => {
    const app = loadApp();
    const { press, calls } = shortcuts(app);
    press('e', { target: { tagName: 'BUTTON' } });
    assert.deepEqual(calls, []);
    for (const key of ['e', '?', '/']) press(key);
    assert.deepEqual(calls, ['edit', 'help', 'search']);
    calls.length = 0;
    app.store.setSingleKeys(false);
    for (const key of ['e', '?', '/']) press(key);
    assert.deepEqual(calls, []);
    press('F2');
    assert.deepEqual(calls, ['rename']);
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

test('moving to the recycle bin asks only for shared or many items', async () => {
    const app = loadApp();
    const { requests, dialogs } = withServer(app, [], [CLOSE, CLOSE]);
    app.store.selectedItems = [file('a.txt')];
    await act(app, 'delete');
    assert.equal(dialogs.length, 0);
    assert.deepEqual(requests, ['rm Home/a.txt']);
    app.store.selectedItems = [file('b.txt', { is_shared: true })];
    await act(app, 'delete');
    app.store.selectedItems = Array.from({ length: 11 }, (_, index) => file(index + '.txt'));
    await act(app, 'delete');
    assert.equal(dialogs.length, 2);
    assert.equal(requests.length, 1);
});

test('messages name new names and skipped items', async () => {
    const app = loadApp();
    const messages = { copied: 'Copied.', new_names: 'Saved as:', skipped_count: '{count} skipped' };
    app.bindings.i18n.t = (key, params = {}) => Object.entries(params).reduce((text, [name, value]) => text.replace(`{${name}}`, value), messages[key] || key);
    withServer(app, ['Target/a', 'Target/b'], [KEEP, SKIP]);
    app.store.clipboard = { mode: 'copy', items: [file('a'), file('b')] };
    await act(app, 'paste');
    assert.equal(app.store.undoOffer.message, 'Copied. Saved as: a (1) 1 skipped');
});

test('text dragged from elsewhere is not taken for entries of the list', async () => {
    const app = loadApp();
    const { requests } = withServer(app, [], []);
    const drop = (types, data) => app.bindings.onDrop({ preventDefault() {}, stopPropagation() {}, dataTransfer: { items: [{ kind: 'string' }], types, getData: (type) => data[type] || '' } }, file('Target', { type: 'dir', path: 'Target' }));
    await drop(['text/plain'], { 'text/plain': 'hello' });
    assert.deepEqual(requests, []);
    await drop(['application/x-extplorer-entries'], { 'application/x-extplorer-entries': JSON.stringify([file('a')]) });
    assert.deepEqual(requests, ['mv Home/a Target/a fail']);
});

test('files dropped on a folder are not taken by the list around it', async () => {
    const app = loadApp();
    app.store.cwd = '';
    let stopped = 0;
    const event = (types) => ({ preventDefault() {}, stopPropagation() { stopped++; }, dataTransfer: { items: [], types, getData: () => '' } });
    app.bindings.onDragOver(event(['Files']), file('Target', { type: 'dir', path: 'Target' }));
    assert.equal(app.store.isDraggingOver, false);
    await app.bindings.onDrop(event(['text/plain']), file('Target', { type: 'dir', path: 'Target' }));
    assert.equal(stopped, 2);
    const root = event(['Files']);
    app.bindings.onDragOver(root);
    assert.equal(root.dataTransfer.dropEffect, 'none', 'the top level takes no files');
});

test('deep paths keep their start and end in the header', () => {
    const { bindings, store } = loadApp();
    store.isTrashMode = false;
    store.cwd = 'Home/a/b/c/d/e';
    assert.deepEqual(Array.from(bindings.pathCrumbs.value, ({ name, path }) => name + ' ' + path), ['storage_home Home', '… Home/a/b/c', 'd Home/a/b/c/d', 'e Home/a/b/c/d/e']);
});

test('long names keep their end and the extension', () => {
    const { bindings, store } = loadApp();
    store.viewMode = 'grid';
    assert.equal(bindings.nameParts(file('short.pdf')), null);
    assert.deepEqual(Array.from(bindings.nameParts(file('Protokoll der Sitzung vom Vorstand 2026-11-03.pdf'))), ['Protokoll der …', '26-11-03.pdf']);
    store.viewMode = 'list';
    assert.equal(bindings.nameParts(file('Protokoll der Sitzung vom Vorstand 2026-11-03.pdf')).join(''), 'Protokoll der Sitzung vom Vorstand 2026-11-03.pdf');
});

test('nothing can be added to a folder that could not be opened', () => {
    const { rules, store } = loadApp();
    const state = { items: [], item: null, busy: false, trash: false, canUploadHere: true };
    store.cwd = 'Home/a';
    assert.equal(rules['new-folder'](state), true);
    store.error = 'gone';
    assert.equal(rules['new-folder'](state), false);
    assert.equal(rules['new-file'](state), false);
});

test('sending files without email leads those who may set it up to the settings', async () => {
    for (const [permissions, shown] of [[['*', 'admin_settings'], true], [['read', 'share', 'admin_settings'], true], [['read', 'share'], false]]) {
        const app = loadApp({ permissions });
        app.Api.get = async () => ({ available: false, has_history: false, reason: 'not_tested', settings_url: null });
        app.context.window.userPermissions = permissions;
        const access = app.context.useTransferAccess({ value: permissions.some((name) => name.startsWith('admin') || name === '*') });
        assert.equal(access.transferSetupUrl.value, '');
        await access.loadTransferCapability();
        assert.equal(access.transferSetupUrl.value.endsWith('admin#settings/email'), shown);
        app.Api.get = async () => { throw new Error('offline'); };
        await access.loadTransferCapability();
        assert.equal(access.transferSetupUrl.value, '', 'an error is no missing setup');
    }
});

test('the file list of the editor reaches other folders and ignores late answers', async () => {
    const { bindings: { editorFiles }, Api } = loadApp();
    const answers = [];
    const asked = [];
    Api.get = (endpoint, query) => { asked.push([endpoint, query.path ?? query.q]); return new Promise((resolve) => answers.push(resolve)); };
    const first = editorFiles.goTo('Home/a');
    const second = editorFiles.goTo('Shared');
    answers[1]({ items: [file('b', { type: 'dir' }), file('c.txt'), file('d.png')] });
    answers[0]({ items: [file('late.txt')] });
    await Promise.all([first, second]);
    assert.deepEqual(Array.from(editorFiles.state.items, (item) => item.name), ['b', 'c.txt']);
    assert.deepEqual(Array.from(editorFiles.crumbs, (crumb) => crumb.path), ['Shared']);
    editorFiles.state.query = ' c ';
    const third = editorFiles.load();
    answers[2]({ items: [], skipped: ['Archive'] });
    await third;
    assert.deepEqual(asked, [['ls', 'Home/a'], ['ls', 'Shared'], ['search', 'c']]);
    assert.deepEqual([...editorFiles.state.skipped], ['Archive']);
});
