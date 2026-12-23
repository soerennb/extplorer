const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { createElement } = require('./fake-element.js');

const read = (file) => fs.readFileSync('public/assets/js/' + file, 'utf8');
const messages = JSON.parse(fs.readFileSync('public/assets/i18n/de.json', 'utf8'));
const i18n = { locale: 'de', t: (key, params = {}) => Object.entries(params).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), messages[key] || key) };

function page({ fetch = async () => ({}) } = {}) {
    const fired = [];
    const listeners = {};
    class Swal { static fire(params) { fired.push(params); return new Promise(() => {}); } }
    const window = { Swal, i18n, baseUrl: 'https://files.test/', location: { pathname: '/', search: '', href: '' }, open: () => ({}),
        addEventListener: (name, listener) => { listeners[name] = listener; }, removeEventListener: (name) => { delete listeners[name]; } };
    const context = vm.createContext({ window, Swal, i18n, fetch, URL, console, Intl, setTimeout, clearTimeout, store: { progress: '' }, document: { addEventListener() {}, createElement } });
    for (const file of ['safe-alerts.js', 'api.js', 'format.js', 'storage-names.js', 'app-dialogs.js']) vm.runInContext(read(file), context);
    return { fired, listeners, Swal, Api: vm.runInContext('Api', context), AppDialogs: vm.runInContext('AppDialogs', context), formatBytes: vm.runInContext('formatBytes', context) };
}

test('server failures appear in the language of the interface', () => {
    const { Api } = page();
    const payload = { error: 'invalid_request', messages: { error: 'File not found: [redacted]' }, message_key: 'error_file_missing', message_params: { name: 'p1.txt' } };
    assert.match(Api.errorFromPayload(payload), /^„p1\.txt“ wurde nicht gefunden/);
    assert.equal(Api.errorFromPayload({ error: 'invalid_request', messages: { error: 'Something else' }, message_key: 'error_added_later' }), 'Something else');
});

test('dialogs get translated default labels', () => {
    const { Swal, fired } = page();
    Swal.fire({ title: 'A', showCancelButton: true });
    Swal.fire({ title: 'B', showCancelButton: true, cancelButtonText: 'Zurück' });
    assert.deepEqual(fired.map((params) => params.cancelButtonText), ['Abbrechen', 'Zurück']);
});

test('a failure in the middle does not stop the remaining entries', async () => {
    const { AppDialogs, fired } = page();
    const items = ['a', 'b', 'c'].map((name) => ({ name }));
    const { done, failed, report } = await AppDialogs.forEachEntry(items, async ({ name }) => {
        if (name === 'b') throw new Error('<fehlt>');
        return name;
    });
    assert.deepEqual([...done].map(({ item }) => item.name), ['a', 'c']);
    assert.equal(failed, true);
    report();
    assert.match(fired[0].html.textContent, /2 von 3 erledigt/);
    // As a text, not as an element
    assert.equal(fired[0].html.find(({ tagName }) => tagName === 'li').textContent, 'b: <fehlt>');
});

test('the dialog about an expired session stays until the session is back', async () => {
    let signedIn = false;
    const { Api, Swal, fired, listeners } = page({ fetch: async () => ({ ok: signedIn, headers: { get: () => 'token' } }) });
    Api.handleSessionExpired({ code: 'session_expired' });
    await Swal.fire('Fehler', 'Speichern fehlgeschlagen', 'error');
    assert.equal(fired.length, 1);
    await listeners.focus();
    assert.equal(fired.length, 1, 'still signed out');
    signedIn = true;
    await listeners.focus();
    assert.equal(fired[1].titleText, messages.session_restored);
    assert.equal(listeners.focus, undefined);
});

test('sizes use the number format of the language', () => {
    const { formatBytes } = page();
    assert.equal(formatBytes(2048, 'fr'), '2 Ko');
    assert.equal(formatBytes(1.5 * 1024 ** 2, 'de'), '1,5 MB');
    assert.equal(formatBytes(1.5 * 1024 ** 2, 'en'), '1.5 MB');
    assert.equal(formatBytes(0, 'de'), '0 B');
    assert.equal(formatBytes(1024 ** 2 - 1, 'de'), '1 MB', 'never 1.024 KB');
});

test('numbers select the word form of the language', () => {
    const context = vm.createContext({ Intl });
    vm.runInContext(read('format.js'), context);
    const format = vm.runInContext('formatMessage', context);
    const sk = '{count} {count|deň|dni|dní}';
    assert.deepEqual([0, 1, 2, 4, 5, 22].map((count) => format(sk, { count }, 'sk')), ['0 dní', '1 deň', '2 dni', '4 dni', '5 dní', '22 dní']);
    assert.equal(format('{count} {count|fichier|fichiers}', { count: 0 }, 'fr'), '0 fichier');
    assert.equal(format('{count} {count|Datei|Dateien}', { count: '1' }, 'de'), '1 Datei');
    assert.equal(format('{name} in {path}', { name: '$& {path}', path: 'x' }, 'en').startsWith('$& '), true);
});
