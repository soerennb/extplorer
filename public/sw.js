/**
 * Worker of the installed app. It receives files that other apps share and shows a page of its own while
 * the server cannot be reached. It stores no part of the program: that is left to the browser cache, so an
 * update of eXtplorer is never hidden behind an old copy.
 */
const SCOPE = new URL(self.registration.scope).pathname;
const params = new URL(self.location.href).searchParams;
const VERSION = params.get('v') || '0';
/** Start page below the scope; servers without rewriting need index.php in the address. */
const START = SCOPE + (params.get('index') === '1' ? 'index.php/' : '');
const OFFLINE_CACHE = `extplorer-offline-${SCOPE}-${VERSION}`;
const RECEIVED_CACHE = `extplorer-received-${SCOPE}`;
const OFFLINE_PAGE = SCOPE + 'offline.html';
const OFFLINE_FILES = ['assets/css/offline.css', 'assets/js/offline.js', 'favicon.svg'].map((file) => SCOPE + file);

const prepare = async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    await cache.addAll(OFFLINE_FILES.map((url) => new Request(url, { cache: 'reload' })));
    const page = await fetch(OFFLINE_PAGE, { cache: 'reload' });
    if (!page.ok) throw new Error('Offline page is missing');
    // The page stands in for any address, so its files need a fixed base.
    await cache.put(OFFLINE_PAGE, new Response((await page.text()).replace('<base href="./">', `<base href="${SCOPE}">`), {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'self'" }
    }));
};

const removeOldCaches = async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(`extplorer-offline-${SCOPE}-`) && name !== OFFLINE_CACHE).map((name) => caches.delete(name)));
};

/** Keep what another app shares until the page has asked where it belongs. */
const receive = async (request) => {
    let state = 'ready';
    try {
        const data = await request.formData();
        const files = data.getAll('files').filter((file) => file instanceof File);
        const text = Object.fromEntries(['title', 'text', 'url'].map((name) => [name, String(data.get(name) || '')]));
        const folder = `${SCOPE}received/${Date.now()}-${crypto.randomUUID()}`;
        const cache = await caches.open(RECEIVED_CACHE);
        const names = [];
        for (const file of files) {
            await cache.put(`${folder}/${names.length}`, new Response(file));
            names.push({ name: file.name, type: file.type });
        }
        // Written last: without it the files count as incomplete.
        await cache.put(`${folder}/share`, Response.json({ time: Date.now(), files: names, ...text }));
    } catch (error) { state = 'failed'; }
    return Response.redirect(`${START}?received=${state}`, 303);
};

self.addEventListener('install', (event) => event.waitUntil(prepare().then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(removeOldCaches().then(() => self.clients.claim())));
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
    if (request.method === 'POST' && url.pathname === START + 'share-target') event.respondWith(receive(request));
    else if (request.method !== 'GET') return;
    // Downloads and the API report their own errors.
    else if (request.mode === 'navigate' && !/^(?:api|dav)(?:\/|$)/.test(url.pathname.slice(START.length))) {
        event.respondWith(fetch(request).catch(async () => (await caches.match(OFFLINE_PAGE, { cacheName: OFFLINE_CACHE })) || Response.error()));
    } else if (OFFLINE_FILES.includes(url.pathname)) {
        event.respondWith(fetch(request).catch(async () => (await caches.match(url.pathname, { cacheName: OFFLINE_CACHE })) || Response.error()));
    }
});
