const emptyUserErrors = () => ({ username: '', password: '', email: '', home_dir: '', allowed_extensions: '', blocked_extensions: '' });
/** Form fields in the order of the page. */
const USER_FIELDS = {
    username: 'adminUserUsername', password: 'adminUserPassword', email: 'adminUserEmail', home_dir: 'adminUserHome',
    allowed_extensions: 'adminUserAllowedExt', blocked_extensions: 'adminUserBlockedExt'
};
/** Where an answer of the server belongs. */
const USER_ERROR_FIELDS = {
    error_user_exists: 'username', error_username_invalid: 'username', error_password_policy: 'password',
    transfer_invalid_email: 'email', error_home_invalid: 'home_dir'
};
const AdminUsers = {
    mixins: [AdminShared],
    adminForm: 'editingUser',
    template: `
    <div>
        <div v-show="!editingUser">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
            <div class="flex-grow-1">
                <label class="form-label small fw-bold mb-1" for="adminUsersSearch">{{ t('admin_users_search_label', 'Search Users') }}</label>
                <input
                    type="text"
                    id="adminUsersSearch"
                    class="form-control form-control-sm"
                    v-model.trim="searchQuery"
                    :placeholder="t('admin_users_search_placeholder', 'Filter by username, role or home directory')"
                >
            </div>
            <div>
                <button class="btn btn-primary btn-sm btn-icon-label" @click="showAddForm">
                    <i class="ri-user-add-line" aria-hidden="true"></i><span>{{ t('admin_users_add', 'Add User') }}</span>
                </button>
            </div>
        </div>

        <div v-if="error" class="alert alert-danger small">{{ error }}</div>

        <div class="table-responsive admin-table-scroll">
            <table class="table table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminSectionTitle">
                <thead class="sticky-top bg-body">
                    <tr>
                        <th>{{ t('admin_users_col_username', 'Username') }}</th>
                        <th>{{ t('admin_users_col_role', 'Role') }}</th>
                        <th>{{ t('admin_users_col_groups', 'Groups') }}</th>
                        <th>{{ t('admin_users_col_home', 'Home Dir') }}</th>
                        <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="user in filteredUsers" :key="user.username">
                        <td class="fw-semibold" :data-label="t('admin_users_col_username', 'Username')">{{ user.display_name || user.username }}<span v-if="user.auth_source === 'external'" class="d-block small text-muted">{{ t('external_auth_managed') }}</span>
                            <span v-if="userStatus(user)" class="badge text-bg-danger ms-1">{{ userStatus(user) }}</span>
                            <div v-if="user.manageable === false" class="small fw-normal text-muted" :id="'adminUserLocked_' + user.username">{{ t('admin_users_not_manageable') }}</div>
                        </td>
                        <td :data-label="t('admin_users_col_role', 'Role')">{{ roleName(user.role) || '—' }}</td>
                        <td :data-label="t('admin_users_col_groups', 'Groups')">
                            <span v-for="g in (user.groups || [])" :key="g" class="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1">{{ groupName(g) }}</span>
                        </td>
                        <td class="text-muted small" :data-label="t('admin_users_col_home', 'Home Dir')">{{ user.home_dir }}</td>
                        <td class="text-end text-nowrap" :data-label="t('admin_actions', 'Actions')">
                            <button class="btn btn-sm btn-outline-primary me-1" @click="editUser(user)" :disabled="user.manageable === false" :aria-describedby="user.manageable === false ? 'adminUserLocked_' + user.username : null" :title="t('admin_users_edit_prefix', 'Edit User: ') + user.username" :aria-label="t('admin_users_edit_prefix', 'Edit User: ') + user.username">
                                <i class="ri-edit-line" aria-hidden="true"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" @click="deleteUser(user)" :disabled="user.username === currentUsername || user.manageable === false" :title="user.username === currentUsername ? t('admin_users_delete_own') : t('delete', 'Delete') + ': ' + user.username" :aria-label="t('delete', 'Delete') + ': ' + user.username">
                                <i class="ri-delete-bin-line" aria-hidden="true"></i>
                            </button>
                        </td>
                    </tr>
                    <tr v-if="filteredUsers.length === 0" class="admin-stack-empty">
                        <td colspan="5" class="text-center text-muted py-4">{{ t('admin_users_empty', 'No users match your filter.') }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>

        <div v-if="editingUser" class="card admin-form bg-body-tertiary border">
            <div class="card-body">
                <div class="d-flex align-items-center justify-content-between mb-2">
                    <h2 class="h6 mb-0">{{ isNew ? t('admin_users_add', 'Add User') : t('admin_users_edit_prefix', 'Edit User: ') + editingUser.username }}</h2>
                    <div class="small text-muted">{{ t('admin_users_changes_apply', 'Changes apply immediately on save.') }}</div>
                </div>
                <div class="row g-2">
                    <div class="col-md-6" v-if="isNew">
                        <label class="form-label small" for="adminUserUsername">
                            {{ t('admin_users_field_username', 'Username') }} <span class="text-danger" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="adminUserUsername"
                            type="text"
                            class="form-control form-control-sm"
                            :class="{ 'is-invalid': fieldErrors.username }"
                            :aria-invalid="fieldErrors.username ? 'true' : 'false'"
                            :aria-describedby="fieldErrors.username ? 'adminUserUsernameError' : 'adminUserUsernameHint'"
                            v-model="editingUser.username"
                            autocomplete="username"
                            required
                            @input="clearFieldError('username')"
                        >
                        <div v-if="fieldErrors.username" id="adminUserUsernameError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.username }}</div>
                        <div v-else id="adminUserUsernameHint" class="form-text">{{ t('admin_users_username_hint', 'Letters, numbers, dots, dashes and underscores.') }}</div>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserPassword">
                            {{ t('admin_users_field_password', 'Password') }}
                            <span v-if="isNew" class="text-danger" aria-hidden="true">*</span>
                            {{ !isNew ? t('admin_users_leave_blank', '(Leave blank to keep)') : '' }}
                        </label>
                        <div class="input-group input-group-sm">
                            <input
                                id="adminUserPassword"
                                :type="passwordVisible ? 'text' : 'password'"
                                class="form-control form-control-sm"
                                :class="{ 'is-invalid': fieldErrors.password }"
                                :aria-invalid="fieldErrors.password ? 'true' : 'false'"
                                :aria-describedby="fieldErrors.password ? 'adminUserPasswordError' : 'adminUserPasswordHint'"
                                v-model="editingUser.password"
                                :disabled="editingUser.auth_source === 'external'"
                                autocomplete="new-password"
                                :required="isNew"
                                @input="onPasswordInput"
                            >
                            <button
                                type="button"
                                class="btn btn-outline-secondary btn-sm"
                                :disabled="editingUser.auth_source === 'external'"
                                @click="passwordVisible = !passwordVisible"
                                :aria-label="passwordVisible ? t('hide_password', 'Hide password') : t('show_password', 'Show password')"
                                :aria-pressed="passwordVisible ? 'true' : 'false'"
                            >
                                <i :class="passwordVisible ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                            </button>
                        </div>
                        <div v-if="fieldErrors.password" id="adminUserPasswordError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.password }}</div>
                        <div v-else id="adminUserPasswordHint" class="form-text">{{ t(isNew ? 'admin_users_password_new_hint' : 'admin_users_password_hint') }}</div>
                        <div v-if="editingUser.password && editingUser.auth_source !== 'external'" class="mt-2" aria-live="polite">
                            <div class="d-flex align-items-center gap-2">
                                <div class="progress admin-pw-bar flex-grow-1" role="progressbar" :aria-valuenow="passwordStrength.score" aria-valuemin="0" aria-valuemax="4">
                                    <div class="progress-bar" :class="'admin-pw-score-' + passwordStrength.score + ' ' + passwordStrength.colorClass"></div>
                                </div>
                                <span class="small fw-semibold" :class="passwordStrength.textClass">{{ passwordStrength.label }}</span>
                            </div>
                            <ul class="admin-pw-rules mt-1 mb-0">
                                <li :class="passwordChecks.length ? 'text-success' : 'text-muted'">{{ t('password_rule_length', 'At least 12 characters') }}</li>
                                <li :class="passwordChecks.nonWhitespace ? 'text-success' : 'text-muted'">{{ t('admin_users_password_rule_non_whitespace', 'Contains a non-whitespace character') }}</li>
                                <li :class="passwordChecks.maxBytes ? 'text-success' : 'text-muted'">{{ t('admin_users_password_rule_max', 'At most 72 characters') }}</li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserEmail">{{ t('email_address') }}</label>
                        <input
                            id="adminUserEmail"
                            type="email"
                            maxlength="254"
                            class="form-control form-control-sm"
                            :class="{ 'is-invalid': fieldErrors.email }"
                            :aria-invalid="fieldErrors.email ? 'true' : 'false'"
                            :aria-describedby="fieldErrors.email ? 'adminUserEmailError' : 'adminUserEmailHint'"
                            v-model="editingUser.email"
                            autocomplete="off"
                            @input="clearFieldError('email')"
                        >
                        <div v-if="fieldErrors.email" id="adminUserEmailError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.email }}</div>
                        <div v-else id="adminUserEmailHint" class="form-text">{{ t('admin_users_email_hint') }}</div>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserHome">
                            {{ t('admin_users_field_home', 'Home Dir') }} <span class="text-danger" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="adminUserHome"
                            type="text"
                            class="form-control form-control-sm"
                            :class="{ 'is-invalid': fieldErrors.home_dir }"
                            :aria-invalid="fieldErrors.home_dir ? 'true' : 'false'"
                            :aria-describedby="fieldErrors.home_dir ? 'adminUserHomeError' : 'adminUserHomeHint'"
                            v-model="editingUser.home_dir"
                            :placeholder="t('admin_users_home_placeholder', 'e.g. /alice')"
                            required
                            @input="clearFieldError('home_dir')"
                        >
                        <div v-if="fieldErrors.home_dir" id="adminUserHomeError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.home_dir }}</div>
                        <template v-else>
                            <div id="adminUserHomeHint" class="form-text">{{ t('admin_users_home_hint', 'Folder inside the storage root that the user sees as Home. Use a separate folder such as /alice unless this user needs the whole root.') }}</div>
                            <div v-if="String(editingUser.home_dir || '').trim() === '/'" class="form-text text-warning-emphasis">
                                <i class="ri-alert-line me-1" aria-hidden="true"></i>{{ t('admin_users_home_root_warning', 'This grants access to the entire storage root. Use only when intended.') }}
                            </div>
                        </template>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserRole">
                            {{ t('admin_users_col_role', 'Role') }} <span class="text-danger" aria-hidden="true">*</span>
                        </label>
                        <select id="adminUserRole" class="form-select form-select-sm" v-model="editingUser.role" :disabled="editingUser.auth_source === 'external'" required aria-describedby="adminUserRoleHint" data-testid="admin-user-role">
                            <option v-for="name in roleNames" :key="name" :value="name" :disabled="!mayGrant([name])">{{ roleName(name) }}</option>
                        </select>
                        <div id="adminUserRoleHint" class="form-text">{{ t('admin_users_role_hint', 'The role sets the basic permissions. Groups can add more but never remove any.') }}</div>
                        <div v-if="hasLimitedChoice" class="form-text" id="adminUserChoiceHint">{{ t('admin_users_choice_limited') }}</div>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserAllowedExt">{{ t('admin_users_field_allowed_ext', 'Allowed extensions (comma-separated)') }}</label>
                        <input
                            type="text"
                            id="adminUserAllowedExt"
                            class="form-control form-control-sm"
                            :class="{ 'is-invalid': fieldErrors.allowed_extensions }"
                            :aria-invalid="fieldErrors.allowed_extensions ? 'true' : 'false'"
                            :aria-describedby="fieldErrors.allowed_extensions ? 'adminUserAllowedExtError' : null"
                            @input="clearFieldError('allowed_extensions')"
                            v-model="editingUser.allowed_extensions"
                            :placeholder="t('admin_users_allowed_ext_placeholder', 'e.g. jpg,png,pdf')"
                        >
                        <div v-if="fieldErrors.allowed_extensions" id="adminUserAllowedExtError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.allowed_extensions }}</div>
                        <div class="form-text">{{ t('admin_users_allowed_ext_hint') }}</div>
                        <div v-if="ineffectiveExtensions.length" class="alert alert-warning small py-2 mt-1 mb-0" role="status" data-testid="ineffective-extensions">{{ t('admin_users_allowed_ext_ineffective', '', { names: ineffectiveExtensions.join(', ') }) }}</div>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserBlockedExt">{{ t('admin_users_field_blocked_ext', 'Blocked extensions (comma-separated)') }}</label>
                        <input
                            type="text"
                            id="adminUserBlockedExt"
                            class="form-control form-control-sm"
                            :class="{ 'is-invalid': fieldErrors.blocked_extensions }"
                            :aria-invalid="fieldErrors.blocked_extensions ? 'true' : 'false'"
                            :aria-describedby="fieldErrors.blocked_extensions ? 'adminUserBlockedExtError' : null"
                            @input="clearFieldError('blocked_extensions')"
                            v-model="editingUser.blocked_extensions"
                            :placeholder="t('admin_users_blocked_ext_placeholder', 'e.g. php,exe')"
                        >
                        <div v-if="fieldErrors.blocked_extensions" id="adminUserBlockedExtError" class="invalid-feedback d-block" role="alert">{{ fieldErrors.blocked_extensions }}</div>
                        <div v-if="systemBlocklist.length" class="mt-1">
                            <span class="small text-muted d-block admin-note">{{ t('admin_users_system_blocklist', 'System Blocklist (Always Applied):') }}</span>
                            <span v-for="ext in systemBlocklist" :key="ext" class="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1 admin-badge">{{ ext }}</span>
                        </div>
                    </div>
                    <div class="col-md-12">
                        <label class="form-label small d-block">{{ t('admin_users_field_groups', 'Groups') }}</label>
                        <div v-if="Object.keys(groupsList).length === 0" class="small text-muted">
                            {{ t('admin_users_no_groups', 'No groups defined yet.') }}
                            <a href="#groups" class="ms-1" @click.prevent="goToGroups">{{ t('admin_users_manage_groups', 'Manage groups') }}</a>
                        </div>
                        <div v-else class="d-flex flex-wrap gap-2">
                            <div v-for="(roles, gname) in groupsList" :key="gname" class="form-check small">
                                <input class="form-check-input" type="checkbox" :id="'admin_chk_g_'+gname" :value="gname" v-model="editingUser.groups" :disabled="editingUser.auth_source === 'external' || !mayGrant(roles)" :aria-describedby="mayGrant(roles) ? null : 'adminUserChoiceHint'">
                                <label class="form-check-label" :for="'admin_chk_g_'+gname">{{ groupName(gname) }}</label>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12">
                        <h3 class="small fw-bold mb-1">{{ t('admin_users_effective_perms', 'Effective permissions') }}</h3>
                        <div class="form-text mb-1">{{ t('admin_users_effective_hint') }}</div>
                        <div v-if="selectedPermissions.length === 0" class="text-muted small">{{ t('admin_users_no_perms', 'No permissions resolved.') }}</div>
                        <div v-else class="d-flex flex-wrap gap-1" data-testid="admin-user-permissions">
                            <span v-for="perm in selectedPermissions" :key="perm" class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle admin-badge">{{ permissionLabel(perm) }}</span>
                        </div>
                    </div>
                </div>
                <div v-if="!isNew && isLocked(editingUser)" class="alert alert-warning small mt-3 mb-0" data-testid="admin-user-locked">
                    <p class="mb-2">{{ t('admin_users_locked_text') }}</p>
                    <button type="button" class="btn btn-outline-secondary btn-sm" @click="unlock" :disabled="isSavingUser" data-testid="admin-user-unlock">{{ t('admin_users_unlock') }}</button>
                </div>
                <div v-if="!isNew" class="form-check mt-3">
                    <input id="adminUserDisabled" type="checkbox" class="form-check-input" v-model="editingUser.disabled" :disabled="editingUser.username === currentUsername" :aria-describedby="editingUser.username === currentUsername ? 'adminUserDisabledHint' : null">
                    <label class="form-check-label small" for="adminUserDisabled">{{ t('external_auth_block_account') }}</label>
                    <div v-if="editingUser.username === currentUsername" id="adminUserDisabledHint" class="form-text">{{ t('admin_users_block_self', 'You cannot block your own account.') }}</div>
                </div>
                <div v-if="!isNew && editingUser['2fa_enabled'] && editingUser.username !== currentUsername" class="mt-3">
                    <button type="button" class="btn btn-outline-danger btn-sm" @click="resetTwoFactor" :disabled="isSavingUser" aria-describedby="adminUserReset2faHint" data-testid="admin-user-reset-2fa">{{ t('admin_users_reset_2fa', 'Turn off two-factor sign-in') }}</button>
                    <div id="adminUserReset2faHint" class="form-text">{{ t('admin_users_reset_2fa_hint', 'For users who lost their authenticator app and recovery codes.') }}</div>
                </div>
                <div v-if="formError" class="alert alert-danger small py-2 mt-3 mb-0" role="alert">{{ formError }}</div>
                <div class="mt-3 text-end">
                    <button class="btn btn-secondary btn-sm me-2" @click="cancelEdit" :disabled="isSavingUser">{{ t('cancel', 'Cancel') }}</button>
                    <button class="btn btn-primary btn-sm" @click="saveUser" :disabled="isSavingUser">
                        {{ isSavingUser ? t('admin_saving', 'Saving…') : t('save', 'Save') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            users: [],
            groupsList: {},
            rolesList: {},
            permissionCatalog: [],
            systemBlocklist: [],
            searchQuery: '',
            error: null,
            editingUser: null,
            isNew: false,
            isSavingUser: false,
            formError: null,
            fieldErrors: emptyUserErrors(),
            passwordVisible: false,
            currentUsername: window.username
        };
    },
    computed: {
        /** Extensions in the list of allowed ones that the installation blocks all the same */
        ineffectiveExtensions() {
            const wanted = String(this.editingUser?.allowed_extensions || '').toLowerCase().split(/[\s,;/|]+/).map((entry) => entry.replace(/^[*.]+/, ''));
            return this.systemBlocklist.filter((name) => wanted.includes(name));
        },
        passwordChecks() {
            return PasswordRules.check(this.editingUser && this.editingUser.password);
        },
        passwordStrength() {
            const score = PasswordRules.strength(this.editingUser && this.editingUser.password);
            const tones = [['bg-danger', 'text-danger'], ['bg-danger', 'text-danger'], ['bg-warning', 'text-warning-emphasis'], ['bg-primary', 'text-primary-emphasis'], ['bg-success', 'text-success']];
            return { score, label: this.t('password_strength_' + score), colorClass: tones[score][0], textClass: tones[score][1] };
        },
        /** What the chosen role and groups allow, also before saving. */
        selectedPermissions() {
            const { role, groups = [] } = this.editingUser || {};
            const roles = [role, ...groups.flatMap((group) => this.groupsList[group] || [])];
            const permissions = [...new Set(roles.flatMap((name) => this.rolesList[name] || []))];
            return permissions.includes('*') ? ['*'] : permissions;
        },
        hasLimitedChoice() {
            return this.roleNames.some((name) => !this.mayGrant([name])) || Object.values(this.groupsList).some((roles) => !this.mayGrant(roles));
        },
        roleNames() {
            const names = Object.keys(this.rolesList);
            const current = this.editingUser && this.editingUser.role;
            return current && !names.includes(current) ? [...names, current] : names;
        },
        filteredUsers() {
            const q = this.searchQuery.toLowerCase();
            if (!q) return this.users;
            return this.users.filter((u) => {
                const username = String(u.username || '').toLowerCase();
                const home = String(u.home_dir || '').toLowerCase();
                return username.includes(q) || home.includes(q) || String(u.role || '').toLowerCase().includes(q);
            });
        }
    },
    mounted() {
        this.init();
    },
    methods: {
        async init() {
            await Promise.all([this.loadUsers(), this.loadGroups(), this.loadRoles(), this.loadSystemInfo(), this.loadPermissionsCatalog()]);
        },
        async loadUsers() {
            this.error = null;
            try {
                this.users = await Api.get('users');
            } catch (e) {
                this.error = e.message;
            }
        },
        async loadGroups() {
            try {
                this.groupsList = await Api.get('groups');
            } catch (e) {
                // Non-blocking
            }
        },
        async loadRoles() {
            try {
                this.rolesList = await Api.get('roles');
            } catch (e) {
                // Non-blocking
            }
        },
        userStatus(user) {
            if (user.disabled) return this.t('admin_users_status_blocked', 'Blocked');
            return this.isLocked(user) ? this.t('admin_users_status_locked', 'Temporarily locked') : '';
        },
        isLocked(user) {
            return Number(user.locked_until || 0) > Date.now() / 1000;
        },
        /** The server refuses to give anybody rights that the own account lacks. */
        mayGrant(roles) {
            const own = window.userPermissions || [];
            return own.includes('*') || roles.every((name) => (this.rolesList[name] || []).every((permission) => own.includes(permission)));
        },
        async unlock() {
            const user = this.editingUser;
            this.isSavingUser = true;
            this.formError = null;
            const open = { locked_until: 0, failed_login_count: 0 };
            try {
                await Api.put('users/' + user.username, open);
                Object.assign(user, open);
                this.savedForm = JSON.stringify({ ...JSON.parse(this.savedForm), ...open });
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_unlocked', '', { name: user.username }));
            } catch (e) { if (!e.cancelled) this.formError = e.message; }
            finally { this.isSavingUser = false; }
        },
        async loadSystemInfo() {
            try {
                const system = await Api.get('system');
                this.systemBlocklist = Array.isArray(system.system_blocklist) ? system.system_blocklist : [];
            } catch (e) {
                // Non-blocking
            }
        },
        async loadPermissionsCatalog() {
            try {
                const catalog = await Api.get('permissions/catalog');
                if (Array.isArray(catalog)) {
                    this.permissionCatalog = catalog;
                }
            } catch (e) {
                // Non-blocking
            }
        },
        goToGroups() {
            window.location.hash = '#groups';
        },
        clearFieldError(field) {
            if (!this.fieldErrors) return;
            this.fieldErrors = { ...this.fieldErrors, [field]: '' };
            if (this.formError) this.formError = null;
        },
        focusInvalid() {
            const field = Object.keys(USER_FIELDS).find((name) => this.fieldErrors[name]);
            // The form is locked while saving.
            this.$nextTick(() => document.getElementById(USER_FIELDS[field])?.focus());
        },
        /** "jpg, png", "*.jpg; *.png" and one per line mean the same. */
        extensionList(text) {
            const entries = String(text || '').split(/[\s,;/|]+/).filter(Boolean).map((entry) => [entry, entry.replace(/^[*.]+/, '').toLowerCase()]);
            const valid = ([, extension]) => /^[a-z0-9]+$/.test(extension);
            return { extensions: [...new Set(entries.filter(valid).map(([, extension]) => extension))], invalid: entries.filter((entry) => !valid(entry)).map(([entry]) => entry) };
        },
        onPasswordInput() {
            if (this.editingUser && this.editingUser.passwordTouched !== undefined) {
                this.editingUser.passwordTouched = true;
            }
            this.clearFieldError('password');
        },
        async showAddForm() {
            if (!(await this.confirmDiscard())) return;
            this.isNew = true;
            this.formError = null;
            this.fieldErrors = emptyUserErrors();
            this.passwordVisible = false;
            this.openForm({
                username: '',
                password: '',
                email: '',
                role: this.mayGrant(['user']) ? 'user' : (Object.keys(this.rolesList).find((name) => this.mayGrant([name])) || 'user'),
                home_dir: '',
                groups: [],
                allowed_extensions: '',
                blocked_extensions: ''
            });
        },
        async editUser(user) {
            if (!(await this.confirmDiscard())) return;
            this.isNew = false;
            this.formError = null;
            this.fieldErrors = emptyUserErrors();
            this.passwordVisible = false;
            this.openForm({
                ...user,
                password: '',
                email: user.email || '',
                groups: [...(user.groups || [])],
                allowed_extensions: user.allowed_extensions || '',
                blocked_extensions: user.blocked_extensions || ''
            });
        },
        async cancelEdit() {
            await this.closeForm();
            if (this.editingUser) return;
            this.formError = null;
            this.fieldErrors = emptyUserErrors();
            this.passwordVisible = false;
        },
        async saveUser() {
            if (!this.editingUser) return;
            this.formError = null;
            const errors = emptyUserErrors();
            const username = String(this.editingUser.username || '').trim();
            const password = String(this.editingUser.password || '');
            const homeDir = String(this.editingUser.home_dir ?? '').trim();
            if (this.isNew && !username) {
                errors.username = this.t('admin_users_username_required', 'Username is required.');
            } else if (this.isNew && !/^[a-zA-Z0-9][a-zA-Z0-9._-]{2,63}$/.test(username)) {
                errors.username = this.t('error_username_invalid');
            }
            if (this.isNew && !password.trim()) {
                errors.password = this.t('admin_users_password_required', 'Password is required for a new user.');
            } else if (password !== '' && !PasswordRules.check(password).length) {
                errors.password = this.t('admin_users_password_too_short', 'Password must be at least 12 characters long.');
            } else if (!PasswordRules.check(password).maxBytes) {
                errors.password = this.t('admin_users_password_too_long', 'Password must not be longer than 72 characters.');
            }
            if ((this.isNew || this.editingUser.home_dir !== undefined) && !homeDir) {
                errors.home_dir = this.t('admin_users_home_required', 'Home directory is required.');
            }
            this.editingUser.email = String(this.editingUser.email || '').trim();
            if (this.editingUser.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.editingUser.email)) {
                errors.email = this.t('transfer_invalid_email');
            }
            for (const field of ['allowed_extensions', 'blocked_extensions']) {
                const list = this.extensionList(this.editingUser[field]);
                if (list.invalid.length) errors[field] = this.t('error_extension_invalid', '', { name: list.invalid[0] });
                else this.editingUser[field] = list.extensions.join(',');
            }
            this.fieldErrors = errors;
            if (Object.values(errors).some(Boolean)) {
                this.formError = null;
                this.focusInvalid();
                return;
            }
            if (this.isNew) this.editingUser.username = username;
            if (this.editingUser.home_dir !== undefined) {
                this.editingUser.home_dir = homeDir;
            }
            this.isSavingUser = true;
            let response = null;
            try {
                if (this.isNew) {
                    await Api.post('users', this.editingUser);
                } else {
                    const payload = { ...this.editingUser };
                    if (payload.password === '') delete payload.password;
                    if (payload.auth_source === 'external') {
                        delete payload.password;
                        delete payload.role;
                        delete payload.groups;
                    }
                    response = await Api.put('users/' + this.editingUser.username, payload);
                    if (await this.followOwnChange(response, this.t('admin_users_saved', 'User saved.'))) return;
                }
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_saved', 'User saved.'));
                this.editingUser = null;
                this.formError = null;
                this.fieldErrors = emptyUserErrors();
                await this.offerToStopLinks(response);
            } catch (e) {
                const field = USER_ERROR_FIELDS[e.key];
                if (field) {
                    this.fieldErrors = { ...this.fieldErrors, [field]: e.message };
                    this.focusInvalid();
                } else if (!e.cancelled) this.formError = e.message;
            } finally {
                this.isSavingUser = false;
            }
        },
        async resetTwoFactor() {
            const name = this.editingUser.username;
            const confirmed = await this.confirmDanger(
                this.t('admin_users_reset_2fa_title', 'Turn off two-factor sign-in?'),
                this.t('admin_users_reset_2fa_text', 'Afterwards the password alone is enough to sign in as {name}. Open sessions end and WebDAV app passwords are revoked. First make sure that the request really comes from this person.', { name }),
                this.t('admin_users_reset_2fa_confirm', 'Turn off')
            );
            if (!confirmed) return;
            try {
                await Api.post('users/' + name + '/reset-2fa');
                if (this.editingUser?.username === name) this.editingUser['2fa_enabled'] = false;
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_reset_2fa_done', 'Two-factor sign-in is off for {name}.', { name }));
            } catch (e) { if (!e.cancelled) this.formError = e.message; }
        },
        async deleteUser(user) {
            const confirmed = await this.confirmDanger(
                this.t('admin_users_delete_title', 'Delete user?'),
                this.t('admin_users_delete_text', 'The account {name} will be deleted and its shared links stop working. The files in {home} stay on the server.', { name: user.username, home: user.home_dir || '/' }),
                this.t('admin_users_delete_confirm', 'Delete account')
            );
            if (!confirmed) return;
            this.error = null;
            try {
                await Api.delete('users/' + user.username);
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_deleted', 'User deleted.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('admin_users_delete_failed', 'Failed to delete user.'));
            }
        }
    }
};
