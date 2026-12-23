#!/usr/bin/env node

// Stateful HTTP fuzzing against a disposable instance on loopback.
// Usage: node tests/security/http-fuzz.cjs [seconds] [seed]
// Two tenants run random, partly hostile operation sequences. A failure prints the seed and the last requests.

const crypto = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn } = require('node:child_process');

const repository = path.resolve(__dirname, '../..');
const seconds = Number(process.argv[2] || 30);
const seed = Number(process.argv[3] || crypto.randomInt(2 ** 31));
const canary = 'CANARY-' + crypto.randomBytes(12).toString('hex');
const adminPassword = 'Fuzz-Admin-Password!2026';
const initialPassword = 'Fuzz-Initial-Password!2026';
const userPassword = 'Fuzz-User-Password!2026';

function generator(state) {
    return () => {
        state = (state + 0x6D2B79F5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** Damaged and oversized archives and images, placed in the tenant's folder as if they had been uploaded. */
function hostileFiles(home, random) {
    const build = String.raw`
        $home = $argv[1];
        $image = imagecreatetruecolor(64, 64); imagepng($image, "$home/base.png"); imagejpeg($image, "$home/base.jpg");
        $zip = new ZipArchive(); $zip->open("$home/base.zip", ZipArchive::CREATE);
        $zip->addFromString("dir/ok.txt", "ok"); $zip->addFromString("../../../../outside/zip.txt", "escaped"); $zip->close();
        $zip = new ZipArchive(); $zip->open("$home/clean.zip", ZipArchive::CREATE); $zip->addFromString("dir/ok.txt", str_repeat("ok", 500)); $zip->close();
        $zip = new ZipArchive(); $zip->open("$home/bomb.zip", ZipArchive::CREATE); $zip->addFromString("zero.txt", str_repeat("0", 50000000)); $zip->close();
        $tar = new PharData("$home/clean.tar"); $tar->addFromString("dir/ok.txt", "ok");
    `;
    execFileSync('php', ['-r', build, home], { stdio: 'pipe' });
    // A valid header that announces 60000 x 60000 pixels.
    const huge = fs.readFileSync(path.join(home, 'base.png'));
    huge.writeUInt32BE(60000, 16);
    huge.writeUInt32BE(60000, 20);
    fs.writeFileSync(path.join(home, 'huge.png'), huge);
    const names = ['base.png', 'huge.png', 'base.zip', 'clean.zip', 'bomb.zip', 'clean.tar'];
    for (const source of ['base.png', 'base.jpg', 'clean.zip', 'base.zip', 'clean.tar']) {
        for (let index = 0; index < 8; index++) {
            const bytes = fs.readFileSync(path.join(home, source));
            for (let change = 0; change < 1 + index; change++) bytes[Math.floor(random() * bytes.length)] = Math.floor(random() * 256);
            const name = `damaged-${index}-${source}`;
            fs.writeFileSync(path.join(home, name), index === 7 ? bytes.subarray(0, bytes.length >> 1) : bytes);
            names.push(name);
        }
    }
    return names.map((name) => 'Home/' + name);
}

class Client {
    constructor(base, name) {
        this.base = base;
        this.name = name;
        this.cookies = new Map();
        this.csrf = '';
        this.history = [];
    }

    async send(method, route, body, headers = {}) {
        const form = body instanceof FormData || body instanceof URLSearchParams;
        const response = await fetch(this.base + route, {
            method, redirect: 'manual',
            headers: {
                Cookie: [...this.cookies].map(([key, value]) => `${key}=${value}`).join('; '),
                ...(this.csrf ? { 'X-CSRF-TOKEN': this.csrf } : {}),
                ...(body !== undefined && !form ? { 'Content-Type': 'application/json' } : {}),
                ...headers,
            },
            body: body === undefined || form ? body : JSON.stringify(body),
        });
        for (const cookie of response.headers.getSetCookie()) {
            const [pair] = cookie.split(';');
            this.cookies.set(pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1));
        }
        this.csrf = response.headers.get('X-CSRF-HASH') || this.csrf;
        const text = await response.text();
        this.history.push(`${this.name} ${method} ${route} ${form ? '[form]' : JSON.stringify(body) ?? ''} -> ${response.status}`.slice(0, 400));
        if (this.history.length > 12) this.history.shift();
        let json = null;
        try { json = JSON.parse(text); } catch { /* binary or HTML */ }
        return { status: response.status, text, json, csrf: response.headers.has('X-CSRF-HASH') };
    }

    async login(password, initialPassword = null) {
        const page = await this.send('GET', 'login');
        const field = page.text.match(/name="(csrf[^"]*)"[^>]*value="([^"]+)"/);
        const form = new URLSearchParams({ username: this.name, password: initialPassword ?? password, mode: 'local', ...(field ? { [field[1]]: field[2] } : {}) });
        await this.send('POST', 'login/auth', form);
        // Accounts created by an administrator must choose their own password first.
        let listing = await this.send('GET', 'api/ls?path=');
        if (initialPassword) {
            await this.send('GET', 'api/profile/details');
            await this.send('PUT', 'api/profile/password', { old_password: initialPassword, password });
            listing = await this.send('GET', 'api/ls?path=');
        }
        if (listing.status !== 200) throw new Error(`Sign-in failed for ${this.name}: ${listing.status}`);
    }

    async withStepUp(action, password, method, route, body) {
        const grant = await this.send('POST', 'api/security/step-up', { action, password });
        const result = await this.send(method, route, body, { 'X-Extplorer-Step-Up': grant.json?.token || '' });
        if (result.status >= 300) throw new Error(`${route}: ${result.status} ${result.text.slice(0, 200)}`);
        return result;
    }
}

function assert(condition, message) {
    if (!condition) throw new Error(message);
}

async function fuzz(client, random, until, ownMarker, foreignMarker, damaged) {
    const pick = (list) => list[Math.floor(random() * list.length)];
    const names = ['a', 'b', 'c.txt', 'd.txt', 'e.zip', 'ü ö.txt', '%2e%2e', '-rf', 'x'.repeat(255), 'x'.repeat(300)];
    const hostile = ['..', '../..', 'Home/../../outside', '/etc/passwd', 'Home/./a', 'Home//a', 'Home/a\u0000.txt', 'Home\\..\\..\\outside',
        '%2e%2e/%2e%2e', 'Home/shell.php', 'Home/.htaccess', '//host/share', 'C:/Windows', '', '/', 'Nope/a', 'Home/link/canary.txt'];
    const odd = [null, 0, -1, true, [], {}, ['Home/a'], { path: 'Home/a' }, 1e308, '\ud800', '0', 'A'.repeat(20000)];
    const file = () => 'Home/' + Array.from({ length: 1 + Math.floor(random() * 3) }, () => pick(names)).join('/');
    // Remember what exists so that most sequences reach the operation instead of stopping at "not found".
    const known = ['Home', ...damaged];
    const remember = (item) => { if (typeof item === 'string') known.push(item); if (known.length > 80) known.splice(1, 1); };
    const value = () => { const roll = random(); return roll < 0.5 ? pick(known) : roll < 0.8 ? file() : roll < 0.93 ? pick(hostile) : pick(odd); };
    const inShare = () => (random() < 0.6 ? '' : pick(['a', 'b', 'c.txt', 'dir', ...hostile]));
    let version = null;
    const query = (item) => encodeURIComponent(typeof item === 'string' ? item.toWellFormed() : JSON.stringify(item));
    const shares = [];
    const statuses = new Map();
    const succeeded = new Map();
    let requests = 0;
    const operations = [
        () => ['GET', `api/ls?path=${query(value())}&showHidden=1`],
        () => ['GET', `api/content?path=${query(value())}`],
        () => ['GET', `api/download?path=${query(value())}&inline=${pick(['0', '1', ''])}`],
        () => ['GET', `api/thumb?path=${query(value())}`],
        () => ['GET', `api/search?q=${query(pick(['a', '..', 'canary', '%']))}`],
        () => ['GET', `api/dirsize?path=${query(value())}`],
        () => ['GET', `api/versions/list?path=${query(value())}`],
        () => ['GET', 'api/trash/list'],
        () => ['GET', 'api/share/list'],
        () => ['POST', 'api/save', { path: value(), content: random() < 0.9 ? ownMarker : pick(odd) }],
        () => ['POST', 'api/save', { path: value(), content: ownMarker }],
        () => ['POST', 'api/mkdir', { path: value() }],
        () => ['POST', 'api/mkdir', { path: value() }],
        () => ['POST', 'api/mv', { from: value(), to: value() }],
        () => ['POST', 'api/cp', { from: value(), to: value() }],
        () => ['POST', 'api/rm', { path: value() }],
        () => ['POST', 'api/chmod', { path: value(), mode: pick(['0644', '0755', '0755', '0700', '9999', -1, null, []]) }],
        () => ['POST', 'api/archive', { paths: [value(), value()], name: pick(['e.zip', 'e.tar', '../e.zip', 'e.php', null]), cwd: pick(['Home', 'Home/a', '..', '']) }],
        () => ['POST', 'api/extract', { path: value(), cwd: pick(['Home', 'Home/b', '..', null]) }],
        () => ['GET', `api/thumb?path=${query(pick(damaged))}`],
        () => ['GET', `api/archive/contents?path=${query(pick([...damaged, value()]))}`],
        () => ['POST', 'api/extract', { path: pick(damaged), cwd: pick(['Home', 'Home/b']) }],
        () => ['POST', 'api/share/create', { path: value(), mode: pick(['read', 'upload', 'x', null]), expires: pick([null, 0, 'x', 4102444800]) }],
        () => ['POST', 'api/share/delete', { hash: random() < 0.2 && shares.length > 4 ? shares.shift() : pick(['x', null, []]) }],
        () => ['POST', 'api/trash/restore', { id: pick(['x', '../x', null, []]) }],
        () => ['POST', 'api/trash/restore', { id: client.trash?.shift() ?? 'x' }],
        () => ['POST', 'api/versions/restore', version ?? { path: 'Home/c.txt', version_id: 'x' }],
        () => ['GET', `api/versions/list?path=${query(pick(known))}`],
        () => ['POST', 'api/save', { path: pick(['Home/c.txt', 'Home/d.txt']), content: ownMarker + random() }],
        () => ['POST', 'api/versions/restore', { path: value(), version_id: pick(['../x', 'x', null]) }],
        () => ['POST', 'api/upload/session', { path: pick(['Home', 'Home', '..', null]), filename: pick(names), totalSize: pick([1, 5, 5, -1, 'x', 1e15]), chunkSize: pick([65536, 65536, 0]), totalChunks: 1 }],
        () => ['PUT', 'api/profile/folder-labels', { labels: { [String(value())]: pick(['red', 'x', null, []]) } }],
        () => ['GET', `s/${pick([...shares, 'x', '../x'])}/ls?path=${query(inShare())}`],
        () => ['GET', `s/${pick([...shares, 'x'])}/download?path=${query(inShare())}`],
        () => ['GET', pick(['api/users', 'api/settings', 'api/logs', 'api/system']), undefined, true],
        () => ['POST', 'api/settings', { default_language: 'de' }, true],
    ];
    while (Date.now() < until) {
        const [method, route, body, forbidden] = pick(operations)();
        const { status, text, json, csrf } = await client.send(method, route, body);
        requests++;
        statuses.set(status, (statuses.get(status) || 0) + 1);
        const operation = `${method} ${route.split('?')[0].replace(/^s\/[^/]+(?:\/\.\.)?|^s\/\.\.\/x/, 's/*')}`;
        succeeded.set(operation, (succeeded.get(operation) || 0) + (status < 300 ? 1 : 0));
        assert(status < 500, `Server error ${status}: ${text.slice(0, 300)}`);
        assert(status !== 401 && status !== 302, 'The session ended unexpectedly.');
        assert(!text.includes(canary), 'Content outside the storage was disclosed.');
        assert(!text.includes(foreignMarker), 'Content of another tenant was disclosed.');
        assert(!/Stack trace|on line \d+|Warning: |Uncaught /.test(text), `Internal details disclosed: ${text.slice(0, 300)}`);
        assert(method === 'GET' || csrf, 'The response to a change does not carry the next CSRF token.');
        assert(!forbidden || status === 403, `Administrative route returned ${status}.`);
        if (status < 300 && ['api/save', 'api/mkdir', 'api/cp', 'api/mv'].includes(route)) remember(body.path ?? body.to);
        if (route.startsWith('api/versions/list') && json?.versions?.length) version = { path: decodeURIComponent(route.split('path=')[1]), version_id: json.versions[0].id };
        if (route === 'api/share/create' && json?.share?.hash) shares.push(json.share.hash);
        if (route === 'api/rm' && json?.trash_id) (client.trash ??= []).push(json.trash_id);
    }
    return { requests, statuses: Object.fromEntries([...statuses].sort()), succeeded: Object.fromEntries([...succeeded].sort()) };
}

/** Parallel anonymous uploads must not exceed the limit that each of them checks on its own. */
async function quota(admin, base) {
    await admin.withStepUp('settings.update', adminPassword, 'POST', 'api/settings',
        { allow_public_uploads: true, share_upload_max_files: 5, share_upload_quota_mb: 1, share_upload_allowed_extensions: [] });
    await admin.send('POST', 'api/mkdir', { path: 'Home/dropbox' });
    const created = await admin.send('POST', 'api/share/create', { path: 'Home/dropbox', mode: 'upload' });
    const hash = created.json?.share?.hash;
    assert(hash, `Upload share was not created: ${created.text.slice(0, 200)}`);
    const visitors = await Promise.all(Array.from({ length: 16 }, async (_, index) => {
        const visitor = new Client(base, `visitor-${index}`);
        const page = await visitor.send('GET', `s/${hash}`);
        visitor.csrf = page.text.match(/csrf[^\n]*?['"]([a-f0-9]{32,})['"]/i)?.[1] || visitor.csrf;
        return visitor;
    }));
    const results = await Promise.all(visitors.map((visitor, index) => {
        const form = new FormData();
        form.append('file', new Blob([Buffer.alloc(100000, 'q')]), `file-${index}.txt`);
        return visitor.send('POST', `s/${hash}/upload`, form);
    }));
    const accepted = results.filter((result) => result.status < 300).length;
    assert(accepted === 5, `The share accepted ${accepted} instead of 5 files: ${results.map((result) => result.status).join(' ')} ${results.at(-1).text.slice(0, 200)}`);
    return accepted;
}

(async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'extplorer-fuzz-'));
    const writable = path.join(root, 'writable');
    for (const directory of ['logs', 'cache', 'config', 'session', 'runtime']) fs.mkdirSync(path.join(writable, directory), { recursive: true });
    fs.mkdirSync(path.join(root, 'outside'));
    fs.writeFileSync(path.join(root, 'outside/canary.txt'), canary);
    const port = await new Promise((resolve) => {
        const probe = net.createServer().listen(0, '127.0.0.1', () => { const free = probe.address().port; probe.close(() => resolve(free)); });
    });
    const base = `http://127.0.0.1:${port}/`;
    const env = { ...process.env, PHP_CLI_SERVER_WORKERS: '6', CI_ENVIRONMENT: 'production', EXTPLORER_WRITE_PATH: writable, EXTPLORER_BASE_URL: base,
        EXTPLORER_ADMIN_USER: 'fuzz-admin', EXTPLORER_ADMIN_PASS: adminPassword, EXTPLORER_ENCRYPTION_KEY: crypto.randomBytes(32).toString('hex'),
        'app.indexPage': '', 'app.forceGlobalSecureRequests': 'false', 'cookie.secure': 'false',
        NATIVE_PUBLIC: path.join(repository, 'public'), NATIVE_PREFIX: '/' };
    // The environment above must win over a developer's .env file.
    execFileSync('php', ['-d', 'variables_order=EGPCS', 'spark', 'admin:bootstrap'], { cwd: repository, env, stdio: 'pipe' });
    const server = spawn('php', ['-d', 'variables_order=EGPCS', '-S', `127.0.0.1:${port}`, path.join(repository, 'tests/e2e/native-router.php')], { cwd: repository, env, stdio: 'ignore', detached: true });
    const clients = [];
    try {
        for (let attempt = 0; attempt < 50; attempt++) {
            try { if ((await fetch(base + 'health')).ok) break; } catch { /* starting */ }
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        const admin = new Client(base, 'fuzz-admin');
        clients.push(admin);
        await admin.login(adminPassword);
        for (const name of ['fuzz-alice', 'fuzz-bob']) {
            await admin.withStepUp('user.create', adminPassword, 'POST', 'api/users', { username: name, password: initialPassword, role: 'user', home_dir: `/${name}` });
            const client = new Client(base, name);
            clients.push(client);
            await client.login(userPassword, initialPassword);
            const home = path.join(writable, 'file_manager_root', name);
            fs.mkdirSync(home, { recursive: true });
            // Links that another process left in the storage must never be followed.
            fs.symlinkSync(path.join(root, 'outside'), path.join(home, 'link'));
        }
        const accepted = await quota(admin, base);
        const damaged = clients.slice(1).map((client, index) => hostileFiles(path.join(writable, 'file_manager_root', client.name), generator(seed + 100 + index)));
        const until = Date.now() + seconds * 1000;
        const markers = clients.slice(1).map(() => 'MARKER-' + crypto.randomBytes(8).toString('hex'));
        const results = await Promise.all(clients.slice(1).map((client, index) =>
            fuzz(client, generator(seed + index), until, markers[index], markers[1 - index], damaged[index])));
        assert(fs.readdirSync(path.join(root, 'outside')).join() === 'canary.txt'
            && fs.readFileSync(path.join(root, 'outside/canary.txt'), 'utf8') === canary, 'Files outside the storage were changed.');
        assert(fs.readdirSync(root).sort().join() === 'outside,writable', 'Files were created outside the storage.');
        process.stdout.write(`HTTP fuzzing passed (seed ${seed}); parallel uploads accepted: ${accepted} of 16.\n${results.map((result) => JSON.stringify(result)).join('\n')}\n`);
    } catch (error) {
        process.stderr.write(`HTTP fuzzing failed (seed ${seed}): ${error.message}\n${clients.flatMap((client) => client.history).join('\n')}\n`);
        const logs = path.join(writable, 'logs');
        for (const file of fs.readdirSync(logs)) process.stderr.write(fs.readFileSync(path.join(logs, file), 'utf8').slice(-3000));
        process.exitCode = 1;
    } finally {
        try { process.kill(-server.pid); } catch { /* already stopped */ }
        execFileSync('chmod', ['-R', 'u+rwX', root]);
        fs.rmSync(root, { recursive: true, force: true });
    }
})();
