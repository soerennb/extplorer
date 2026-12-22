const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

/** A section of the admin console without its template, with the shared helpers mixed in. */
function section(name, { answer = {} } = {}) {
    const dialogs = [];
    const context = vm.createContext({
        TextEncoder, setTimeout, window: { username: 'root' }, document: { getElementById: () => null },
        i18n: { t: (key) => key }, Api: {}, Swal: { fire: async (options) => { dialogs.push(options); return answer; } }
    });
    for (const file of ['password-rules.js', 'admin-shared.js', `components/${name}.js`]) {
        vm.runInContext(fs.readFileSync(`public/assets/js/${file}`, 'utf8'), context, { filename: file });
    }
    const shared = vm.runInContext('AdminShared', context);
    const options = vm.runInContext(name, context);
    const view = { $options: options, $el: { querySelector: () => null }, $nextTick(callback) { callback(); }, ...shared.data(), ...options.data(), ...shared.methods, ...options.methods };
    for (const [key, get] of Object.entries(options.computed || {})) Object.defineProperty(view, key, { get });
    return { view, dialogs, context };
}

test('a changed form is not left without a question', async () => {
    const { view, dialogs } = section('AdminUsers');
    await view.editUser({ username: 'anna', role: 'user', home_dir: '/anna', groups: [] });
    assert.equal(view.hasUnsavedChanges(), false);
    view.editingUser.role = 'viewer';
    assert.equal(view.hasUnsavedChanges(), true);
    await view.editUser({ username: 'ben', role: 'user' });
    assert.equal(dialogs.length, 1);
    assert.equal(view.editingUser.username, 'anna');
});

test('the user list names the role and a blocked account', () => {
    const { view } = section('AdminUsers');
    view.users = [{ username: 'anna', role: 'viewer', home_dir: '/' }, { username: 'ben', role: 'user', home_dir: '/' }];
    view.searchQuery = 'viewer';
    assert.deepEqual(Array.from(view.filteredUsers, (user) => user.username), ['anna']);
    assert.notEqual(view.userStatus({ disabled: true }), '');
    assert.equal(view.userStatus({ disabled: false, locked_until: 0 }), '');
    view.rolesList = { admin: [], user: [] };
    view.editingUser = { role: 'viewer' };
    assert.deepEqual(Array.from(view.roleNames), ['admin', 'user', 'viewer']);
});

test('editing a role drops permissions that the server would reject', async () => {
    const { view } = section('AdminRoles');
    view.permissionCatalog = ['read', 'write'];
    await view.editRole('viewer', ['read', 'download']);
    assert.deepEqual(Array.from(view.editingRole.perms), ['read']);
    assert.deepEqual(Array.from(view.editingRole.unknown), ['download']);
});

test('password rules match the server and repeated characters are weak', () => {
    const { context } = section('AdminUsers');
    const rules = vm.runInContext('PasswordRules', context);
    assert.equal(rules.isValid('short'), false);
    assert.equal(rules.isValid(' '.repeat(12)), false);
    assert.equal(rules.isValid('ä'.repeat(40)), false);
    assert.equal(rules.isValid('aaaaaaaaaaaa'), true);
    assert.equal(rules.strength('aaaaaaaaaaaa'), 1);
    assert.equal(rules.strength('Kork-Zebra-92-Mantel'), 4);
});

test('the audit log shows actions, details and visitors in the language of the interface', () => {
    const component = vm.createContext({ window: {}, i18n: { t: (key, params) => key + (params && Object.keys(params).length ? JSON.stringify(params) : '') }, Api: {}, Swal: {} });
    for (const file of ['admin-shared.js', 'components/AdminLogs.js']) vm.runInContext(fs.readFileSync('public/assets/js/' + file, 'utf8'), component);
    const { methods } = vm.runInContext('AdminLogs', component);
    const context = { ...methods, t: (key, fallback, params) => key + (params ? JSON.stringify(params) : '') };
    assert.equal(context.logDetails({ path: 'System Settings Updated', details: '' }), '');
    assert.equal(context.logDetails({ path: 'Home/a', details: 'To: Home/b' }), 'Home/a · log_detail_to{"value":"Home/b"}');
    assert.equal(context.logDetails({ path: 'Home/a', details: 'Something else' }), 'Home/a · Something else');
    assert.deepEqual([context.logUser('Public'), context.logUser('anna')], ['log_user_public', 'anna']);
    const messages = JSON.parse(fs.readFileSync('public/assets/i18n/en.json', 'utf8'));
    for (const action of vm.runInContext('LOG_ACTIONS', component)) assert.ok(messages[context.actionLabel(action)], action);
    const details = vm.runInContext('[...Object.values(LOG_DETAILS), ...LOG_DETAIL_VALUES.map(([, key]) => key)].filter(Boolean)', component);
    for (const key of details) assert.ok(messages[key], key);
});
