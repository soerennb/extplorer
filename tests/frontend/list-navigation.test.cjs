const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

/** A list view with the given names; `press` sends a key to the entry that has the focus. */
function openList(names, viewMode = 'list') {
    const files = names.map((name) => ({ name, path: 'Home/' + name, type: 'file' }));
    let focused = files[0];
    const container = { };
    const elements = files.map((file) => ({ dataset: { filePath: file.path }, focus: () => { focused = file; }, closest: () => container }));
    const store = {
        selectedItems: [], viewMode, clipboard: { items: [], mode: null },
        itemKey: (file) => file.path,
        toggleSelection(file) {
            this.selectedItems = this.selectedItems.includes(file) ? this.selectedItems.filter((item) => item !== file) : [...this.selectedItems, file];
        },
        selectRange(anchor, target, items) {
            const [from, to] = [items.indexOf(anchor), items.indexOf(target)].sort((a, b) => a - b);
            this.selectedItems = items.slice(from, to + 1);
        }
    };
    const context = vm.createContext({
        Vue: { ref: (value) => ({ value }), computed: (get) => ({ get value() { return get(); } }) },
        store, window: {}, i18n: {}, FileTypes: { isEditable: (file) => file.name.endsWith('.txt') },
        document: { querySelectorAll: () => elements }, getComputedStyle: () => ({ gridTemplateColumns: '1px 1px' })
    });
    vm.runInContext(fs.readFileSync('public/assets/js/storage-names.js', 'utf8'), context);
    vm.runInContext(fs.readFileSync('public/assets/js/list-navigation.js', 'utf8'), context);
    const opened = [];
    const list = context.useListNavigation({ value: files }, (file) => opened.push(file.name));
    const press = (key, modifiers = {}) => {
        const element = elements[files.indexOf(focused)];
        let used = false;
        list.handleItemKey({ key, target: element, currentTarget: element, preventDefault: () => { used = true; }, stopPropagation() {}, ...modifiers }, focused);
        return used;
    };
    return { press, opened, focused: () => focused.name, selected: () => store.selectedItems.map((file) => file.name).join() };
}

test('Shift extends the selection from where it started, Ctrl only moves the focus', () => {
    const list = openList(['a', 'b', 'c', 'd']);
    list.press('ArrowDown');
    list.press('ArrowDown', { shiftKey: true });
    list.press('ArrowDown', { shiftKey: true });
    assert.equal(list.selected(), 'b,c,d');
    list.press('ArrowUp', { shiftKey: true });
    assert.equal(list.selected(), 'b,c');
    list.press('Home', { ctrlKey: true });
    assert.equal(list.focused(), 'a');
    assert.equal(list.selected(), 'b,c');
    list.press(' ');
    assert.equal(list.selected(), 'b,c,a');
    list.press('End');
    assert.equal(list.selected(), 'd');
});

test('typing the start of a name goes to that entry', () => {
    const list = openList(['alpha', 'beta', 'bravo', 'my file']);
    list.press('b');
    list.press('r');
    assert.equal(list.focused(), 'bravo');
    assert.equal(list.press('a', { ctrlKey: true }), false);
});

test('E stays the shortcut for the editor on a text file', () => {
    assert.equal(openList(['a.txt', 'extra']).press('e'), false);
    assert.equal(openList(['a.jpg', 'extra']).press('e'), true);
});

test('the grid moves by rows and Enter opens the entry', () => {
    const list = openList(['a', 'b', 'c'], 'grid');
    list.press('ArrowDown');
    list.press('Enter');
    assert.deepEqual(list.opened, ['c']);
});

test('without a selection Shift selects from the entry that has the focus', () => {
    const list = openList(['a', 'b', 'c']);
    list.press('ArrowDown', { ctrlKey: true });
    list.press('ArrowDown', { shiftKey: true });
    assert.equal(list.selected(), 'b,c');
});
