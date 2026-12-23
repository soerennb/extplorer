const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

/** Cache Storage, as far as the app uses it */
function cacheStorage() {
    const stores = new Map();
    const address = (key) => (typeof key === 'string' ? new URL(key, 'https://files.test').href : key.url);
    const open = async (name) => {
        if (!stores.has(name)) stores.set(name, new Map());
        const store = stores.get(name);
        return {
            put: async (key, response) => { store.set(address(key), response); },
            match: async (key) => store.get(address(key))?.clone(),
            keys: async () => [...store.keys()].map((url) => ({ url })),
            delete: async (key) => store.delete(address(key)),
            addAll: async (requests) => requests.forEach((request) => store.set(address(request), new Response('asset')))
        };
    };
    return {
        stores, open, has: async (name) => stores.has(name), keys: async () => [...stores.keys()], delete: async (name) => stores.delete(name),
        match: async (key, { cacheName }) => (await open(cacheName)).match(key)
    };
}

function worker(caches, { index = '0', version = '1', online = true } = {}) {
    const listeners = {};
    const self = {
        registration: { scope: 'https://files.test/sub/' }, location: new URL(`https://files.test/sub/sw.js?v=${version}&index=${index}`),
        addEventListener: (name, listener) => { listeners[name] = listener; }, skipWaiting: async () => {}, clients: { claim: async () => {} }
    };
    const context = vm.createContext({
        self, caches, crypto, URL, File, Response: class extends Response { static redirect(url, status) { return { redirected: url, status }; } }, Date, console,
        Request: class { constructor(url) { this.url = new URL(url, 'https://files.test').href; } },
        fetch: async () => { if (!online) throw new TypeError('offline'); return new Response('<base href="./">page'); }
    });
    vm.runInContext(fs.readFileSync('public/sw.js', 'utf8'), context);
    const wait = async (name) => { let work; listeners[name]({ waitUntil: (promise) => { work = promise; } }); await work; };
    const request = async (url, options) => {
        let answer = null;
        listeners.fetch({ request: { url: 'https://files.test' + url, method: 'GET', mode: 'cors', ...options }, respondWith: (promise) => { answer = promise; } });
        return answer;
    };
    return { wait, request };
}

function received(caches) {
    const context = vm.createContext({
        caches, URL, File, Date, console, i18n: { t: (key) => key }, navigator: {},
        window: { baseUrl: 'https://files.test/sub/', addEventListener: () => {} }
    });
    vm.runInContext(fs.readFileSync('public/assets/js/web-app.js', 'utf8'), context);
    return vm.runInContext('ReceivedFiles', context);
}

const share = (parts) => {
    const data = new FormData();
    for (const [name, value] of parts) data.append(name, value);
    return { method: 'POST', mode: 'navigate', formData: async () => data };
};

test('shared files wait in the browser until they are removed', async () => {
    const caches = cacheStorage();
    const { request } = worker(caches);
    const files = received(caches);
    assert.equal((await files.load()).files.length, 0);

    const answer = await request('/sub/share-target', share([['files', new File(['eins'], 'Größe.txt', { type: 'text/plain' })], ['text', 'Beschreibung']]));
    assert.deepEqual([answer.redirected, answer.status], ['/sub/?received=ready', 303]);
    await request('/sub/share-target', share([['title', 'Artikel'], ['url', 'https://example.com'], ['text', 'https://example.com']]));

    const waiting = await files.load();
    assert.deepEqual([...waiting.files].map((file) => file.name).map((name) => name.replace(/[\d -]+(?=\.txt)/, '')), ['Größe.txt', 'received_text_name.txt']);
    assert.equal(await waiting.files[0].text(), 'eins');
    assert.equal(await waiting.files[1].text(), 'Artikel\nhttps://example.com\n');
    await files.remove(waiting.keys);
    assert.equal((await files.load()).files.length, 0);
    assert.equal(caches.stores.get('extplorer-received-/sub/').size, 0);
});

test('shared files are forgotten after a day and when signing out', async () => {
    const caches = cacheStorage();
    const files = received(caches);
    const cache = await caches.open('extplorer-received-/sub/');
    const old = Date.now() - 25 * 60 * 60 * 1000;
    await cache.put(`/sub/received/${old}-a/0`, new Response('alt'));
    await cache.put(`/sub/received/${old}-a/share`, Response.json({ time: old, files: [{ name: 'alt.txt', type: '' }], title: '', text: '', url: '' }));
    // The rest of a share that is arriving right now stays.
    await cache.put(`/sub/received/${Date.now()}-b/0`, new Response('neu'));
    assert.equal((await files.load()).files.length, 0);
    assert.equal(caches.stores.get('extplorer-received-/sub/').size, 1);
    await files.clear();
    assert.equal(caches.stores.size, 0);
});

test('the worker leaves everything but pages and shared files alone', async () => {
    const caches = cacheStorage();
    await worker(caches, { version: '0' }).wait('install');
    await caches.open('extplorer-received-/sub/');
    const { wait, request } = worker(caches, { online: false, index: '1' });
    const online = worker(caches, { index: '1' });
    await online.wait('install');
    await wait('activate');
    assert.deepEqual([...caches.stores.keys()].sort(), ['extplorer-offline-/sub/-1', 'extplorer-received-/sub/'], 'The cache of the earlier release goes.');

    const page = await request('/sub/index.php/admin', { mode: 'navigate' });
    assert.equal(await page.text(), '<base href="/sub/">page');
    for (const [url, options] of [['/sub/index.php/api/ls'], ['/sub/index.php/api/download?path=a', { mode: 'navigate' }], ['/sub/assets/js/app.js?v=1'], ['/other/', { mode: 'navigate' }],
        ['/sub/index.php/login', { method: 'POST', mode: 'navigate' }], ['/sub/share-target', { method: 'POST', mode: 'navigate' }]]) {
        assert.equal(await request(url, options), null, url);
    }
    const failed = await request('/sub/index.php/share-target', { method: 'POST', mode: 'navigate', formData: async () => { throw new Error('quota'); } });
    assert.equal(failed.redirected, '/sub/index.php/?received=failed');
});
