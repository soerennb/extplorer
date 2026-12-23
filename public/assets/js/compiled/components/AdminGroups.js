const AdminGroups = {
    mixins: [AdminShared],
    adminForm: 'editingGroup',
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode } = _Vue

const _hoisted_1 = {
  key: 0,
  class: "alert alert-danger small",
  role: "alert"
}
const _hoisted_2 = {
  key: 0,
  class: "d-flex align-items-end justify-content-end gap-2 mb-3"
}
const _hoisted_3 = ["onClick"]
const _hoisted_4 = {
  key: 1,
  class: "text-center text-muted py-5 border rounded bg-body-tertiary"
}
const _hoisted_5 = { class: "mb-1" }
const _hoisted_6 = { class: "small text-muted mb-3" }
const _hoisted_7 = ["onClick"]
const _hoisted_8 = {
  key: 2,
  class: "table-responsive admin-table-scroll"
}
const _hoisted_9 = {
  class: "table table-striped table-hover small align-middle admin-stack-table",
  "aria-labelledby": "adminSectionTitle"
}
const _hoisted_10 = { class: "sticky-top bg-body" }
const _hoisted_11 = { class: "text-end" }
const _hoisted_12 = ["data-label"]
const _hoisted_13 = ["data-label"]
const _hoisted_14 = { class: "d-flex flex-wrap gap-1 align-items-center" }
const _hoisted_15 = ["title"]
const _hoisted_16 = ["title"]
const _hoisted_17 = {
  key: 0,
  class: "small text-muted mt-1"
}
const _hoisted_18 = ["data-label"]
const _hoisted_19 = ["data-label"]
const _hoisted_20 = ["onClick", "title", "aria-label"]
const _hoisted_21 = ["onClick", "disabled", "title", "aria-label"]
const _hoisted_22 = {
  key: 1,
  class: "card admin-form bg-body-tertiary border"
}
const _hoisted_23 = { class: "card-body" }
const _hoisted_24 = { class: "h6" }
const _hoisted_25 = {
  key: 0,
  class: "mb-2"
}
const _hoisted_26 = {
  class: "form-label small fw-bold",
  for: "adminGroupName"
}
const _hoisted_27 = ["aria-invalid", "aria-describedby", "placeholder", "onUpdate:modelValue", "onInput"]
const _hoisted_28 = {
  key: 0,
  id: "adminGroupNameError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_29 = {
  key: 1,
  id: "adminGroupNameHint",
  class: "form-text"
}
const _hoisted_30 = { class: "small d-block mb-1" }
const _hoisted_31 = { class: "d-flex flex-wrap gap-2" }
const _hoisted_32 = ["id", "value", "onUpdate:modelValue"]
const _hoisted_33 = ["for"]
const _hoisted_34 = { class: "mt-3 text-end" }
const _hoisted_35 = ["onClick", "disabled"]
const _hoisted_36 = ["onClick", "disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, vShow: _vShow, withDirectives: _withDirectives, vModelText: _vModelText, normalizeClass: _normalizeClass, vModelCheckbox: _vModelCheckbox } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      _withDirectives(_createElementVNode("div", null, [
        (Object.keys(groupsList).length > 0)
          ? (_openBlock(), _createElementBlock("div", _hoisted_2, [
              _createElementVNode("button", {
                class: "btn btn-primary btn-sm btn-icon-label",
                onClick: showAddGroupForm
              }, [
                _cache[0] || (_cache[0] = _createElementVNode("i", {
                  class: "ri-add-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('admin_groups_add', 'Add Group')), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_3)
            ]))
          : _createCommentVNode("v-if", true),
        (Object.keys(groupsList).length === 0)
          ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
              _cache[2] || (_cache[2] = _createElementVNode("i", {
                class: "ri-group-line fs-1 d-block mb-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("p", _hoisted_5, _toDisplayString(t('admin_groups_empty', 'No groups defined yet.')), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_6, _toDisplayString(t('admin_groups_empty_desc', 'Create a group to bundle roles for several users.')), 1 /* TEXT */),
              _createElementVNode("button", {
                class: "btn btn-primary btn-sm btn-icon-label",
                onClick: showAddGroupForm
              }, [
                _cache[1] || (_cache[1] = _createElementVNode("i", {
                  class: "ri-add-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('admin_groups_add', 'Add Group')), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_7)
            ]))
          : (_openBlock(), _createElementBlock("div", _hoisted_8, [
              _createElementVNode("table", _hoisted_9, [
                _createElementVNode("thead", _hoisted_10, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, _toDisplayString(t('admin_groups_col_name', 'Group Name')), 1 /* TEXT */),
                    _createElementVNode("th", null, _toDisplayString(t('admin_groups_col_usage', 'Usage')), 1 /* TEXT */),
                    _createElementVNode("th", null, _toDisplayString(t('admin_groups_col_roles', 'Assigned Roles')), 1 /* TEXT */),
                    _createElementVNode("th", _hoisted_11, _toDisplayString(t('admin_actions', 'Actions')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(groupsList, (roles, name) => {
                    return (_openBlock(), _createElementBlock("tr", { key: name }, [
                      _createElementVNode("td", {
                        class: "fw-semibold",
                        "data-label": t('admin_groups_col_name', 'Group Name')
                      }, _toDisplayString(groupName(name)), 9 /* TEXT, PROPS */, _hoisted_12),
                      _createElementVNode("td", { "data-label": t('admin_groups_col_usage', 'Usage') }, [
                        _createElementVNode("div", _hoisted_14, [
                          _createElementVNode("span", {
                            class: "badge text-bg-secondary",
                            title: t('admin_groups_assigned_users_title', 'Assigned users: ') + groupUsage(name).assigned_users_count
                          }, _toDisplayString(t('admin_groups_users_count', '', { count: groupUsage(name).assigned_users_count || 0 })), 9 /* TEXT, PROPS */, _hoisted_15),
                          _createElementVNode("span", {
                            class: "badge text-bg-primary",
                            title: t('admin_groups_roles_granted_title', 'Roles granted: ') + groupUsage(name).roles_count
                          }, _toDisplayString(t('admin_groups_roles_count', '', { count: groupUsage(name).roles_count || 0 })), 9 /* TEXT, PROPS */, _hoisted_16)
                        ]),
                        (groupUsage(name).assigned_users_count)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_17, _toDisplayString(t('admin_groups_unassign_hint', 'Unassign users before deleting.')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_13),
                      _createElementVNode("td", { "data-label": t('admin_groups_col_roles', 'Assigned Roles') }, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(roles, (r) => {
                          return (_openBlock(), _createElementBlock("span", {
                            key: r,
                            class: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle me-1"
                          }, _toDisplayString(roleName(r)), 1 /* TEXT */))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 8 /* PROPS */, _hoisted_18),
                      _createElementVNode("td", {
                        class: "text-end text-nowrap",
                        "data-label": t('admin_actions', 'Actions')
                      }, [
                        _createElementVNode("button", {
                          class: "btn btn-sm btn-outline-primary me-1",
                          onClick: $event => (editGroup(name, roles)),
                          title: t('admin_groups_group_label', 'Group: ') + name,
                          "aria-label": t('admin_groups_group_label', 'Group: ') + name
                        }, [...(_cache[3] || (_cache[3] = [
                          _createElementVNode("i", {
                            class: "ri-edit-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_20),
                        _createElementVNode("button", {
                          class: "btn btn-sm btn-outline-danger",
                          onClick: $event => (deleteGroup(name)),
                          disabled: !canDeleteGroup(name),
                          title: deleteDisabledReason(name),
                          "aria-label": t('delete', 'Delete') + ': ' + name
                        }, [...(_cache[4] || (_cache[4] = [
                          _createElementVNode("i", {
                            class: "ri-delete-bin-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_21)
                      ], 8 /* PROPS */, _hoisted_19)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ])
            ]))
      ], 512 /* NEED_PATCH */), [
        [_vShow, !editingGroup]
      ]),
      editingGroup
        ? (_openBlock(), _createElementBlock("div", _hoisted_22, [
            _createElementVNode("div", _hoisted_23, [
              _createElementVNode("h2", _hoisted_24, _toDisplayString(t('admin_groups_group_label', 'Group: ')) + _toDisplayString(editingGroup.name || t('admin_new', 'New')), 1 /* TEXT */),
              (!editingGroup.isEdit)
                ? (_openBlock(), _createElementBlock("div", _hoisted_25, [
                    _createElementVNode("label", _hoisted_26, _toDisplayString(t('admin_groups_col_name', 'Group Name')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("input", {
                      type: "text",
                      id: "adminGroupName",
                      class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': formError }]),
                      "aria-invalid": formError ? 'true' : 'false',
                      "aria-describedby": formError ? 'adminGroupNameError' : 'adminGroupNameHint',
                      placeholder: t('admin_groups_col_name', 'Group Name'),
                      "onUpdate:modelValue": $event => ((editingGroup.name) = $event),
                      onInput: $event => (formError = null)
                    }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_27), [
                      [_vModelText, editingGroup.name]
                    ]),
                    formError
                      ? (_openBlock(), _createElementBlock("div", _hoisted_28, _toDisplayString(formError), 1 /* TEXT */))
                      : (_openBlock(), _createElementBlock("div", _hoisted_29, _toDisplayString(t('admin_groups_name_hint')), 1 /* TEXT */))
                  ]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("label", _hoisted_30, _toDisplayString(t('admin_groups_roles_label', 'Roles')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_31, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(rolesList, (perms, rname) => {
                  return (_openBlock(), _createElementBlock("div", {
                    key: rname,
                    class: "form-check small"
                  }, [
                    _withDirectives(_createElementVNode("input", {
                      class: "form-check-input",
                      type: "checkbox",
                      id: 'admin_group_chk_r_'+rname,
                      value: rname,
                      "onUpdate:modelValue": $event => ((editingGroup.roles) = $event)
                    }, null, 8 /* PROPS */, _hoisted_32), [
                      [_vModelCheckbox, editingGroup.roles]
                    ]),
                    _createElementVNode("label", {
                      class: "form-check-label",
                      for: 'admin_group_chk_r_'+rname
                    }, _toDisplayString(roleName(rname)), 9 /* TEXT, PROPS */, _hoisted_33)
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ]),
              _createElementVNode("div", _hoisted_34, [
                _createElementVNode("button", {
                  class: "btn btn-secondary btn-sm me-2",
                  onClick: closeForm,
                  disabled: isSavingGroup
                }, _toDisplayString(t('cancel', 'Cancel')), 9 /* TEXT, PROPS */, _hoisted_35),
                _createElementVNode("button", {
                  class: "btn btn-primary btn-sm",
                  onClick: saveGroup,
                  disabled: isSavingGroup
                }, _toDisplayString(isSavingGroup ? t('admin_saving', 'Saving…') : t('save', 'Save')), 9 /* TEXT, PROPS */, _hoisted_36)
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
