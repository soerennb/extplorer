const AdminGroups = {
    mixins: [AdminShared],
    adminForm: 'editingGroup',
    template: `
    <div>
        <div v-if="error" class="alert alert-danger small" role="alert">{{ error }}</div>
        <div v-show="!editingGroup">
        <div v-if="Object.keys(groupsList).length > 0" class="d-flex align-items-end justify-content-end gap-2 mb-3">
            <button class="btn btn-primary btn-sm btn-icon-label" @click="showAddGroupForm">
                <i class="ri-add-line" aria-hidden="true"></i><span>{{ t('admin_groups_add', 'Add Group') }}</span>
            </button>
        </div>

        <div v-if="Object.keys(groupsList).length === 0" class="text-center text-muted py-5 border rounded bg-body-tertiary">
            <i class="ri-group-line fs-1 d-block mb-2" aria-hidden="true"></i>
            <p class="mb-1">{{ t('admin_groups_empty', 'No groups defined yet.') }}</p>
            <p class="small text-muted mb-3">{{ t('admin_groups_empty_desc', 'Create a group to bundle roles for several users.') }}</p>
            <button class="btn btn-primary btn-sm btn-icon-label" @click="showAddGroupForm">
                <i class="ri-add-line" aria-hidden="true"></i><span>{{ t('admin_groups_add', 'Add Group') }}</span>
            </button>
        </div>
        <div v-else class="table-responsive admin-table-scroll">
            <table class="table table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminSectionTitle">
                <thead class="sticky-top bg-body">
                    <tr>
                        <th>{{ t('admin_groups_col_name', 'Group Name') }}</th>
                        <th>{{ t('admin_groups_col_usage', 'Usage') }}</th>
                        <th>{{ t('admin_groups_col_roles', 'Assigned Roles') }}</th>
                        <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(roles, name) in groupsList" :key="name">
                        <td class="fw-semibold" :data-label="t('admin_groups_col_name', 'Group Name')">{{ groupName(name) }}</td>
                        <td :data-label="t('admin_groups_col_usage', 'Usage')">
                            <div class="d-flex flex-wrap gap-1 align-items-center">
                                <span class="badge text-bg-secondary" :title="t('admin_groups_assigned_users_title', 'Assigned users: ') + groupUsage(name).assigned_users_count">
                                    {{ t('admin_groups_users_count', '', { count: groupUsage(name).assigned_users_count || 0 }) }}
                                </span>
                                <span class="badge text-bg-primary" :title="t('admin_groups_roles_granted_title', 'Roles granted: ') + groupUsage(name).roles_count">
                                    {{ t('admin_groups_roles_count', '', { count: groupUsage(name).roles_count || 0 }) }}
                                </span>
                            </div>
                            <div v-if="groupUsage(name).assigned_users_count" class="small text-muted mt-1">
                                {{ t('admin_groups_unassign_hint', 'Unassign users before deleting.') }}
                            </div>
                        </td>
                        <td :data-label="t('admin_groups_col_roles', 'Assigned Roles')">
                            <span v-for="r in roles" :key="r" class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle me-1">{{ roleName(r) }}</span>
                        </td>
                        <td class="text-end text-nowrap" :data-label="t('admin_actions', 'Actions')">
                            <button class="btn btn-sm btn-outline-primary me-1" @click="editGroup(name, roles)" :title="t('admin_groups_group_label', 'Group: ') + name" :aria-label="t('admin_groups_group_label', 'Group: ') + name">
                                <i class="ri-edit-line" aria-hidden="true"></i>
                            </button>
                            <button
                                class="btn btn-sm btn-outline-danger"
                                @click="deleteGroup(name)"
                                :disabled="!canDeleteGroup(name)"
                                :title="deleteDisabledReason(name)"
                                :aria-label="t('delete', 'Delete') + ': ' + name"
                            >
                                <i class="ri-delete-bin-line" aria-hidden="true"></i>
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>

        <div v-if="editingGroup" class="card admin-form bg-body-tertiary border">
            <div class="card-body">
                <h2 class="h6">{{ t('admin_groups_group_label', 'Group: ') }}{{ editingGroup.name || t('admin_new', 'New') }}</h2>
                <div v-if="!editingGroup.isEdit" class="mb-2">
                    <label class="form-label small fw-bold" for="adminGroupName">{{ t('admin_groups_col_name', 'Group Name') }}</label>
                    <input
                        type="text"
                        id="adminGroupName"
                        class="form-control form-control-sm"
                        :class="{ 'is-invalid': formError }"
                        :aria-invalid="formError ? 'true' : 'false'"
                        :aria-describedby="formError ? 'adminGroupNameError' : 'adminGroupNameHint'"
                        :placeholder="t('admin_groups_col_name', 'Group Name')"
                        v-model="editingGroup.name"
                        @input="formError = null"
                    >
                    <div v-if="formError" id="adminGroupNameError" class="invalid-feedback d-block" role="alert">{{ formError }}</div>
                    <div v-else id="adminGroupNameHint" class="form-text">{{ t('admin_groups_name_hint') }}</div>
                </div>
                <label class="small d-block mb-1">{{ t('admin_groups_roles_label', 'Roles') }}</label>
                <div class="d-flex flex-wrap gap-2">
                    <div v-for="(perms, rname) in rolesList" :key="rname" class="form-check small">
                        <input class="form-check-input" type="checkbox" :id="'admin_group_chk_r_'+rname" :value="rname" v-model="editingGroup.roles">
                        <label class="form-check-label" :for="'admin_group_chk_r_'+rname">{{ roleName(rname) }}</label>
                    </div>
                </div>
                <div class="mt-3 text-end">
                    <button class="btn btn-secondary btn-sm me-2" @click="closeForm" :disabled="isSavingGroup">{{ t('cancel', 'Cancel') }}</button>
                    <button class="btn btn-primary btn-sm" @click="saveGroup" :disabled="isSavingGroup">
                        {{ isSavingGroup ? t('admin_saving', 'Saving…') : t('save', 'Save') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            groupsList: {},
            rolesList: {},
            usageByGroup: {},
            editingGroup: null,
            isSavingGroup: false,
            error: null,
            formError: null
        };
    },
    mounted() {
        this.init();
    },
    methods: {
        async init() {
            await Promise.all([this.loadGroups(), this.loadRoles()]);
        },
        async loadGroups() {
            try {
                this.groupsList = await Api.get('groups');
                await this.loadUsageForGroups(Object.keys(this.groupsList));
            } catch (e) {
                this.error = e.message;
            }
        },
        async loadUsageForGroups(groupNames) {
            const usageEntries = await Promise.all(groupNames.map(async (groupName) => {
                try {
                    const usage = await Api.get(`groups/${encodeURIComponent(groupName)}/usage`);
                    return [groupName, usage];
                } catch (e) {
                    return [groupName, this.emptyUsage(groupName)];
                }
            }));

            this.usageByGroup = usageEntries.reduce((acc, [groupName, usage]) => {
                acc[groupName] = usage;
                return acc;
            }, {});
        },
        emptyUsage(groupName) {
            return {
                group: groupName,
                assigned_users: [],
                assigned_users_count: 0,
                roles: this.groupsList[groupName] || [],
                roles_count: Array.isArray(this.groupsList[groupName]) ? this.groupsList[groupName].length : 0
            };
        },
        groupUsage(groupName) {
            return this.usageByGroup[groupName] || this.emptyUsage(groupName);
        },
        canDeleteGroup(groupName) {
            const usage = this.groupUsage(groupName);
            return (usage.assigned_users_count ?? 0) === 0;
        },
        deleteDisabledReason(groupName) {
            const usage = this.groupUsage(groupName);
            if ((usage.assigned_users_count ?? 0) > 0) {
                return this.t('admin_groups_delete_blocked', 'Group is still assigned to users');
            }
            return this.t('admin_groups_delete', 'Delete group');
        },
        async loadRoles() {
            try {
                this.rolesList = await Api.get('roles');
            } catch (e) {
                // Non-blocking
            }
        },
        async showAddGroupForm() {
            if (!(await this.confirmDiscard())) return;
            this.openForm({ name: '', roles: [], isEdit: false });
            this.formError = null;
        },
        async editGroup(name, roles) {
            if (!(await this.confirmDiscard())) return;
            this.openForm({ name, roles: [...roles], isEdit: true });
            this.formError = null;
        },
        async saveGroup() {
            if (!this.editingGroup) return;
            const name = String(this.editingGroup.name || '').trim();
            if (!name) {
                this.formError = this.t('admin_groups_name_required', 'Group name is required.');
                this.$nextTick(() => document.getElementById('adminGroupName')?.focus());
                return;
            }
            if (!this.editingGroup.isEdit && !/^[\p{L}\p{N}][\p{L}\p{N} _-]{0,63}$/u.test(name.normalize('NFC'))) {
                this.formError = this.t('error_role_name_invalid');
                this.$nextTick(() => document.getElementById('adminGroupName')?.focus());
                return;
            }
            this.formError = null;
            this.error = null;
            this.isSavingGroup = true;
            try {
                const response = await Api.post('groups', { name, roles: this.editingGroup.roles, create: !this.editingGroup.isEdit });
                if (await this.followOwnChange(response, this.t('admin_groups_saved', 'Group saved.'))) return;
                await this.loadGroups();
                this.editingGroup = null;
                this.error = null;
                this.toastSuccess(this.t('admin_groups_saved', 'Group saved.'));
                await this.offerToStopLinks(response);
            } catch (e) {
                if (e.code === 'group_exists' || e.key === 'error_role_name_invalid') {
                    this.formError = e.message;
                    this.$nextTick(() => document.getElementById('adminGroupName')?.focus());
                    return;
                }
                this.reportFailure(e, this.t('admin_groups_save_failed', 'Failed to save group.'));
            } finally {
                this.isSavingGroup = false;
            }
        },
        async deleteGroup(name) {
            this.error = null;
            try {
                const usage = await Api.get(`groups/${encodeURIComponent(name)}/usage`);
                this.usageByGroup[name] = usage;

                if ((usage.assigned_users_count ?? 0) > 0) {
                    const usersPreview = (usage.assigned_users || []).slice(0, 6).join(', ');
                    await Swal.fire({
                        icon: 'warning',
                        title: this.t('admin_groups_in_use_title', 'Group still assigned'),
                        text: `${this.t('admin_groups_users_badge', 'Users')} (${usage.assigned_users_count}): ${usersPreview}${usage.assigned_users_count > 6 ? ', …' : ''}`,
                        confirmButtonText: this.t('admin_ok', 'OK')
                    });
                    return;
                }

                const confirmed = await this.confirmDanger(
                    this.t('admin_groups_delete_title', 'Delete group?'),
                    this.t('admin_groups_delete_text', 'The group {name} will be deleted.', { name }),
                    this.t('admin_groups_delete', 'Delete group')
                );
                if (!confirmed) return;

                await Api.delete('groups/' + encodeURIComponent(name));
                await this.loadGroups();
                this.toastSuccess(this.t('admin_groups_deleted', 'Group deleted.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('admin_groups_delete_failed', 'Failed to delete group.'));
            }
        }
    }
};
