const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

/** A section of the admin console without its template, with the shared helpers mixed in. */
function section(name, { answer = {} } = {}) {
    const dialogs = [];
    const context = vm.createContext({
        TextEncoder, setTimeout, window: { username: 'root', matchMedia: () => ({ matches: false }) }, document: { getElementById: () => null },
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
    for (const file of ['storage-names.js', 'admin-shared.js', 'components/AdminLogs.js']) vm.runInContext(fs.readFileSync('public/assets/js/' + file, 'utf8'), component);
    const { methods } = vm.runInContext('AdminLogs', component);
    const context = { ...methods, t: (key, fallback, params) => key + (params ? JSON.stringify(params) : '') };
    const home = (path) => vm.runInContext('StorageNames', component).path(path);
    assert.notEqual(home('Home/a'), 'Home/a');
    assert.equal(context.logDetails({ path: 'System Settings Updated', details: '' }), '');
    assert.equal(context.logDetails({ path: 'Home/a', details: 'To: Home/b' }), `${home('Home/a')} · log_detail_to{"value":"${home('Home/b')}"}`);
    assert.equal(context.logDetails({ path: 'Home/a', details: 'Something else' }), `${home('Home/a')} · Something else`);
    assert.deepEqual([context.logUser('Public'), context.logUser('anna')], ['log_user_public', 'anna']);
    const messages = JSON.parse(fs.readFileSync('public/assets/i18n/en.json', 'utf8'));
    for (const action of vm.runInContext('LOG_ACTIONS', component)) assert.ok(messages[context.actionLabel(action)], action);
    const details = vm.runInContext('[...Object.values(LOG_DETAILS), ...LOG_DETAIL_VALUES.map(([, key]) => key)].filter(Boolean)', component);
    for (const key of details) assert.ok(messages[key], key);
});

test('the permissions of a user follow the chosen role and groups', () => {
    const { view } = section('AdminUsers');
    view.rolesList = { user: ['read', 'write'], viewer: ['read'], admin: ['*', 'read'], sharer: ['share'] };
    view.groupsList = { team: ['sharer'] };
    view.editingUser = { role: 'viewer', groups: ['team'] };
    assert.deepEqual(Array.from(view.selectedPermissions), ['read', 'share']);
    view.editingUser.role = 'admin';
    assert.deepEqual(Array.from(view.selectedPermissions), ['*']);
});

test('file extensions are unified or reported at their field', () => {
    const { view } = section('AdminUsers');
    const plain = (value) => JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(view.extensionList('jpg; .PNG / *.pdf')), { extensions: ['jpg', 'png', 'pdf'], invalid: [] });
    assert.deepEqual(plain(view.extensionList('jpg, b?d')), { extensions: ['jpg'], invalid: ['b?d'] });
});

test('an error of the server appears at the field it concerns', async () => {
    const { view, context } = section('AdminUsers');
    context.Api.post = async () => { throw Object.assign(new Error('taken'), { key: 'error_user_exists' }); };
    await view.showAddForm();
    Object.assign(view.editingUser, { username: 'anna', password: 'long-enough-password', home_dir: '/anna' });
    await view.saveUser();
    assert.equal(view.fieldErrors.username, 'taken');
    assert.equal(view.formError, null);
});

test('a role without permissions is saved only after a question', async () => {
    const { view, dialogs, context } = section('AdminRoles');
    const saved = [];
    context.Api.post = async (path, body) => { saved.push(body.name); };
    await view.showAddRoleForm();
    view.editingRole.name = 'Prüfer/in';
    await view.saveRole();
    assert.equal(view.formError, 'error_role_name_invalid');
    view.editingRole.name = 'guests';
    await view.saveRole();
    assert.equal(dialogs.length, 1);
    assert.deepEqual(saved, []);
});

test('the log reads structured events and changed settings aloud', () => {
    const { view, context } = section('AdminLogs');
    const texts = { log_outcome_failed: 'Failed', error_smtp_target_denied: 'Not allowed', admin_settings_tab_email: 'Email', admin_settings_tab_sharing: 'Sharing' };
    context.i18n.t = (key) => texts[key] || key;
    assert.equal(view.logText('{"reason":"smtp_target_denied","outcome":"failed"}'), 'Failed · Not allowed');
    assert.equal(view.logText('{"reason":null,"outcome":"failed"}'), 'Failed');
    assert.equal(view.logText('{"provider":"corp","outcome":"failed"}'), 'Failed · provider: corp');
    assert.equal(view.logText('Areas: email, sharing'), 'Email, Sharing');
});

test('only roles within the own rights can be chosen', async () => {
    const { view, context } = section('AdminUsers');
    context.window.userPermissions = ['read', 'admin_users'];
    view.rolesList = { admin: ['*'], user: ['read', 'write'], viewer: ['read'] };
    view.groupsList = { Editors: ['user'], Guests: ['viewer'] };
    assert.deepEqual(['admin', 'user', 'viewer'].filter((role) => view.mayGrant([role])), ['viewer']);
    assert.equal(view.hasLimitedChoice, true);
    await view.showAddForm();
    assert.equal(view.editingUser.role, 'viewer');
    context.window.userPermissions = ['*'];
    assert.equal(view.hasLimitedChoice, false);
});

test('a lock against guessing can be ended without saving the form', async () => {
    const { view, context } = section('AdminUsers');
    const sent = [];
    context.Api.put = async (path, data) => { sent.push([path, { ...data }]); };
    context.Api.get = async () => [];
    view.toastSuccess = () => {};
    await view.editUser({ username: 'anna', role: 'user', home_dir: '/anna', groups: [], locked_until: Date.now() / 1000 + 600, failed_login_count: 5 });
    assert.equal(view.isLocked(view.editingUser), true);
    await view.unlock();
    assert.deepEqual(sent, [['users/anna', { locked_until: 0, failed_login_count: 0 }]]);
    assert.equal(view.isLocked(view.editingUser), false);
    assert.equal(view.hasUnsavedChanges(), false);
});

test('a change to the own rights rebuilds the page, or leaves it without access', async () => {
    const { view, dialogs, context } = section('AdminRoles');
    let reloaded = 0;
    context.window.location = { href: '', reload: () => { reloaded++; } };
    context.Api.route = (path) => '/' + path;
    const stored = {};
    context.sessionStorage = { setItem: (key, value) => { stored[key] = value; } };
    assert.equal(await view.followOwnChange({ own_rights_changed: false, sign_in_again: false }), false);
    assert.equal(await view.followOwnChange({ own_rights_changed: true, admin_access: true }, 'Role saved.'), true);
    assert.equal(stored.adminSaved, 'Role saved.');
    assert.deepEqual([reloaded, dialogs.length], [1, 0]);
    assert.equal(await view.followOwnChange({ own_rights_changed: true, admin_access: false }), true);
    assert.deepEqual([reloaded, dialogs.length, context.window.location.href], [1, 1, '/']);
});
