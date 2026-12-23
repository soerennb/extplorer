const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Vue = require('vue');

/** The dialog with a server that keeps what arrives. */
function dialog({ capability = {}, refuse = () => null } = {}) {
    const arrived = {};
    const requests = [];
    const saved = new Map();
    const listeners = {};
    const api = {
        genericServerError: () => 'error',
        route: (path) => 'https://x/' + path,
        get: async (path) => {
            if (path === 'transfer/capability') return { max_expiry_days: 30, default_expiry_days: 7, max_recipients: 25, ...capability };
            if (path === 'transfer/history') return [{ hash: 'h', subject: 'Plan', status: 'active', recipients: [] }];
            const name = new URL('http://x/' + path).searchParams.get('fileName');
            return name in arrived ? { status: arrived[name].complete ? 'complete' : 'partial', uploaded: arrived[name].size } : { status: 'new', uploaded: 0 };
        },
        upload: async (path, form) => {
            const part = Object.fromEntries(form);
            const problem = refuse(part, requests);
            requests.push([part.fileName, Number(part.fileOffset), part.file.size]);
            if (problem) throw problem;
            arrived[part.fileName] = { size: Number(part.fileOffset) + part.file.size, complete: Number(part.chunkIndex) === Number(part.totalChunks) - 1 };
            return {};
        },
        post: async (path, data) => {
            requests.push([path, data]);
            if (path === 'transfer/stage') { arrived[data.files[0].name] = { size: 3, complete: true }; return {}; }
            const missing = data.files.filter((name) => !arrived[name]?.complete);
            if (missing.length) throw new Error('missing ' + missing);
            return { link: 'https://x/s/1', email_failures: [], file_count: data.files.length, total_size: 1, recipients: data.recipients, expires_at: 1 };
        }
    };
    const element = { addEventListener: (name, listener) => { listeners[name] = listener; } };
    const context = vm.createContext({
        Vue: { ...Vue, onMounted: (run) => run() }, Api: api, FormData, Blob, File, AbortController, DOMException, Intl, crypto, console, Uint8Array,
        setTimeout: (run) => setImmediate(run), document: { getElementById: () => element }, window: { addEventListener() {} },
        bootstrap: { Modal: class { show() { return listeners['show.bs.modal'](); } } },
        i18n: { locale: 'de', t: (key, params) => params ? key + ' ' + Object.values(params).join(' ') : key, formatDate: String },
        accountStorage: { get: (key) => saved.get(key) ?? null, set: (key, value) => saved.set(key, value) },
        AppDialogs: { showToast() {}, showError() {}, confirmDialog: async () => true }, formatBytes: String, UploadDropzone: {}, UploadFileList: {},
        hasPermission: () => true
    });
    for (const file of ['upload-queue.js', 'components/TransferModal.js']) vm.runInContext(fs.readFileSync('public/assets/js/' + file, 'utf8'), context);
    const setup = () => vm.runInContext('TransferModal', context).setup();
    return { ...setup(), again: setup, arrived, requests, addresses: vm.runInContext('MailAddresses', context) };
}
const file = (name, content = 'abc') => new File([content], name, { lastModified: 5 });
const dropped = (...files) => ({ files: files.map(([name, relativePath = '', content]) => ({ file: file(name, content), relativePath })), emptyFolders: [], unreadable: [] });
const names = (view) => Array.from(view.files.value, (item) => item.name);
const plain = (value) => JSON.parse(JSON.stringify(value));

test('addresses are found the way mail programs copy them', () => {
    const { addresses } = dialog();
    assert.deepEqual(plain(addresses.parse('Erika Muster <Erika@example.test>; "Muster, Max" <max@example.test>, c@example.test')),
        { valid: ['erika@example.test', 'max@example.test', 'c@example.test'], invalid: [] });
    assert.deepEqual(plain(addresses.parse('a@example.test, Muster, Erika <b@example.test> c@example.test')).valid, ['a@example.test', 'b@example.test', 'c@example.test']);
    assert.deepEqual(plain(addresses.parse('nonsense, a@example.test <a@b> x@y..de')), { valid: ['a@example.test'], invalid: ['a@b', 'x@y..de'].slice() });
    assert.deepEqual(plain(addresses.parse('nonsense a@example.test')), { valid: ['a@example.test'], invalid: ['nonsense'] });
});

test('an address that is not understood stays in the field and stops the transfer', async () => {
    const view = dialog();
    view.addDropped(dropped(['a.txt']));
    view.recipientInput.value = 'nonsense, a@example.test';
    await view.send();
    assert.deepEqual([plain(view.recipients.value), view.recipientInput.value, view.recipientError.value], [['a@example.test'], 'nonsense', 'transfer_invalid_recipients nonsense']);
    assert.deepEqual(view.requests, []);
});

test('files with the same name, empty files and folders all arrive', async () => {
    const view = dialog();
    view.addDropped(dropped(['list.txt'], ['LIST.txt'], ['list.txt'], ['empty', '', ''], ['x.txt', 'docs/x.txt'], ['x.txt', 'docs/x.txt'], ['docs']));
    const expected = ['list.txt', 'LIST (1).txt', 'list (2).txt', 'empty', 'docs/x.txt', 'docs/x (1).txt', 'docs (1)'];
    assert.deepEqual(names(view), expected);
    view.recipientInput.value = 'a@example.test';
    await view.send();
    assert.deepEqual(Object.keys(view.arrived), expected);
    assert.deepEqual(plain(view.requests.at(-1)[1].files), expected);
    assert.equal(view.result.value.file_count, 7);
});

test('nothing is sent while a file is missing, and the next attempt continues it', async () => {
    let broken = true;
    const view = dialog({ refuse: ({ fileOffset }) => broken && fileOffset !== '0' ? new Error('lost') : null });
    view.addDropped(dropped(['big.bin', '', 'x'.repeat(2 * 1048576 + 5)]));
    view.recipientInput.value = 'a@example.test';
    await view.send();
    assert.equal(view.problem.value, 'transfer_upload_incomplete');
    assert.equal(view.files.value[0].status, 'error');
    broken = false;
    view.requests.length = 0;
    await view.send();
    assert.deepEqual(view.requests.slice(0, 2), [['big.bin', 1048576, 1048576], ['big.bin', 2097152, 5]]);
    assert.equal(view.result.value.file_count, 1);
});

test('the expiry follows the settings', async () => {
    const view = dialog({ capability: { max_expiry_days: 10, default_expiry_days: 5 } });
    await view.open();
    await new Promise(setImmediate);
    assert.deepEqual([plain(view.expiryChoices.value), view.form.expiresIn], [[1, 3, 5, 7, 10], 5]);
});

test('an interrupted transfer is offered again and asks for the files of this computer', async () => {
    const first = dialog({ refuse: () => new Error('lost') });
    first.openWithFiles([{ name: 'server.txt', path: 'Home/server.txt', size: 3 }]);
    first.addDropped(dropped(['a.txt']));
    first.recipientInput.value = 'a@example.test';
    await first.send();
    const next = first.again();
    next.open();
    assert.equal(next.draft.value.items.length, 2);
    next.resumeDraft();
    assert.deepEqual([names(next), plain(next.recipients.value), next.expected.value[0].name], [['server.txt'], ['a@example.test'], 'a.txt']);
    next.addDropped(dropped(['a.txt']));
    assert.equal(next.expected.value.length, 0);
});

test('what was sent stays reachable while no email can be sent', async () => {
    const view = dialog({ capability: { available: false, has_history: true } });
    view.openHistory();
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(view.tab.value, 'history');
    assert.deepEqual(plain(view.shownHistory.value).map((item) => item.subject), ['Plan']);
    assert.equal(view.capability.value.available, false);
    assert.equal(view.settingsUrl, 'https://x/admin#settings/email');
});
