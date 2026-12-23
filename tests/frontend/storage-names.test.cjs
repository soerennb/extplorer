const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function names(window = {}) {
    const texts = { storage_home: 'Eigene Dateien', storage_shared: 'Gemeinsame Dateien' };
    const context = vm.createContext({ window, i18n: { t: (key) => texts[key] } });
    return vm.runInContext(fs.readFileSync('public/assets/js/storage-names.js', 'utf8') + ';StorageNames', context);
}

test('only the storages themselves get a translated name', () => {
    const { name, path } = { name: (entry) => names().name(entry), path: (value) => names().path(value) };
    assert.equal(name({ name: 'Home', path: 'Home' }), 'Eigene Dateien');
    assert.equal(name({ name: 'Home', path: 'Home/Home' }), 'Home');
    assert.equal(name({ name: 'toString', path: 'toString' }), 'toString');
    assert.equal(name({ name: '3 Elemente', path: 'Home' }), '3 Elemente');
    assert.equal(name(undefined), undefined);
    assert.equal(path('Shared/Home/a.txt'), '/Gemeinsame Dateien/Home/a.txt');
    assert.equal(path('/Home'), '/Eigene Dateien');
    for (const root of ['', null, undefined]) assert.equal(path(root), '/');
});

test('folders of a direct remote sign-in keep their own names', () => {
    const remote = names({ remoteSession: true });
    assert.equal(remote.name({ name: 'Home', path: 'Home' }), 'Home');
    assert.equal(remote.path('Shared/a'), '/Shared/a');
});
