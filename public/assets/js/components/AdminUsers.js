const AdminUsers = {
    template: `
    <div>
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
            <div class="flex-grow-1">
                <label class="form-label small fw-bold mb-1" for="adminUsersSearch">{{ t('admin_users_search_label', 'Search Users') }}</label>
                <input
                    type="text"
                    id="adminUsersSearch"
                    class="form-control form-control-sm"
                    v-model.trim="searchQuery"
                    :placeholder="t('admin_users_search_placeholder', 'Filter by username or home directory')"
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
            <table class="table table-striped table-hover small align-middle admin-stack-table">
                <thead class="sticky-top bg-body">
                    <tr>
                        <th>{{ t('admin_users_col_username', 'Username') }}</th>
                        <th>{{ t('admin_users_col_groups', 'Groups') }}</th>
                        <th>{{ t('admin_users_col_home', 'Home Dir') }}</th>
                        <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="user in filteredUsers" :key="user.username">
                        <td class="fw-semibold" :data-label="t('admin_users_col_username', 'Username')">{{ user.display_name || user.username }}<span v-if="user.auth_source === 'external'" class="d-block small text-muted">{{ t('external_auth_managed') }}</span></td>
                        <td :data-label="t('admin_users_col_groups', 'Groups')">
                            <span v-for="g in (user.groups || [])" :key="g" class="badge bg-secondary me-1">{{ g }}</span>
                        </td>
                        <td class="text-muted small" :data-label="t('admin_users_col_home', 'Home Dir')">{{ user.home_dir }}</td>
                        <td class="text-end" :data-label="t('admin_actions', 'Actions')">
                            <button class="btn btn-sm btn-outline-primary me-1" @click="editUser(user)" :title="t('admin_users_edit_prefix', 'Edit User: ') + user.username" :aria-label="t('admin_users_edit_prefix', 'Edit User: ') + user.username">
                                <i class="ri-edit-line" aria-hidden="true"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" @click="deleteUser(user)" :disabled="user.username === currentUsername" :title="t('delete', 'Delete') + ': ' + user.username" :aria-label="t('delete', 'Delete') + ': ' + user.username">
                                <i class="ri-delete-bin-line" aria-hidden="true"></i>
                            </button>
                        </td>
                    </tr>
                    <tr v-if="filteredUsers.length === 0" class="admin-stack-empty">
                        <td colspan="4" class="text-center text-muted py-4">{{ t('admin_users_empty', 'No users match your filter.') }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-if="editingUser" class="card mt-3 bg-body-tertiary border">
            <div class="card-body">
                <div class="d-flex align-items-center justify-content-between mb-2">
                    <h2 class="h6 mb-0">{{ isNew ? t('admin_users_add', 'Add User') : t('admin_users_edit_prefix', 'Edit User: ') + editingUser.username }}</h2>
                    <div class="small text-muted">{{ t('admin_users_changes_apply', 'Changes apply immediately on save.') }}</div>
                </div>
                <div v-if="formError" class="alert alert-danger small py-2" role="alert">{{ formError }}</div>
                <div class="row g-2">
                    <div class="col-md-6" v-if="isNew">
                        <label class="form-label small" for="adminUserUsername">{{ t('admin_users_field_username', 'Username') }}</label>
                        <input id="adminUserUsername" type="text" class="form-control form-control-sm" v-model="editingUser.username" autocomplete="username">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserPassword">
                            {{ t('admin_users_field_password', 'Password') }}
                            {{ !isNew ? t('admin_users_leave_blank', '(Leave blank to keep)') : '' }}
                        </label>
                        <input id="adminUserPassword" type="password" class="form-control form-control-sm" v-model="editingUser.password" :disabled="editingUser.auth_source === 'external'" autocomplete="new-password">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserHome">{{ t('admin_users_field_home', 'Home Dir') }}</label>
                        <input id="adminUserHome" type="text" class="form-control form-control-sm" v-model="editingUser.home_dir">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserAllowedExt">{{ t('admin_users_field_allowed_ext', 'Allowed Extensions (csv)') }}</label>
                        <input
                            type="text"
                            id="adminUserAllowedExt"
                            class="form-control form-control-sm"
                            v-model="editingUser.allowed_extensions"
                            :placeholder="t('admin_users_allowed_ext_placeholder', 'e.g. jpg,png,pdf')"
                        >
                    </div>
                    <div class="col-md-6">
                        <label class="form-label small" for="adminUserBlockedExt">{{ t('admin_users_field_blocked_ext', 'Blocked Extensions (csv)') }}</label>
                        <input
                            type="text"
                            id="adminUserBlockedExt"
                            class="form-control form-control-sm"
                            v-model="editingUser.blocked_extensions"
                            :placeholder="t('admin_users_blocked_ext_placeholder', 'e.g. php,exe')"
                        >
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
                                <input class="form-check-input" type="checkbox" :id="'admin_chk_g_'+gname" :value="gname" v-model="editingUser.groups" :disabled="editingUser.auth_source === 'external'">
                                <label class="form-check-label" :for="'admin_chk_g_'+gname">{{ gname }}</label>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12" v-if="!isNew">
                        <div class="d-flex align-items-center justify-content-between">
                            <label class="form-label small fw-bold mb-1">{{ t('admin_users_effective_perms', 'Effective Permissions') }}</label>
                            <button class="btn btn-outline-secondary btn-sm py-0 px-2" @click="loadEffectivePermissions(editingUser.username)" :disabled="effectivePermissions.loading">
                                {{ effectivePermissions.loading ? '…' : t('admin_users_refresh', 'Refresh') }}
                            </button>
                        </div>
                        <div class="form-text mb-1">{{ t('admin_users_effective_hint', 'Permissions inherited from the user’s role and groups.') }}</div>
                        <div v-if="effectivePermissions.loading" class="text-muted small">{{ t('admin_users_loading_perms', 'Loading permissions…') }}</div>
                        <div v-else-if="effectivePermissions.perms.length === 0" class="text-muted small">{{ t('admin_users_no_perms', 'No permissions resolved.') }}</div>
                        <div v-else class="d-flex flex-wrap gap-1">
                            <span v-for="perm in effectivePermissions.perms" :key="perm" class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle admin-badge">{{ permissionLabel(perm) }}</span>
                        </div>
                    </div>
                </div>
                <div v-if="!isNew" class="form-check mt-3">
                    <input id="adminUserDisabled" type="checkbox" class="form-check-input" v-model="editingUser.disabled" :disabled="editingUser.username === currentUsername" :aria-describedby="editingUser.username === currentUsername ? 'adminUserDisabledHint' : null">
                    <label class="form-check-label small" for="adminUserDisabled">{{ t('external_auth_block_account') }}</label>
                    <div v-if="editingUser.username === currentUsername" id="adminUserDisabledHint" class="form-text">{{ t('admin_users_block_self', 'You cannot block your own account.') }}</div>
                </div>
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
            permissionCatalog: [],
            systemBlocklist: [],
            searchQuery: '',
            error: null,
            editingUser: null,
            isNew: false,
            isSavingUser: false,
            formError: null,
            effectivePermissions: { username: null, perms: [], loading: false },
            currentUsername: window.username
        };
    },
    computed: {
        filteredUsers() {
            const q = this.searchQuery.toLowerCase();
            if (!q) return this.users;
            return this.users.filter((u) => {
                const username = String(u.username || '').toLowerCase();
                const home = String(u.home_dir || '').toLowerCase();
                return username.includes(q) || home.includes(q);
            });
        }
    },
    mounted() {
        this.init();
    },
    methods: {
        t(key, fallback = '') {
            const value = i18n.t(key);
            if (value === key) {
                return fallback || key;
            }
            return value;
        },
        async init() {
            await Promise.all([this.loadUsers(), this.loadGroups(), this.loadSystemInfo(), this.loadPermissionsCatalog()]);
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
        permissionLabel(permission) {
            return permission === '*' ? this.t('admin_users_effective_all', 'All permissions (administrator)') : permission;
        },
        showAddForm() {
            this.isNew = true;
            this.formError = null;
            this.editingUser = {
                username: '',
                password: '',
                role: 'user',
                home_dir: '/',
                groups: [],
                allowed_extensions: '',
                blocked_extensions: ''
            };
            this.effectivePermissions = { username: null, perms: [], loading: false };
        },
        editUser(user) {
            this.isNew = false;
            this.formError = null;
            this.editingUser = {
                ...user,
                password: '',
                groups: user.groups || [],
                allowed_extensions: user.allowed_extensions || '',
                blocked_extensions: user.blocked_extensions || ''
            };
            this.loadEffectivePermissions(user.username);
        },
        cancelEdit() {
            this.editingUser = null;
            this.formError = null;
            this.effectivePermissions = { username: null, perms: [], loading: false };
        },
        async saveUser() {
            if (!this.editingUser) return;
            this.formError = null;
            const username = String(this.editingUser.username || '').trim();
            if (this.isNew && !username) {
                this.formError = this.t('admin_users_username_required', 'Username is required.');
                return;
            }
            if (this.isNew && !String(this.editingUser.password || '').trim()) {
                this.formError = this.t('admin_users_password_required', 'Password is required for a new user.');
                return;
            }
            if (this.isNew && !String(this.editingUser.home_dir || '').trim()) {
                this.formError = this.t('admin_users_home_required', 'Home directory is required.');
                return;
            }
            if (this.isNew) this.editingUser.username = username;
            if (this.editingUser.home_dir !== undefined) {
                this.editingUser.home_dir = String(this.editingUser.home_dir).trim();
            }
            this.isSavingUser = true;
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
                    await Api.put('users/' + this.editingUser.username, payload);
                }
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_saved', 'User saved.'));
                this.editingUser = null;
                this.formError = null;
            } catch (e) {
                this.error = e.message;
                this.toastError(this.t('admin_users_save_failed', 'Failed to save user.'));
            } finally {
                this.isSavingUser = false;
            }
        },
        async deleteUser(user) {
            const confirmed = await this.confirmDanger(
                this.t('admin_users_delete_title', 'Delete user?'),
                this.t('admin_users_delete_text_prefix', 'This will delete ') + user.username + '.'
            );
            if (!confirmed) return;
            try {
                await Api.delete('users/' + user.username);
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_deleted', 'User deleted.'));
            } catch (e) {
                this.error = e.message;
                this.toastError(this.t('admin_users_delete_failed', 'Failed to delete user.'));
            }
        },
        async loadEffectivePermissions(username) {
            if (!username) return;
            const targetUsername = username;
            this.effectivePermissions = { username: targetUsername, perms: [], loading: true };
            try {
                const res = await Api.get(`users/${targetUsername}/permissions`);
                if (res && Array.isArray(res.permissions)) {
                    const isStillEditingSameUser = this.editingUser && this.editingUser.username === targetUsername;
                    if (isStillEditingSameUser) {
                        this.effectivePermissions = {
                            username: targetUsername,
                            perms: res.permissions,
                            loading: false
                        };
                    }
                    if (Array.isArray(res.catalog) && res.catalog.length) {
                        this.permissionCatalog = res.catalog;
                    }
                } else {
                    this.effectivePermissions = { username: targetUsername, perms: [], loading: false };
                }
            } catch (e) {
                this.effectivePermissions = { username: targetUsername, perms: [], loading: false };
                this.error = e.message;
            }
        },
        toastBase() {
            return Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 2500,
                timerProgressBar: true
            });
        },
        toastSuccess(message) {
            this.toastBase().fire({ icon: 'success', title: message });
        },
        toastError(message) {
            this.toastBase().fire({ icon: 'error', title: message });
        },
        async confirmDanger(title, text) {
            const result = await Swal.fire({
                icon: 'warning',
                title,
                text,
                showCancelButton: true,
                confirmButtonText: this.t('admin_confirm_yes', 'Yes, continue'),
                cancelButtonText: this.t('cancel', 'Cancel'),
                confirmButtonColor: '#dc3545'
            });
            return Boolean(result.isConfirmed);
        }
    }
};
