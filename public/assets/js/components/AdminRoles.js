const AdminRoles = {
    mixins: [AdminShared],
    adminForm: 'editingRole',
    template: `
    <div>
        <div v-if="error" class="alert alert-danger small" role="alert">{{ error }}</div>
        <div v-show="!editingRole">
        <div class="d-flex align-items-end justify-content-end gap-2 mb-3">
            <button class="btn btn-primary btn-sm btn-icon-label" @click="showAddRoleForm">
                <i class="ri-add-line" aria-hidden="true"></i><span>{{ t('admin_roles_add', 'Add Role') }}</span>
            </button>
        </div>

        <div class="table-responsive admin-table-scroll">
            <table class="table table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminSectionTitle">
                <thead class="sticky-top bg-body">
                    <tr>
                        <th>{{ t('admin_roles_col_name', 'Role Name') }}</th>
                        <th>{{ t('admin_roles_col_usage', 'Usage') }}</th>
                        <th>{{ t('admin_roles_col_permissions', 'Permissions') }}</th>
                        <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(perms, name) in rolesList" :key="name">
                        <td class="fw-semibold" :data-label="t('admin_roles_col_name', 'Role Name')">{{ roleName(name) }}</td>
                        <td :data-label="t('admin_roles_col_usage', 'Usage')">
                            <div class="d-flex flex-wrap gap-2 align-items-center small">
                                <span
                                    v-if="roleUsage(name).protected"
                                    class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle"
                                    :title="t('admin_roles_system_role_title', 'System role')"
                                >
                                    {{ t('admin_roles_system_role_badge', 'System') }}
                                </span>
                                <span
                                    v-if="roleUsage(name).direct_users_count > 0"
                                    class="text-muted"
                                    :title="t('admin_roles_direct_users_title', 'Direct users: ') + roleUsage(name).direct_users_count"
                                >{{ userCountLabel(name) }}</span>
                                <span
                                    v-if="roleUsage(name).groups_count > 0"
                                    class="text-muted"
                                    :title="t('admin_roles_groups_title', 'Groups: ') + roleUsage(name).groups_count"
                                >{{ groupCountLabel(name) }}</span>
                                <span
                                    v-if="roleUsage(name).users_via_groups_count"
                                    class="text-muted"
                                    :title="t('admin_roles_via_groups_title', 'Users via groups: ') + roleUsage(name).users_via_groups_count"
                                >{{ viaGroupsLabel(name) }}</span>
                                <span v-if="!roleUsage(name).protected && !roleUsage(name).direct_users_count && !roleUsage(name).groups_count" class="text-muted">—</span>
                            </div>
                        </td>
                        <td :data-label="t('admin_roles_col_permissions', 'Permissions')">
                            <div v-if="perms.length" class="d-flex flex-wrap gap-1">
                                <span v-for="perm in perms" :key="perm" class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle admin-badge" :title="perm">{{ permissionLabel(perm) }}</span>
                            </div>
                            <span v-else class="text-muted small">—</span>
                        </td>
                        <td class="text-end text-nowrap" :data-label="t('admin_actions', 'Actions')">
                            <button class="btn btn-sm btn-outline-primary me-1" @click="editRole(name, perms)" :title="t('admin_roles_role_label', 'Role: ') + name" :aria-label="t('admin_roles_role_label', 'Role: ') + name">
                                <i class="ri-edit-line" aria-hidden="true"></i>
                            </button>
                            <button
                                class="btn btn-sm btn-outline-danger"
                                @click="deleteRole(name)"
                                :disabled="!canDeleteRole(name)"
                                :title="deleteDisabledReason(name)"
                                :aria-label="t('delete', 'Delete') + ': ' + name"
                            >
                                <i class="ri-delete-bin-line" aria-hidden="true"></i>
                            </button>
                        </td>
                    </tr>
                    <tr v-if="Object.keys(rolesList).length === 0" class="admin-stack-empty">
                        <td colspan="4" class="text-center text-muted py-4">{{ t('admin_roles_empty', 'No roles defined.') }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>

        <div v-if="editingRole" class="card admin-form bg-body-tertiary border">
            <div class="card-body">
                <h2 class="h6">{{ editingRole.isEdit ? t('admin_roles_role_label', 'Role: ') + roleName(editingRole.name) : t('admin_roles_new_role', 'New role') }}</h2>
                <div v-if="!editingRole.isEdit" class="mb-2">
                    <label class="form-label small fw-bold" for="adminRoleName">{{ t('admin_roles_col_name', 'Role Name') }}</label>
                    <input
                        type="text"
                        id="adminRoleName"
                        class="form-control form-control-sm"
                        :class="{ 'is-invalid': formError }"
                        :aria-invalid="formError ? 'true' : 'false'"
                        :aria-describedby="formError ? 'adminRoleNameError' : 'adminRoleNameHint'"
                        :placeholder="t('admin_roles_col_name', 'Role Name')"
                        v-model="editingRole.name"
                        @input="formError = null"
                    >
                    <div v-if="formError" id="adminRoleNameError" class="invalid-feedback d-block" role="alert">{{ formError }}</div>
                    <div v-else id="adminRoleNameHint" class="form-text">{{ t('admin_roles_name_hint') }}</div>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span class="small fw-bold">{{ t('admin_roles_permissions_label', 'Permissions') }}</span>
                    <span v-if="editingRole.name !== 'admin'" class="small text-muted">{{ t('admin_roles_presets_label', 'Presets') }}:</span>
                    <button
                        v-for="preset in (editingRole.name === 'admin' ? [] : rolePresets)"
                        :key="preset.key"
                        type="button"
                        class="btn btn-outline-secondary btn-sm py-0 px-2"
                        @click="applyRolePreset(preset.perms)"
                    >{{ t(preset.labelKey, preset.labelFallback) }}</button>
                </div>
                <div v-if="editingRole.unknown && editingRole.unknown.length" class="alert alert-info small py-2">
                    {{ t('admin_roles_unknown_removed', 'Unknown permissions without effect are removed when you save: {names}', { names: editingRole.unknown.join(', ') }) }}
                </div>
                <div v-if="editingRole.name === 'admin'" class="row g-2 mb-2">
                    <div class="col-md-6">
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" id="adminRolePermAll" value="*" v-model="editingRole.perms">
                            <label class="form-check-label small" for="adminRolePermAll">
                                <span class="fw-semibold">{{ permissionLabel('*') }}</span>
                                <span class="d-block text-muted">{{ permissionDescription('*') }}</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div v-for="group in permissionGroups" :key="group.key" class="mb-2">
                    <h3 class="h6 text-uppercase text-muted small fw-bold border-bottom pb-1 mb-2">{{ t(group.labelKey, group.labelFallback) }}</h3>
                    <div class="row g-2">
                        <div v-for="perm in group.perms" :key="perm" class="col-md-6">
                            <div class="form-check" :title="perm">
                                <input class="form-check-input" type="checkbox" :id="'adminRolePerm_' + perm" :value="perm" :checked="editingRole.perms.includes('*') || editingRole.perms.includes(perm)" :disabled="editingRole.perms.includes('*')" @change="togglePermission(perm, $event.target.checked)">
                                <label class="form-check-label small" :for="'adminRolePerm_' + perm">
                                    <span class="fw-semibold">{{ permissionLabel(perm) }}</span>
                                    <span class="d-block text-muted">{{ permissionDescription(perm) }}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-3 text-end">
                    <button class="btn btn-secondary btn-sm me-2" @click="closeForm" :disabled="isSavingRole">{{ t('cancel', 'Cancel') }}</button>
                    <button class="btn btn-primary btn-sm" @click="saveRole" :disabled="isSavingRole">
                        {{ isSavingRole ? t('admin_saving', 'Saving…') : t('save', 'Save') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            rolesList: {},
            permissionCatalog: [],
            usageByRole: {},
            protectedRoles: ['admin', 'user'],
            editingRole: null,
            isSavingRole: false,
            error: null,
            formError: null,
            rolePresets: [
                { key: 'read', labelKey: 'admin_roles_preset_read', labelFallback: 'Read only', perms: ['read'] },
                { key: 'contributor', labelKey: 'admin_roles_preset_contributor', labelFallback: 'Contributor', perms: ['read', 'write', 'upload', 'rename', 'delete', 'share'] },
                { key: 'archivist', labelKey: 'admin_roles_preset_archivist', labelFallback: 'Files + archives', perms: ['read', 'write', 'upload', 'rename', 'delete', 'archive', 'extract', 'share'] },
                { key: 'clear', labelKey: 'admin_roles_preset_clear', labelFallback: 'Clear', perms: [] }
            ]
        };
    },
    computed: {
        permissionGroups() {
            const catalog = Array.isArray(this.permissionCatalog) ? this.permissionCatalog : [];
            if (!catalog.length) return [];
            const definitions = [
                { key: 'files', labelKey: 'admin_roles_perm_group_files', labelFallback: 'Files & folders', perms: ['read', 'write', 'upload', 'delete', 'rename', 'share'] },
                { key: 'archives', labelKey: 'admin_roles_perm_group_archives', labelFallback: 'Archives', perms: ['archive', 'extract'] },
                { key: 'access', labelKey: 'admin_roles_perm_group_access', labelFallback: 'Permissions & mounts', perms: ['chmod', 'mount_external'] },
                { key: 'admin', labelKey: 'admin_roles_perm_group_administration', labelFallback: 'Administration', perms: ['admin_users', 'admin_settings'] }
            ];
            const seen = new Set();
            const groups = definitions.map((definition) => {
                const perms = definition.perms.filter((perm) => catalog.includes(perm));
                perms.forEach((perm) => seen.add(perm));
                return { ...definition, perms };
            }).filter((group) => group.perms.length > 0);
            const remaining = catalog.filter((perm) => !seen.has(perm));
            if (remaining.length) {
                groups.push({ key: 'other', labelKey: 'admin_roles_perm_group_other', labelFallback: 'Other', perms: remaining });
            }
            return groups;
        }
    },
    mounted() {
        this.init();
    },
    methods: {
        async init() {
            await Promise.all([this.loadRoles(), this.loadPermissionsCatalog()]);
        },
        async loadRoles() {
            try {
                this.rolesList = await Api.get('roles');
                await this.loadUsageForRoles(Object.keys(this.rolesList));
            } catch (e) {
                this.error = e.message;
            }
        },
        async loadUsageForRoles(roleNames) {
            const usageEntries = await Promise.all(roleNames.map(async (roleName) => {
                try {
                    const usage = await Api.get(`roles/${encodeURIComponent(roleName)}/usage`);
                    return [roleName, usage];
                } catch (e) {
                    return [roleName, this.emptyUsage(roleName)];
                }
            }));

            this.usageByRole = usageEntries.reduce((acc, [roleName, usage]) => {
                acc[roleName] = usage;
                return acc;
            }, {});
        },
        emptyUsage(roleName) {
            return {
                role: roleName,
                protected: this.protectedRoles.includes(roleName),
                direct_users: [],
                direct_users_count: 0,
                groups: [],
                groups_count: 0,
                users_via_groups: [],
                users_via_groups_count: 0
            };
        },
        roleUsage(roleName) {
            return this.usageByRole[roleName] || this.emptyUsage(roleName);
        },
        canDeleteRole(roleName) {
            const usage = this.roleUsage(roleName);
            if (usage.protected) return false;
            return usage.direct_users_count === 0 && usage.groups_count === 0;
        },
        deleteDisabledReason(roleName) {
            const usage = this.roleUsage(roleName);
            if (usage.protected) return this.t('admin_roles_delete_protected', 'System roles cannot be deleted');
            if (usage.direct_users_count > 0 || usage.groups_count > 0) {
                return this.t('admin_roles_delete_blocked', 'Role is still assigned to users or groups');
            }
            return this.t('admin_roles_delete', 'Delete role');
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
        applyRolePreset(perms) {
            if (!this.editingRole) return;
            this.editingRole.perms = Array.isArray(perms) ? [...perms] : [];
        },
        userCountLabel(roleName) {
            const count = Number(this.roleUsage(roleName).direct_users_count || 0);
            return count === 1
                ? this.t('admin_roles_users_count_one', '1 user', { count })
                : this.t('admin_roles_users_count', '{count} users', { count });
        },
        groupCountLabel(roleName) {
            const count = Number(this.roleUsage(roleName).groups_count || 0);
            return count === 1
                ? this.t('admin_roles_groups_count_one', '1 group', { count })
                : this.t('admin_roles_groups_count', '{count} groups', { count });
        },
        viaGroupsLabel(roleName) {
            const count = Number(this.roleUsage(roleName).users_via_groups_count || 0);
            return count === 1
                ? this.t('admin_roles_via_groups_count_one', '1 via groups', { count })
                : this.t('admin_roles_via_groups_count', '{count} via groups', { count });
        },
        permissionDescription(permission) {
            const key = permission === '*' ? 'admin_perm_all_desc' : 'admin_perm_' + permission + '_desc';
            return this.t(key, '');
        },
        async showAddRoleForm() {
            if (!(await this.confirmDiscard())) return;
            this.openForm({ name: '', perms: [], isEdit: false });
            this.formError = null;
        },
        async editRole(name, perms) {
            if (!(await this.confirmDiscard())) return;
            // The server rejects permissions it does not know, such as `download` from older instructions.
            const known = (perm) => perm === '*' || !this.permissionCatalog.length || this.permissionCatalog.includes(perm);
            this.openForm({ name, perms: perms.filter(known), unknown: perms.filter((perm) => !known(perm)), isEdit: true });
            this.formError = null;
        },
        togglePermission(perm, granted) {
            const others = this.editingRole.perms.filter((name) => name !== perm);
            this.editingRole.perms = granted ? [...others, perm] : others;
        },
        async saveRole() {
            if (!this.editingRole) return;
            const name = String(this.editingRole.name || '').trim();
            if (!name) {
                this.formError = this.t('admin_roles_name_required', 'Role name is required.');
                this.$nextTick(() => document.getElementById('adminRoleName')?.focus());
                return;
            }
            if (!this.editingRole.isEdit && !/^[\p{L}\p{N}][\p{L}\p{N} _-]{0,31}$/u.test(name.normalize('NFC'))) {
                this.formError = this.t('error_role_name_invalid');
                this.$nextTick(() => document.getElementById('adminRoleName')?.focus());
                return;
            }
            if (!this.editingRole.perms.length && !(await this.confirmDanger(this.t('admin_roles_empty_title'), this.t('admin_roles_empty_text'), this.t('save', 'Save')))) return;
            this.formError = null;
            this.error = null;
            this.isSavingRole = true;
            try {
                const perms = [...this.editingRole.perms];
                const response = await Api.post('roles', { name, permissions: perms, create: !this.editingRole.isEdit });
                if (await this.followOwnChange(response, this.t('admin_roles_saved', 'Role saved.'))) return;
                await this.loadRoles();
                this.editingRole = null;
                this.error = null;
                this.toastSuccess(this.t('admin_roles_saved', 'Role saved.'));
                await this.offerToStopLinks(response);
            } catch (e) {
                if (e.code === 'role_exists' || e.key === 'error_role_name_invalid') {
                    this.formError = e.message;
                    this.$nextTick(() => document.getElementById('adminRoleName')?.focus());
                    return;
                }
                this.reportFailure(e, this.t('admin_roles_save_failed', 'Failed to save role.'));
            } finally {
                this.isSavingRole = false;
            }
        },
        async deleteRole(name) {
            this.error = null;
            try {
                const usage = await Api.get(`roles/${encodeURIComponent(name)}/usage`);
                this.usageByRole[name] = usage;

                if (usage.protected) {
                    await Swal.fire({
                        icon: 'info',
                        title: this.t('admin_roles_system_role_title', 'System role'),
                        text: name + ' ' + this.t('admin_roles_system_role_text', 'is a protected system role and cannot be deleted.'),
                        confirmButtonText: this.t('admin_ok', 'OK')
                    });
                    return;
                }

                if ((usage.direct_users_count ?? 0) > 0 || (usage.groups_count ?? 0) > 0) {
                    const directUsersPreview = (usage.direct_users || []).slice(0, 5).join(', ');
                    const groupsPreview = (usage.groups || []).slice(0, 5).join(', ');
                    const details = [
                        usage.direct_users_count
                            ? `${this.t('admin_roles_direct_users_label', 'Direct users')} (${usage.direct_users_count}): ${directUsersPreview}${usage.direct_users_count > 5 ? ', …' : ''}`
                            : null,
                        usage.groups_count
                            ? `${this.t('admin_roles_groups_badge', 'Groups')} (${usage.groups_count}): ${groupsPreview}${usage.groups_count > 5 ? ', …' : ''}`
                            : null,
                    ].filter(Boolean).join('\n');

                    await Swal.fire({
                        icon: 'warning',
                        title: this.t('admin_roles_in_use_title', 'Role still in use'),
                        text: details || this.t('admin_roles_in_use_text', 'This role is still assigned.'),
                        confirmButtonText: this.t('admin_ok', 'OK')
                    });
                    return;
                }

                const confirmed = await this.confirmDanger(
                    this.t('admin_roles_delete_title', 'Delete role?'),
                    this.t('admin_roles_delete_text', 'The role {name} will be deleted.', { name }),
                    this.t('admin_roles_delete', 'Delete role')
                );
                if (!confirmed) return;

                await Api.delete('roles/' + encodeURIComponent(name));
                await this.loadRoles();
                this.toastSuccess(this.t('admin_roles_deleted', 'Role deleted.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('admin_roles_delete_failed', 'Failed to delete role.'));
            }
        }
    }
};
