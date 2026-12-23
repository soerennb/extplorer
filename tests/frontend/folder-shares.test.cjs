const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(files, globals, name) {
    const context = vm.createContext({ i18n: { t: (key, params = {}) => key + Object.values(params).map((value) => ' ' + value).join('') }, ...globals });
    for (const file of files) vm.runInContext(fs.readFileSync('public/assets/js/' + file, 'utf8'), context);
    return vm.runInContext(name, context);
}

const supports = (file, capability) => Boolean(file) && file.capabilities?.[capability] !== false;
const file = (more = {}) => ({ name: 'a.zip', path: 'shared-0123456789ab/a.zip', type: 'file', ...more });

test('a folder shared for reading offers nothing that changes files', () => {
    const none = { upload: false, edit: false, trash: false, versions: true, share: false, thumbnail: true, write: false, chmod: false };
    const store = { cwd: 'shared-0123456789ab', capabilities: none, clipboard: { items: [{}] }, selectedItems: [file({ capabilities: none })], isLoading: false, isTrashMode: false, error: null };
    const useFileActions = load(['file-actions.js'], {
        store, hasPermission: () => true, FileTypes: { supports, isEditable: (item) => supports(item, 'edit'), isArchive: () => true }
    }, 'useFileActions');
    const { can } = useFileActions({ value: false }, {}, () => {});
    const available = () => ['new-folder', 'new-file', 'paste', 'rename', 'cut', 'delete', 'edit', 'perms', 'archive', 'extract', 'share', 'leave-share', 'copy', 'download', 'history'].filter(can);
    assert.deepEqual(available(), ['copy', 'download', 'history']);

    const all = { ...none, upload: true, edit: true, trash: true, write: true };
    store.capabilities = all;
    store.selectedItems = [file({ capabilities: all })];
    assert.deepEqual(available(), ['new-folder', 'new-file', 'paste', 'rename', 'cut', 'delete', 'edit', 'archive', 'extract', 'copy', 'download', 'history']);

    // The shared folder itself can only be taken off the list.
    store.cwd = '';
    store.selectedItems = [file({ type: 'dir', is_mount: true, share_id: '0123456789ab', capabilities: all })];
    assert.deepEqual(available().filter((id) => !['edit', 'history', 'extract'].includes(id)), ['leave-share', 'copy', 'download']);
});

test('what was replaced in a folder of someone else cannot be undone', () => {
    const shown = [];
    const store = { undoOffer: null };
    const dialogs = load(['app-dialogs.js'], { store, Vue: { ref: (value) => ({ value }) }, Swal: { mixin: () => ({}), fire: (options) => { shown.push(options.title); return Promise.resolve({}); } }, window: {}, document: {}, setTimeout, clearTimeout }, 'AppDialogs');
    dialogs.showUndoToast('done', () => {}, [dialogs.replacedEntry({ replaced_trash_id: '1' }), dialogs.replacedEntry({})]);
    assert.deepEqual([...store.undoOffer.trashIds], ['1']);
    store.undoOffer = null;
    dialogs.showUndoToast('done', () => {}, [dialogs.replacedEntry({ replaced_trash_owner: 'anna' })]);
    assert.equal(store.undoOffer, null);
    assert.deepEqual(shown, ['done replaced_in_trash_of anna']);
});
