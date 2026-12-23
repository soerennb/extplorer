const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function names(window = {}, store = undefined) {
    const texts = { folder_share_unnamed: 'Geteilter Ordner', storage_home: 'Eigene Dateien', storage_shared: 'Gemeinsame Dateien' };
    const context = vm.createContext({ window, ...(store ? { store } : {}), i18n: { t: (key) => texts[key] } });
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

test('folders of other accounts show their own names instead of the technical ones', () => {
    const known = names({}, { sharedFolders: { 'shared-0123456789ab': { name: 'Pläne', owner: 'anna' } } });
    assert.equal(known.name({ name: 'shared-0123456789ab', path: 'shared-0123456789ab' }), 'Pläne');
    assert.equal(known.name({ name: 'shared-0123456789ab', path: 'shared-0123456789ab', display_name: 'Neu' }), 'Neu');
    assert.equal(known.path('shared-0123456789ab/tief/a.txt'), '/Pläne/tief/a.txt');
    assert.equal(known.path('shared-ffffffffffff/a.txt'), '/Geteilter Ordner/a.txt');
    assert.equal(known.path('Home/shared-0123456789ab'), '/Eigene Dateien/shared-0123456789ab');
    assert.equal(names({ remoteSession: true }).path('shared-0123456789ab'), '/shared-0123456789ab');
});
