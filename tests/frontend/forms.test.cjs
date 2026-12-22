const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = (file) => fs.readFileSync('public/assets/js/' + file, 'utf8');

function sessions(api = {}) {
    const context = vm.createContext({
        Vue: { ref: (value) => ({ value }) }, Api: api, document: { getElementById: () => null },
        Swal: { fire: async () => ({ isConfirmed: true }) },
        i18n: { t: (key, params) => key === 'session_device' ? `${params.browser} on ${params.system}` : key }
    });
    vm.runInContext(source('profile/sessions.js'), context);
    const calls = [];
    const notices = { create: () => ({ type: '', text: '' }), clear: () => calls.push('clear') };
    context.notices = notices;
    return { ...vm.runInContext('useProfileSessions((key) => key, notices)', context), calls };
}

test('devices are named after browser and system', () => {
    const { deviceSessionName } = sessions();
    const names = {
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 Edg/140.0': 'Edge on Windows',
        'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36': 'Chrome on Android',
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605 (KHTML, like Gecko) Version/18.0 Safari/604.1': 'Safari on iPhone',
        'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0': 'Firefox on Linux',
        'curl/8': 'session_device_unknown', '': 'session_device_unknown'
    };
    for (const [agent, name] of Object.entries(names)) assert.equal(deviceSessionName({ user_agent: agent }), name);
});

test('ending a device clears earlier messages and reloads the list', async () => {
    const requests = [];
    const list = sessions({ delete: async (path) => requests.push(path), get: async (path) => { requests.push(path); return { items: [{ id: 'b' }] }; } });
    await list.endDeviceSession({ id: 'a/1' });
    assert.deepEqual(requests, ['profile/sessions/a%2F1', 'profile/sessions']);
    assert.deepEqual(list.calls, ['clear']);
    assert.equal(list.deviceSessions.value.length, 1);
    assert.equal(list.deviceSessionsMessage.type, 'success');
});

test('a reversed log period is reported and not requested', () => {
    const context = vm.createContext({ AdminShared: {}, document: { getElementById: () => null } });
    vm.runInContext(source('components/AdminLogs.js') + ';globalThis.component = AdminLogs', context);
    const range = (from, to) => context.component.computed.dateRangeError.call({ logFilters: { date_from: from, date_to: to }, t: (key) => key });
    assert.equal(range('2026-12-20', '2026-12-10'), 'admin_logs_range_error');
    for (const [from, to] of [['2026-12-10', '2026-12-10'], ['2026-12-10', ''], ['', '2026-12-10']]) assert.equal(range(from, to), '');
});

test('mail settings mark the field that is wrong', () => {
    const context = vm.createContext({ AdminShared: {} });
    vm.runInContext(source('components/AdminSettings.js') + ';globalThis.component = AdminSettings', context);
    const errors = (settings) => Object.keys(context.component.computed.fieldErrors.call({ settings: { email_protocol: 'smtp', smtp_port: 587, ...settings }, t: (key) => key }));
    assert.deepEqual(errors({ email_from: 'nobody', smtp_host: 'smtp.example.test' }), ['email_from']);
    assert.deepEqual(errors({ email_from: '', smtp_host: 'https://smtp.example.test' }), ['smtp_host']);
    assert.deepEqual(errors({ email_from: 'a@example.test', smtp_host: '[::1]' }), []);
    assert.deepEqual(errors({ email_from: 'a@example.test', smtp_host: 'https://x', email_protocol: 'sendmail' }), []);
});
