const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

/** The public page without a browser: refs are plain boxes, computed values are read on access. */
function openShare(api, config = {}) {
    let setup;
    const Vue = {
        ref: (value) => ({ value }), reactive: (value) => value, onMounted: () => {}, nextTick: () => {},
        computed: (get) => ({ get value() { return get(); } }),
        createApp: (options) => { setup = options.setup; return { mount: () => {} }; }
    };
    const context = vm.createContext({
        Vue, Api: api, console, Intl, URLSearchParams, FormData: class { append() {} }, sharedAppTemplateRender: null,
        window: { location: { search: '', pathname: '/s/x' }, history: { pushState() {} } }
    });
    for (const file of ['format.js', 'file-preview.js', 'shared.js']) vm.runInContext(fs.readFileSync(`public/assets/js/${file}`, 'utf8'), context);
    context.createSharedApp({ hash: 'x', baseUrl: '/', translations: {}, locale: 'en', isFile: false, uploadPolicy: {}, ...config });
    return setup();
}

test('a folder that cannot be loaded shows the error and can be tried again', async () => {
    let online = false;
    const page = openShare({ read: async () => { if (!online) throw new Error('No connection'); return { items: [{ name: 'a.txt', type: 'file', size: 3 }] }; } });
    await page.navigateTo('Docs');
    assert.equal(page.loadError.value, 'No connection');
    online = true;
    await page.retryLoad();
    assert.equal(page.loadError.value, '');
    assert.equal(page.currentPath.value, 'Docs');
    assert.equal(page.summaryText.value, '1 item · 3 B');
});

test('the last opened folder wins over a slower earlier answer', async () => {
    const pending = {};
    const page = openShare({ read: (url, { path }) => new Promise((resolve) => { pending[path] = resolve; }) });
    const first = page.navigateTo('slow');
    const second = page.navigateTo('fast');
    pending.fast({ items: [{ name: 'fast.txt', type: 'file' }] });
    await second;
    pending.slow({ items: [] });
    await first;
    assert.equal(page.currentPath.value, 'fast');
    assert.equal(page.files.value.length, 1);
});

test('files above the real limit are rejected before the upload', async () => {
    let sent = 0;
    const page = openShare({ upload: async () => { sent += 1; return {}; } }, { uploadMode: true, uploadPolicy: { accepts_uploads: true, max_file_bytes: 2097152 } });
    await page.onFileInputChange({ target: { files: [{ name: 'big.bin', size: 3000000 }] } });
    assert.equal(sent, 0);
    assert.match(page.uploadQueue.value[0].error, /2 MB/);
});

test('a full or closed share takes no files', async () => {
    const full = openShare({}, { uploadMode: true, uploadPolicy: { accepts_uploads: true, max_files: 2, files_used: 2 } });
    assert.equal(full.uploadFull.value, true);
    const closed = openShare({}, { uploadMode: true, uploadPolicy: { accepts_uploads: false } });
    await closed.onFileInputChange({ target: { files: [{ name: 'a.txt', size: 1 }] } });
    assert.equal(closed.acceptsUploads.value, false);
    assert.equal(closed.uploadQueue.value.length, 0);
});
