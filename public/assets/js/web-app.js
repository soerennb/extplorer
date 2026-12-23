/** Files that other apps shared with the installed app. The worker keeps them in this browser only. */
const ReceivedFiles = {
    maxAge: 24 * 60 * 60 * 1000,
    cacheName: () => 'extplorer-received-' + new URL(window.baseUrl).pathname,
    async open() {
        if (typeof caches === 'undefined' || !(await caches.has(this.cacheName()))) return null;
        return caches.open(this.cacheName());
    },
    /** @returns {Promise<{files: File[], keys: string[]}>} What is waiting. Text and links become text files. */
    async load() {
        const waiting = { files: [], keys: [] };
        const cache = await this.open();
        if (!cache) return waiting;
        const all = (await cache.keys()).map((request) => new URL(request.url).pathname);
        const folder = (key) => key.replace(/\/[^/]+$/, '');
        for (const key of all.filter((name) => name.endsWith('/share'))) {
            const { time, files, title, text, url } = await (await cache.match(key)).json();
            if (Date.now() - time > this.maxAge) continue;
            waiting.keys.push(...all.filter((name) => folder(name) === folder(key)));
            for (const [index, { name, type }] of files.entries()) {
                const stored = await cache.match(`${folder(key)}/${index}`);
                if (stored) waiting.files.push(new File([await stored.blob()], name || i18n.t('received_file_name'), { type }));
            }
            const lines = [...new Set([title, text, url].map((line) => line.trim()).filter(Boolean))];
            // With files the text only describes them.
            if (!files.length && lines.length) {
                const stamp = new Date(time - new Date(time).getTimezoneOffset() * 60000).toISOString().slice(0, 19).replace('T', ' ').replaceAll(':', '-');
                waiting.files.push(new File([lines.join('\n') + '\n'], `${i18n.t('received_text_name')} ${stamp}.txt`, { type: 'text/plain' }));
            }
        }
        // Expired and incomplete entries; a share that is arriving right now is younger.
        const outdated = all.filter((key) => !waiting.keys.includes(key) && Date.now() - Number(folder(key).split('/').pop().split('-')[0]) > this.maxAge);
        await Promise.all(outdated.map((key) => cache.delete(key)));
        return waiting;
    },
    async remove(keys) {
        const cache = await this.open();
        if (cache) await Promise.all(keys.map((key) => cache.delete(key)));
    },
    async clear() {
        if (typeof caches !== 'undefined') await caches.delete(this.cacheName());
    }
};

/** Installing eXtplorer as an app. */
const WebApp = (() => {
    let prompt = null;
    const listeners = [];
    const update = () => listeners.forEach((listener) => listener());
    window.addEventListener('beforeinstallprompt', (event) => {
        // The entry in the user menu offers it instead of a banner over the files.
        event.preventDefault();
        prompt = event;
        update();
    });
    window.addEventListener('appinstalled', () => { prompt = null; update(); });

    const installed = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    // Safari on phones and tablets has no request for this, only its own menu.
    const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    return {
        /** Browsers allow workers only over HTTPS and on the own computer. */
        async register() {
            if (!window.isSecureContext || !navigator.serviceWorker) return;
            const query = new URLSearchParams({ v: window.appVersion, index: window.routeBaseUrl === window.baseUrl ? '0' : '1' });
            await navigator.serviceWorker.register(window.baseUrl + 'sw.js?' + query, { scope: new URL(window.baseUrl).pathname });
        },
        onChange: (listener) => listeners.push(listener),
        installable: () => !installed() && (Boolean(prompt) || (window.isSecureContext && isIos())),
        async install() {
            if (!prompt) {
                await Swal.fire({ icon: 'info', title: i18n.t('app_install'), text: i18n.t('app_install_ios'), confirmButtonText: i18n.t('close') });
                return;
            }
            const current = prompt;
            prompt = null;
            update();
            await current.prompt();
        }
    };
})();
