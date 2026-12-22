const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function transport(fetch) {
    const window = { baseUrl: 'https://files.test/extplorer/', routeBaseUrl: 'https://files.test/extplorer/index.php/',
        csrfHash: 'initial', addEventListener() {}, location: { pathname: '/', search: '' } };
    const context = vm.createContext({ window, fetch, URL, DOMException, console });
    vm.runInContext(fs.readFileSync('public/assets/js/api.js', 'utf8'), context);
    return { api: vm.runInContext('Api', context), window };
}
function response(token, payload = {}, status = 200) {
    return { ok: status < 400, status, headers: { get: (name) => name.toLowerCase() === 'content-type' ? 'application/json' : token },
        json: async () => payload };
}

test('concurrent mutations refresh their CSRF token before sending the next request', async () => {
    const requests = [];
    const { api, window } = transport((url, options) => new Promise((resolve) => requests.push({ url, options, resolve })));
    const first = api.post('mkdir', { path: 'Home/a' });
    const second = api.post('mkdir', { path: 'Home/b' });
    await new Promise(setImmediate);
    assert.equal(requests.length, 1);
    assert.equal(requests[0].url, 'https://files.test/extplorer/index.php/api/mkdir');
    assert.equal(requests[0].options.headers['X-CSRF-TOKEN'], 'initial');
    requests[0].resolve(response('next')); await first;
    await new Promise(setImmediate);
    assert.equal(requests[1].options.headers['X-CSRF-TOKEN'], 'next');
    requests[1].resolve(response('last')); await second;
    assert.equal(window.csrfHash, 'last');
});

test('step-up releases the mutation queue and retries with the refreshed token', async () => {
    const sent = [];
    const { api } = transport(async (url, options) => {
        sent.push({ url, options });
        if (sent.length === 1) return response('challenge', { error: 'step_up_required', action: 'settings.update' }, 428);
        if (sent.length === 2) return response('confirmed', { token: 'grant' });
        return response('saved', { status: 'success' });
    });
    api.requestStepUp = async (action) => (await api.post('security/step-up', { action })).token;
    assert.equal((await api.post('settings', {})).status, 'success');
    assert.equal(sent[1].options.headers['X-CSRF-TOKEN'], 'challenge');
    assert.equal(sent[2].options.headers['X-CSRF-TOKEN'], 'confirmed');
    assert.equal(sent[2].options.headers['X-Extplorer-Step-Up'], 'grant');
});

test('the step-up grant is kept in memory for later sensitive mutations and renewed when rejected', async () => {
    const sent = [];
    let prompts = 0;
    const { api } = transport(async (url, options) => {
        sent.push({ url, options });
        const grant = options.headers['X-Extplorer-Step-Up'];
        if (url.endsWith('/security/step-up')) return response('t', { token: prompts === 1 ? 'first' : 'second' });
        if (grant === 'first' && sent.filter((entry) => entry.options.headers['X-Extplorer-Step-Up'] === 'first').length > 2) {
            return response('t', { error: 'step_up_required', action: 'settings.update' }, 428);
        }
        if (!grant) return response('t', { error: 'step_up_required', action: 'settings.update' }, 428);
        return response('t', { status: 'success' });
    });
    api.requestStepUp = async (action) => { prompts++; return (await api.post('security/step-up', { action })).token; };

    assert.equal((await api.post('settings', {})).status, 'success');
    assert.equal((await api.post('settings', {})).status, 'success');
    assert.equal(prompts, 1, 'a valid in-memory grant is reused without prompting');
    assert.equal(sent.at(-1).options.headers['X-Extplorer-Step-Up'], 'first');

    assert.equal((await api.post('settings', {})).status, 'success');
    assert.equal(prompts, 2, 'a rejected grant is discarded and renewed');
    assert.equal(sent.at(-1).options.headers['X-Extplorer-Step-Up'], 'second');
});

test('a late GET response cannot overwrite a regenerated token', async () => {
    let finishRead;
    const { api, window } = transport(async (url, options) => options.method
        ? response('fresh') : new Promise((resolve) => { finishRead = resolve; }));
    const read = api.get('ls'); await new Promise(setImmediate);
    await api.post('mkdir');
    finishRead(response('stale')); await read;
    assert.equal(window.csrfHash, 'fresh');
});

test('session expiry rejects promptly so loading and upload cleanup can finish', async () => {
    const { api } = transport(async () => response('refresh', { code: 'session_expired' }, 401));
    await assert.rejects(api.post('mkdir'), { name: 'SessionExpiredError' });
});

test('chunk uploads use binary PUT and abort the session after a failed chunk', async () => {
    const calls = [];
    const api = { post: async (path) => { calls.push(path); return { id: 'session' }; },
        put: async (path, body, options) => { calls.push(path); assert.equal(options.contentType, 'application/octet-stream'); throw new Error('connection lost'); },
        delete: async (path) => { calls.push(path); } };
    const context = vm.createContext({ Api: api });
    vm.runInContext(fs.readFileSync('public/assets/js/file-upload-client.js', 'utf8'), context);
    const client = vm.runInContext('FileUploadClient', context);
    await assert.rejects(client.upload({ name: 'big.txt', size: 2097152, slice() { return {}; } }, { path: 'Home' }), /connection lost/);
    assert.deepEqual(calls, ['upload/session', 'upload/session/session/chunk/0', 'upload/session/session']);
});

test('a token replaced by another tab is renewed once', async () => {
    const tokens = [];
    const answers = [response('fresh', { error: 'csrf_mismatch' }, 403), response('next', { status: 'success' })];
    const { api } = transport(async (url, options) => { tokens.push(options.headers['X-CSRF-TOKEN']); return answers.shift(); });
    assert.equal((await api.post('mkdir')).status, 'success');
    assert.deepEqual(tokens, ['initial', 'fresh']);

    let calls = 0;
    const refused = transport(async () => { calls++; return response('other', { error: 'csrf_mismatch', message: 'outdated' }, 403); });
    await assert.rejects(refused.api.post('mkdir'), { code: 'csrf_mismatch' });
    assert.equal(calls, 2);
    calls = 0;
    const forbidden = transport(async () => { calls++; return response('other', { error: 'forbidden' }, 403); });
    await assert.rejects(forbidden.api.post('mkdir'), { code: 'forbidden' });
    assert.equal(calls, 1);
});

test('dropped entries are taken before the browser empties the list', async () => {
    const context = vm.createContext({});
    vm.runInContext(fs.readFileSync('public/assets/js/file-upload-client.js', 'utf8'), context);
    const dropped = vm.runInContext('DroppedFiles', context);
    const file = (name) => ({ isFile: true, name, file: (done) => setImmediate(() => done({ name })) });
    const folder = (name, children) => ({ isDirectory: true, name, createReader: () => {
        const parts = [children.slice(0, 1), children.slice(1)].filter((part) => part.length);
        return { readEntries: (done) => setImmediate(() => done(parts.shift() || [])) };
    } });
    const broken = { isFile: true, name: 'broken.txt', file: (done, fail) => fail(new Error('gone')) };
    const items = [file('a.txt'), file('b.txt'), folder('docs', [file('c.txt'), folder('empty', []), broken])]
        .map((entry) => ({ kind: 'file', webkitGetAsEntry: () => entry }));
    const reading = dropped.collect({ items });
    items.length = 0;
    const result = JSON.parse(JSON.stringify(await reading));
    assert.deepEqual(result.files, [
        { file: { name: 'a.txt' }, relativePath: '' }, { file: { name: 'b.txt' }, relativePath: '' },
        { file: { name: 'c.txt' }, relativePath: 'docs/c.txt' }
    ]);
    assert.deepEqual([result.emptyFolders, result.unreadable], [['docs/empty'], ['docs/broken.txt']]);
});

test('a wrong password can be corrected in the identity check, and the change is repeated once', async () => {
    const answers = [
        response('a', { error: 'step_up_required', action: 'user.update' }, 428),
        response('b', { message: 'Wrong <password>' }, 401),
        response('c', { token: 'grant' }),
        response('d', { status: 'success' })
    ];
    const sent = [];
    const { window } = transport();
    const messages = [];
    const attempts = [];
    const swal = {
        showValidationMessage: (text) => messages.push(text),
        fire: async (options) => {
            attempts.push(await options.preConfirm(), await options.preConfirm());
            return { isConfirmed: true };
        }
    };
    const context = vm.createContext({ window, fetch: async (url) => { sent.push(url.split('/api/')[1]); return answers.shift(); }, URL, DOMException, console,
        Swal: swal, document: { getElementById: (id) => ({ value: id === 'step-up-password' ? 'secret' : '' }) } });
    window.Swal = swal;
    vm.runInContext(fs.readFileSync('public/assets/js/api.js', 'utf8'), context);
    const result = await vm.runInContext('Api', context).put('users/anna', { role: 'user' });
    assert.equal(result.status, 'success');
    assert.deepEqual(attempts, [false, true]);
    assert.equal(messages.length, 1);
    assert.doesNotMatch(messages[0], /<password>/);
    assert.deepEqual(sent, ['users/anna', 'security/step-up', 'security/step-up', 'users/anna']);
});
