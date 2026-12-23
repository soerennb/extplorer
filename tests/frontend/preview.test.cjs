const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

test('the preview pages through media files with the arrow keys and stops players when it closes', () => {
    const listeners = {};
    let paused = 0;
    const element = {
        addEventListener: (name, listener) => { listeners[name] = listener; },
        querySelectorAll: () => [{ pause: () => { paused += 1; } }]
    };
    const context = vm.createContext({
        Vue: { reactive: (value) => value, onMounted: (callback) => callback() },
        i18n: { t: (key, { current, total }) => `${current}/${total}` },
        document: { getElementById: () => element }, bootstrap: { Modal: class { show() {} } }
    });
    vm.runInContext(fs.readFileSync('public/assets/js/file-preview.js', 'utf8'), context);
    const files = ['a.jpg', 'notes.txt', 'song.mp3'].map((name) => ({ name, path: name, type: 'file' }));
    const { previewState, openPreview, previewError, isPreviewable } = context.useFilePreview(() => files, { source: (file) => '/' + file.path });
    const press = (key, inPlayer = false) => listeners.keydown({ key, target: { closest: () => inPlayer }, preventDefault() {} });

    assert.equal(isPreviewable({ name: 'folder.jpg', type: 'dir' }), false);
    openPreview(files[0]);
    press('ArrowRight');
    assert.equal(previewState.src, '/song.mp3');
    assert.equal(previewState.position, '2/2');
    press('ArrowRight');
    press('ArrowLeft', true);
    assert.equal(previewState.filename, 'song.mp3');
    press('ArrowLeft');
    assert.equal(previewState.type, 'image');
    previewError();
    assert.equal(previewState.failed, true);
    press('ArrowRight');
    assert.equal(previewState.failed, false, 'the next file gets its own attempt');
    paused = 0;
    listeners['hidden.bs.modal']();
    assert.equal(paused, 1);
    assert.equal(previewState.src, '');
});
