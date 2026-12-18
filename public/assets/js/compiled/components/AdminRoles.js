const AdminRoles = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode } = _Vue

const _hoisted_1 = { class: "d-flex align-items-end justify-content-end gap-2 mb-3" }
const _hoisted_2 = ["onClick"]
const _hoisted_3 = {
  key: 0,
  class: "alert alert-danger small"
}
const _hoisted_4 = { class: "table-responsive admin-table-scroll" }
const _hoisted_5 = { class: "table table-striped table-hover small align-middle admin-stack-table" }
const _hoisted_6 = { class: "sticky-top bg-body" }
const _hoisted_7 = { class: "text-end" }
const _hoisted_8 = ["data-label"]
const _hoisted_9 = ["data-label"]
const _hoisted_10 = { class: "d-flex flex-wrap gap-1 align-items-center" }
const _hoisted_11 = ["title"]
const _hoisted_12 = ["title"]
const _hoisted_13 = ["title"]
const _hoisted_14 = ["title"]
const _hoisted_15 = {
  key: 0,
  class: "small text-muted mt-1"
}
const _hoisted_16 = ["data-label"]
const _hoisted_17 = {
  key: 0,
  class: "d-flex flex-wrap gap-1"
}
const _hoisted_18 = ["title"]
const _hoisted_19 = {
  key: 1,
  class: "text-muted small"
}
const _hoisted_20 = ["data-label"]
const _hoisted_21 = ["onClick", "title", "aria-label"]
const _hoisted_22 = ["onClick", "disabled", "title", "aria-label"]
const _hoisted_23 = {
  key: 0,
  class: "admin-stack-empty"
}
const _hoisted_24 = {
  colspan: "4",
  class: "text-center text-muted py-4"
}
const _hoisted_25 = {
  key: 1,
  class: "card mt-3 bg-body-tertiary border"
}
const _hoisted_26 = { class: "card-body" }
const _hoisted_27 = { class: "h6" }
const _hoisted_28 = {
  key: 0,
  class: "mb-2"
}
const _hoisted_29 = {
  class: "form-label small fw-bold",
  for: "adminRoleName"
}
const _hoisted_30 = ["aria-invalid", "aria-describedby", "placeholder", "onUpdate:modelValue", "onInput"]
const _hoisted_31 = {
  key: 0,
  id: "adminRoleNameError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_32 = { class: "form-label small fw-bold d-block mb-2" }
const _hoisted_33 = { class: "row g-2" }
const _hoisted_34 = {
  key: 0,
  class: "col-md-6"
}
const _hoisted_35 = { class: "form-check" }
const _hoisted_36 = ["onUpdate:modelValue"]
const _hoisted_37 = {
  class: "form-check-label small",
  for: "adminRolePermAll"
}
const _hoisted_38 = { class: "fw-semibold" }
const _hoisted_39 = { class: "d-block text-muted" }
const _hoisted_40 = { class: "form-check" }
const _hoisted_41 = ["id", "value", "onUpdate:modelValue"]
const _hoisted_42 = ["for"]
const _hoisted_43 = { class: "fw-semibold" }
const _hoisted_44 = { class: "ms-1 text-muted" }
const _hoisted_45 = { class: "d-block text-muted" }
const _hoisted_46 = { class: "mt-3 text-end" }
const _hoisted_47 = ["onClick", "disabled"]
const _hoisted_48 = ["onClick", "disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, vModelText: _vModelText, normalizeClass: _normalizeClass, withDirectives: _withDirectives, vModelCheckbox: _vModelCheckbox } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("button", {
          class: "btn btn-primary btn-sm btn-icon-label",
          onClick: showAddRoleForm
        }, [
          _cache[0] || (_cache[0] = _createElementVNode("i", {
            class: "ri-add-line",
            "aria-hidden": "true"
          }, null, -1 /* CACHED */)),
          _createElementVNode("span", null, _toDisplayString(t('admin_roles_add', 'Add Role')), 1 /* TEXT */)
        ], 8 /* PROPS */, _hoisted_2)
      ]),
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_3, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      _createElementVNode("div", _hoisted_4, [
        _createElementVNode("table", _hoisted_5, [
          _createElementVNode("thead", _hoisted_6, [
            _createElementVNode("tr", null, [
              _createElementVNode("th", null, _toDisplayString(t('admin_roles_col_name', 'Role Name')), 1 /* TEXT */),
              _createElementVNode("th", null, _toDisplayString(t('admin_roles_col_usage', 'Usage')), 1 /* TEXT */),
              _createElementVNode("th", null, _toDisplayString(t('admin_roles_col_permissions', 'Permissions')), 1 /* TEXT */),
              _createElementVNode("th", _hoisted_7, _toDisplayString(t('admin_actions', 'Actions')), 1 /* TEXT */)
            ])
          ]),
          _createElementVNode("tbody", null, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(rolesList, (perms, name) => {
              return (_openBlock(), _createElementBlock("tr", { key: name }, [
                _createElementVNode("td", {
                  class: "fw-semibold",
                  "data-label": t('admin_roles_col_name', 'Role Name')
                }, _toDisplayString(name), 9 /* TEXT, PROPS */, _hoisted_8),
                _createElementVNode("td", { "data-label": t('admin_roles_col_usage', 'Usage') }, [
                  _createElementVNode("div", _hoisted_10, [
                    (roleUsage(name).protected)
                      ? (_openBlock(), _createElementBlock("span", {
                          key: 0,
                          class: "badge text-bg-warning",
                          title: t('admin_roles_system_role_title', 'System role')
                        }, _toDisplayString(t('admin_roles_system_role_badge', 'System')), 9 /* TEXT, PROPS */, _hoisted_11))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("span", {
                      class: "badge text-bg-secondary",
                      title: t('admin_roles_direct_users_title', 'Direct users: ') + roleUsage(name).direct_users_count
                    }, _toDisplayString(t('admin_roles_users_badge', 'Users')) + " " + _toDisplayString(roleUsage(name).direct_users_count), 9 /* TEXT, PROPS */, _hoisted_12),
                    _createElementVNode("span", {
                      class: "badge text-bg-info",
                      title: t('admin_roles_groups_title', 'Groups: ') + roleUsage(name).groups_count
                    }, _toDisplayString(t('admin_roles_groups_badge', 'Groups')) + " " + _toDisplayString(roleUsage(name).groups_count), 9 /* TEXT, PROPS */, _hoisted_13),
                    (roleUsage(name).users_via_groups_count)
                      ? (_openBlock(), _createElementBlock("span", {
                          key: 1,
                          class: "badge text-bg-light border",
                          title: t('admin_roles_via_groups_title', 'Users via groups: ') + roleUsage(name).users_via_groups_count
                        }, _toDisplayString(t('admin_roles_via_groups_badge', 'Via Groups')) + " " + _toDisplayString(roleUsage(name).users_via_groups_count), 9 /* TEXT, PROPS */, _hoisted_14))
                      : _createCommentVNode("v-if", true)
                  ]),
                  (roleUsage(name).direct_users_count || roleUsage(name).groups_count)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_15, _toDisplayString(t('admin_roles_remove_assignments_hint', 'Remove assignments before deleting.')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ], 8 /* PROPS */, _hoisted_9),
                _createElementVNode("td", { "data-label": t('admin_roles_col_permissions', 'Permissions') }, [
                  (perms.length)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_17, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(perms, (perm) => {
                          return (_openBlock(), _createElementBlock("span", {
                            key: perm,
                            class: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle admin-badge",
                            title: perm
                          }, _toDisplayString(permissionLabel(perm)), 9 /* TEXT, PROPS */, _hoisted_18))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]))
                    : (_openBlock(), _createElementBlock("span", _hoisted_19, "—"))
                ], 8 /* PROPS */, _hoisted_16),
                _createElementVNode("td", {
                  class: "text-end",
                  "data-label": t('admin_actions', 'Actions')
                }, [
                  _createElementVNode("button", {
                    class: "btn btn-sm btn-outline-primary me-1",
                    onClick: $event => (editRole(name, perms)),
                    title: t('admin_roles_role_label', 'Role: ') + name,
                    "aria-label": t('admin_roles_role_label', 'Role: ') + name
                  }, [...(_cache[1] || (_cache[1] = [
                    _createElementVNode("i", {
                      class: "ri-edit-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_21),
                  _createElementVNode("button", {
                    class: "btn btn-sm btn-outline-danger",
                    onClick: $event => (deleteRole(name)),
                    disabled: !canDeleteRole(name),
                    title: deleteDisabledReason(name),
                    "aria-label": t('delete', 'Delete') + ': ' + name
                  }, [...(_cache[2] || (_cache[2] = [
                    _createElementVNode("i", {
                      class: "ri-delete-bin-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_22)
                ], 8 /* PROPS */, _hoisted_20)
              ]))
            }), 128 /* KEYED_FRAGMENT */)),
            (Object.keys(rolesList).length === 0)
              ? (_openBlock(), _createElementBlock("tr", _hoisted_23, [
                  _createElementVNode("td", _hoisted_24, _toDisplayString(t('admin_roles_empty', 'No roles defined.')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      editingRole
        ? (_openBlock(), _createElementBlock("div", _hoisted_25, [
            _createElementVNode("div", _hoisted_26, [
              _createElementVNode("h2", _hoisted_27, _toDisplayString(t('admin_roles_role_label', 'Role: ')) + _toDisplayString(editingRole.name || t('admin_new', 'New')), 1 /* TEXT */),
              (!editingRole.isEdit)
                ? (_openBlock(), _createElementBlock("div", _hoisted_28, [
                    _createElementVNode("label", _hoisted_29, _toDisplayString(t('admin_roles_col_name', 'Role Name')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("input", {
                      type: "text",
                      id: "adminRoleName",
                      class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': formError }]),
                      "aria-invalid": formError ? 'true' : 'false',
                      "aria-describedby": formError ? 'adminRoleNameError' : null,
                      placeholder: t('admin_roles_col_name', 'Role Name'),
                      "onUpdate:modelValue": $event => ((editingRole.name) = $event),
                      onInput: $event => (formError = null)
                    }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_30), [
                      [_vModelText, editingRole.name]
                    ]),
                    formError
                      ? (_openBlock(), _createElementBlock("div", _hoisted_31, _toDisplayString(formError), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("label", _hoisted_32, _toDisplayString(t('admin_roles_permissions_label', 'Permissions')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_33, [
                (editingRole.name === 'admin')
                  ? (_openBlock(), _createElementBlock("div", _hoisted_34, [
                      _createElementVNode("div", _hoisted_35, [
                        _withDirectives(_createElementVNode("input", {
                          class: "form-check-input",
                          type: "checkbox",
                          id: "adminRolePermAll",
                          value: "*",
                          "onUpdate:modelValue": $event => ((editingRole.perms) = $event)
                        }, null, 8 /* PROPS */, _hoisted_36), [
                          [_vModelCheckbox, editingRole.perms]
                        ]),
                        _createElementVNode("label", _hoisted_37, [
                          _createElementVNode("span", _hoisted_38, _toDisplayString(permissionLabel('*')), 1 /* TEXT */),
                          _createElementVNode("span", _hoisted_39, _toDisplayString(permissionDescription('*')), 1 /* TEXT */)
                        ])
                      ])
                    ]))
                  : _createCommentVNode("v-if", true),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(permissionCatalog, (perm) => {
                  return (_openBlock(), _createElementBlock("div", {
                    key: perm,
                    class: "col-md-6"
                  }, [
                    _createElementVNode("div", _hoisted_40, [
                      _withDirectives(_createElementVNode("input", {
                        class: "form-check-input",
                        type: "checkbox",
                        id: 'adminRolePerm_' + perm,
                        value: perm,
                        "onUpdate:modelValue": $event => ((editingRole.perms) = $event)
                      }, null, 8 /* PROPS */, _hoisted_41), [
                        [_vModelCheckbox, editingRole.perms]
                      ]),
                      _createElementVNode("label", {
                        class: "form-check-label small",
                        for: 'adminRolePerm_' + perm
                      }, [
                        _createElementVNode("span", _hoisted_43, _toDisplayString(permissionLabel(perm)), 1 /* TEXT */),
                        _createElementVNode("code", _hoisted_44, _toDisplayString(perm), 1 /* TEXT */),
                        _createElementVNode("span", _hoisted_45, _toDisplayString(permissionDescription(perm)), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_42)
                    ])
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ]),
              _createElementVNode("div", _hoisted_46, [
                _createElementVNode("button", {
                  class: "btn btn-secondary btn-sm me-2",
                  onClick: $event => (editingRole = null),
                  disabled: isSavingRole
                }, _toDisplayString(t('cancel', 'Cancel')), 9 /* TEXT, PROPS */, _hoisted_47),
                _createElementVNode("button", {
                  class: "btn btn-primary btn-sm",
                  onClick: saveRole,
                  disabled: isSavingRole
                }, _toDisplayString(isSavingRole ? t('admin_saving', 'Saving…') : t('save', 'Save')), 9 /* TEXT, PROPS */, _hoisted_48)
              ])
            ])
          ]))
        : _createCommentVNode("v-if", true)
    ]))
  }
}
})(Vue),
    data() {
        return {
            rolesList: {},
            permissionCatalog: [],
            usageByRole: {},
            protectedRoles: ['admin', 'user'],
            editingRole: null,
            isSavingRole: false,
            error: null,
            formError: null
        };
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
        permissionLabel(permission) {
            if (permission === '*') return this.t('admin_perm_all', 'All permissions (administrator)');
            return this.t('admin_perm_' + permission, permission);
        },
        permissionDescription(permission) {
            const key = permission === '*' ? 'admin_perm_all_desc' : 'admin_perm_' + permission + '_desc';
            return this.t(key, '');
        },
        showAddRoleForm() {
            this.editingRole = { name: '', perms: [], isEdit: false };
            this.formError = null;
        },
        editRole(name, perms) {
            this.editingRole = { name, perms: [...perms], isEdit: true };
            this.formError = null;
        },
        async saveRole() {
            if (!this.editingRole) return;
            const name = String(this.editingRole.name || '').trim();
            if (!name) {
                this.formError = this.t('admin_roles_name_required', 'Role name is required.');
                this.$nextTick(() => document.getElementById('adminRoleName')?.focus());
                return;
            }
            this.formError = null;
            this.isSavingRole = true;
            try {
                const perms = [...this.editingRole.perms];
                await Api.post('roles', { name, permissions: perms });
                await this.loadRoles();
                this.editingRole = null;
                this.error = null;
                this.toastSuccess(this.t('admin_roles_saved', 'Role saved.'));
            } catch (e) {
                this.error = e.message;
                this.toastError(this.t('admin_roles_save_failed', 'Failed to save role.'));
            } finally {
                this.isSavingRole = false;
            }
        },
        async deleteRole(name) {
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
                    this.t('admin_roles_delete_text_prefix', 'This will delete the role ') + name + '.'
                );
                if (!confirmed) return;

                await Api.delete('roles/' + name);
                await this.loadRoles();
                this.toastSuccess(this.t('admin_roles_deleted', 'Role deleted.'));
            } catch (e) {
                this.error = e.message;
                this.toastError(this.t('admin_roles_delete_failed', 'Failed to delete role.'));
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
