const AdminUsers = {
    mixins: [AdminShared],
    adminForm: 'editingUser',
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = { class: "d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3" }
const _hoisted_2 = { class: "flex-grow-1" }
const _hoisted_3 = {
  class: "form-label small fw-bold mb-1",
  for: "adminUsersSearch"
}
const _hoisted_4 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_5 = ["onClick"]
const _hoisted_6 = {
  key: 0,
  class: "alert alert-danger small"
}
const _hoisted_7 = { class: "table-responsive admin-table-scroll" }
const _hoisted_8 = { class: "table table-striped table-hover small align-middle admin-stack-table" }
const _hoisted_9 = { class: "sticky-top bg-body" }
const _hoisted_10 = { class: "text-end" }
const _hoisted_11 = ["data-label"]
const _hoisted_12 = {
  key: 0,
  class: "d-block small text-muted"
}
const _hoisted_13 = {
  key: 1,
  class: "badge text-bg-danger ms-1"
}
const _hoisted_14 = ["data-label"]
const _hoisted_15 = ["data-label"]
const _hoisted_16 = ["data-label"]
const _hoisted_17 = ["data-label"]
const _hoisted_18 = ["onClick", "title", "aria-label"]
const _hoisted_19 = ["onClick", "disabled", "title", "aria-label"]
const _hoisted_20 = {
  key: 0,
  class: "admin-stack-empty"
}
const _hoisted_21 = {
  colspan: "5",
  class: "text-center text-muted py-4"
}
const _hoisted_22 = {
  key: 1,
  class: "card admin-form mt-3 bg-body-tertiary border"
}
const _hoisted_23 = { class: "card-body" }
const _hoisted_24 = { class: "d-flex align-items-center justify-content-between mb-2" }
const _hoisted_25 = { class: "h6 mb-0" }
const _hoisted_26 = { class: "small text-muted" }
const _hoisted_27 = { class: "row g-2" }
const _hoisted_28 = {
  key: 0,
  class: "col-md-6"
}
const _hoisted_29 = {
  class: "form-label small",
  for: "adminUserUsername"
}
const _hoisted_30 = ["aria-invalid", "aria-describedby", "onUpdate:modelValue", "onInput"]
const _hoisted_31 = {
  key: 0,
  id: "adminUserUsernameError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_32 = {
  key: 1,
  id: "adminUserUsernameHint",
  class: "form-text"
}
const _hoisted_33 = { class: "col-md-6" }
const _hoisted_34 = {
  class: "form-label small",
  for: "adminUserPassword"
}
const _hoisted_35 = {
  key: 0,
  class: "text-danger",
  "aria-hidden": "true"
}
const _hoisted_36 = { class: "input-group input-group-sm" }
const _hoisted_37 = ["type", "aria-invalid", "aria-describedby", "onUpdate:modelValue", "disabled", "required", "onInput"]
const _hoisted_38 = ["disabled", "onClick", "aria-label", "aria-pressed"]
const _hoisted_39 = {
  key: 0,
  id: "adminUserPasswordError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_40 = {
  key: 1,
  id: "adminUserPasswordHint",
  class: "form-text"
}
const _hoisted_41 = {
  key: 2,
  class: "mt-2",
  "aria-live": "polite"
}
const _hoisted_42 = { class: "d-flex align-items-center gap-2" }
const _hoisted_43 = ["aria-valuenow"]
const _hoisted_44 = { class: "admin-pw-rules mt-1 mb-0" }
const _hoisted_45 = { class: "col-md-6" }
const _hoisted_46 = {
  class: "form-label small",
  for: "adminUserEmail"
}
const _hoisted_47 = ["aria-invalid", "aria-describedby", "onUpdate:modelValue", "onInput"]
const _hoisted_48 = {
  key: 0,
  id: "adminUserEmailError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_49 = {
  key: 1,
  id: "adminUserEmailHint",
  class: "form-text"
}
const _hoisted_50 = { class: "col-md-6" }
const _hoisted_51 = {
  class: "form-label small",
  for: "adminUserHome"
}
const _hoisted_52 = ["aria-invalid", "aria-describedby", "onUpdate:modelValue", "placeholder", "onInput"]
const _hoisted_53 = {
  key: 0,
  id: "adminUserHomeError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_54 = {
  id: "adminUserHomeHint",
  class: "form-text"
}
const _hoisted_55 = {
  key: 0,
  class: "form-text text-warning-emphasis"
}
const _hoisted_56 = { class: "col-md-6" }
const _hoisted_57 = {
  class: "form-label small",
  for: "adminUserRole"
}
const _hoisted_58 = ["onUpdate:modelValue", "disabled"]
const _hoisted_59 = ["value"]
const _hoisted_60 = {
  id: "adminUserRoleHint",
  class: "form-text"
}
const _hoisted_61 = { class: "col-md-6" }
const _hoisted_62 = {
  class: "form-label small",
  for: "adminUserAllowedExt"
}
const _hoisted_63 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_64 = { class: "col-md-6" }
const _hoisted_65 = {
  class: "form-label small",
  for: "adminUserBlockedExt"
}
const _hoisted_66 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_67 = {
  key: 0,
  class: "mt-1"
}
const _hoisted_68 = { class: "small text-muted d-block admin-note" }
const _hoisted_69 = { class: "col-md-12" }
const _hoisted_70 = { class: "form-label small d-block" }
const _hoisted_71 = {
  key: 0,
  class: "small text-muted"
}
const _hoisted_72 = ["onClick"]
const _hoisted_73 = {
  key: 1,
  class: "d-flex flex-wrap gap-2"
}
const _hoisted_74 = ["id", "value", "onUpdate:modelValue", "disabled"]
const _hoisted_75 = ["for"]
const _hoisted_76 = {
  key: 1,
  class: "col-md-12"
}
const _hoisted_77 = { class: "d-flex align-items-center justify-content-between" }
const _hoisted_78 = { class: "form-label small fw-bold mb-1" }
const _hoisted_79 = ["onClick", "disabled"]
const _hoisted_80 = { class: "form-text mb-1" }
const _hoisted_81 = {
  key: 0,
  class: "text-muted small"
}
const _hoisted_82 = {
  key: 1,
  class: "text-muted small"
}
const _hoisted_83 = {
  key: 2,
  class: "d-flex flex-wrap gap-1"
}
const _hoisted_84 = {
  key: 0,
  class: "form-check mt-3"
}
const _hoisted_85 = ["onUpdate:modelValue", "disabled", "aria-describedby"]
const _hoisted_86 = {
  class: "form-check-label small",
  for: "adminUserDisabled"
}
const _hoisted_87 = {
  key: 0,
  id: "adminUserDisabledHint",
  class: "form-text"
}
const _hoisted_88 = {
  key: 1,
  class: "mt-3"
}
const _hoisted_89 = ["onClick", "disabled"]
const _hoisted_90 = {
  id: "adminUserReset2faHint",
  class: "form-text"
}
const _hoisted_91 = {
  key: 2,
  class: "alert alert-danger small py-2 mt-3 mb-0",
  role: "alert"
}
const _hoisted_92 = { class: "mt-3 text-end" }
const _hoisted_93 = ["onClick", "disabled"]
const _hoisted_94 = ["onClick", "disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, vModelText: _vModelText, withDirectives: _withDirectives, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, createTextVNode: _createTextVNode, normalizeClass: _normalizeClass, vModelDynamic: _vModelDynamic, vModelSelect: _vModelSelect, withModifiers: _withModifiers, vModelCheckbox: _vModelCheckbox } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _createElementVNode("label", _hoisted_3, _toDisplayString(t('admin_users_search_label', 'Search Users')), 1 /* TEXT */),
          _withDirectives(_createElementVNode("input", {
            type: "text",
            id: "adminUsersSearch",
            class: "form-control form-control-sm",
            "onUpdate:modelValue": $event => ((searchQuery) = $event),
            placeholder: t('admin_users_search_placeholder', 'Filter by username, role or home directory')
          }, null, 8 /* PROPS */, _hoisted_4), [
            [
              _vModelText,
              searchQuery,
              void 0,
              { trim: true }
            ]
          ])
        ]),
        _createElementVNode("div", null, [
          _createElementVNode("button", {
            class: "btn btn-primary btn-sm btn-icon-label",
            onClick: showAddForm
          }, [
            _cache[0] || (_cache[0] = _createElementVNode("i", {
              class: "ri-user-add-line",
              "aria-hidden": "true"
            }, null, -1 /* CACHED */)),
            _createElementVNode("span", null, _toDisplayString(t('admin_users_add', 'Add User')), 1 /* TEXT */)
          ], 8 /* PROPS */, _hoisted_5)
        ])
      ]),
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_6, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      _createElementVNode("div", _hoisted_7, [
        _createElementVNode("table", _hoisted_8, [
          _createElementVNode("thead", _hoisted_9, [
            _createElementVNode("tr", null, [
              _createElementVNode("th", null, _toDisplayString(t('admin_users_col_username', 'Username')), 1 /* TEXT */),
              _createElementVNode("th", null, _toDisplayString(t('admin_users_col_role', 'Role')), 1 /* TEXT */),
              _createElementVNode("th", null, _toDisplayString(t('admin_users_col_groups', 'Groups')), 1 /* TEXT */),
              _createElementVNode("th", null, _toDisplayString(t('admin_users_col_home', 'Home Dir')), 1 /* TEXT */),
              _createElementVNode("th", _hoisted_10, _toDisplayString(t('admin_actions', 'Actions')), 1 /* TEXT */)
            ])
          ]),
          _createElementVNode("tbody", null, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filteredUsers, (user) => {
              return (_openBlock(), _createElementBlock("tr", { key: user.username }, [
                _createElementVNode("td", {
                  class: "fw-semibold",
                  "data-label": t('admin_users_col_username', 'Username')
                }, [
                  _createTextVNode(_toDisplayString(user.display_name || user.username), 1 /* TEXT */),
                  (user.auth_source === 'external')
                    ? (_openBlock(), _createElementBlock("span", _hoisted_12, _toDisplayString(t('external_auth_managed')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  (userStatus(user))
                    ? (_openBlock(), _createElementBlock("span", _hoisted_13, _toDisplayString(userStatus(user)), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ], 8 /* PROPS */, _hoisted_11),
                _createElementVNode("td", { "data-label": t('admin_users_col_role', 'Role') }, _toDisplayString(user.role || '—'), 9 /* TEXT, PROPS */, _hoisted_14),
                _createElementVNode("td", { "data-label": t('admin_users_col_groups', 'Groups') }, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList((user.groups || []), (g) => {
                    return (_openBlock(), _createElementBlock("span", {
                      key: g,
                      class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1"
                    }, _toDisplayString(g), 1 /* TEXT */))
                  }), 128 /* KEYED_FRAGMENT */))
                ], 8 /* PROPS */, _hoisted_15),
                _createElementVNode("td", {
                  class: "text-muted small",
                  "data-label": t('admin_users_col_home', 'Home Dir')
                }, _toDisplayString(user.home_dir), 9 /* TEXT, PROPS */, _hoisted_16),
                _createElementVNode("td", {
                  class: "text-end text-nowrap",
                  "data-label": t('admin_actions', 'Actions')
                }, [
                  _createElementVNode("button", {
                    class: "btn btn-sm btn-outline-primary me-1",
                    onClick: $event => (editUser(user)),
                    title: t('admin_users_edit_prefix', 'Edit User: ') + user.username,
                    "aria-label": t('admin_users_edit_prefix', 'Edit User: ') + user.username
                  }, [...(_cache[1] || (_cache[1] = [
                    _createElementVNode("i", {
                      class: "ri-edit-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_18),
                  _createElementVNode("button", {
                    class: "btn btn-sm btn-outline-danger",
                    onClick: $event => (deleteUser(user)),
                    disabled: user.username === currentUsername,
                    title: t('delete', 'Delete') + ': ' + user.username,
                    "aria-label": t('delete', 'Delete') + ': ' + user.username
                  }, [...(_cache[2] || (_cache[2] = [
                    _createElementVNode("i", {
                      class: "ri-delete-bin-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_19)
                ], 8 /* PROPS */, _hoisted_17)
              ]))
            }), 128 /* KEYED_FRAGMENT */)),
            (filteredUsers.length === 0)
              ? (_openBlock(), _createElementBlock("tr", _hoisted_20, [
                  _createElementVNode("td", _hoisted_21, _toDisplayString(t('admin_users_empty', 'No users match your filter.')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      editingUser
        ? (_openBlock(), _createElementBlock("div", _hoisted_22, [
            _createElementVNode("div", _hoisted_23, [
              _createElementVNode("div", _hoisted_24, [
                _createElementVNode("h2", _hoisted_25, _toDisplayString(isNew ? t('admin_users_add', 'Add User') : t('admin_users_edit_prefix', 'Edit User: ') + editingUser.username), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_26, _toDisplayString(t('admin_users_changes_apply', 'Changes apply immediately on save.')), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_27, [
                isNew
                  ? (_openBlock(), _createElementBlock("div", _hoisted_28, [
                      _createElementVNode("label", _hoisted_29, [
                        _createTextVNode(_toDisplayString(t('admin_users_field_username', 'Username')) + " ", 1 /* TEXT */),
                        _cache[3] || (_cache[3] = _createElementVNode("span", {
                          class: "text-danger",
                          "aria-hidden": "true"
                        }, "*", -1 /* CACHED */))
                      ]),
                      _withDirectives(_createElementVNode("input", {
                        id: "adminUserUsername",
                        type: "text",
                        class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.username }]),
                        "aria-invalid": fieldErrors.username ? 'true' : 'false',
                        "aria-describedby": fieldErrors.username ? 'adminUserUsernameError' : 'adminUserUsernameHint',
                        "onUpdate:modelValue": $event => ((editingUser.username) = $event),
                        autocomplete: "username",
                        required: "",
                        onInput: $event => (clearFieldError('username'))
                      }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_30), [
                        [_vModelText, editingUser.username]
                      ]),
                      (fieldErrors.username)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_31, _toDisplayString(fieldErrors.username), 1 /* TEXT */))
                        : (_openBlock(), _createElementBlock("div", _hoisted_32, _toDisplayString(t('admin_users_username_hint', 'Letters, numbers, dots, dashes and underscores.')), 1 /* TEXT */))
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_33, [
                  _createElementVNode("label", _hoisted_34, [
                    _createTextVNode(_toDisplayString(t('admin_users_field_password', 'Password')) + " ", 1 /* TEXT */),
                    isNew
                      ? (_openBlock(), _createElementBlock("span", _hoisted_35, "*"))
                      : _createCommentVNode("v-if", true),
                    _createTextVNode(" " + _toDisplayString(!isNew ? t('admin_users_leave_blank', '(Leave blank to keep)') : ''), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_36, [
                    _withDirectives(_createElementVNode("input", {
                      id: "adminUserPassword",
                      type: passwordVisible ? 'text' : 'password',
                      class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.password }]),
                      "aria-invalid": fieldErrors.password ? 'true' : 'false',
                      "aria-describedby": fieldErrors.password ? 'adminUserPasswordError' : 'adminUserPasswordHint',
                      "onUpdate:modelValue": $event => ((editingUser.password) = $event),
                      disabled: editingUser.auth_source === 'external',
                      autocomplete: "new-password",
                      required: isNew,
                      onInput: onPasswordInput
                    }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_37), [
                      [_vModelDynamic, editingUser.password]
                    ]),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm",
                      disabled: editingUser.auth_source === 'external',
                      onClick: $event => (passwordVisible = !passwordVisible),
                      "aria-label": passwordVisible ? t('hide_password', 'Hide password') : t('show_password', 'Show password'),
                      "aria-pressed": passwordVisible ? 'true' : 'false'
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(passwordVisible ? 'ri-eye-off-line' : 'ri-eye-line'),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */)
                    ], 8 /* PROPS */, _hoisted_38)
                  ]),
                  (fieldErrors.password)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_39, _toDisplayString(fieldErrors.password), 1 /* TEXT */))
                    : (_openBlock(), _createElementBlock("div", _hoisted_40, _toDisplayString(t(isNew ? 'admin_users_password_new_hint' : 'admin_users_password_hint')), 1 /* TEXT */)),
                  (editingUser.password && editingUser.auth_source !== 'external')
                    ? (_openBlock(), _createElementBlock("div", _hoisted_41, [
                        _createElementVNode("div", _hoisted_42, [
                          _createElementVNode("div", {
                            class: "progress admin-pw-bar flex-grow-1",
                            role: "progressbar",
                            "aria-valuenow": passwordStrength.score,
                            "aria-valuemin": "0",
                            "aria-valuemax": "4"
                          }, [
                            _createElementVNode("div", {
                              class: _normalizeClass(["progress-bar", 'admin-pw-score-' + passwordStrength.score + ' ' + passwordStrength.colorClass])
                            }, null, 2 /* CLASS */)
                          ], 8 /* PROPS */, _hoisted_43),
                          _createElementVNode("span", {
                            class: _normalizeClass(["small fw-semibold", passwordStrength.textClass])
                          }, _toDisplayString(passwordStrength.label), 3 /* TEXT, CLASS */)
                        ]),
                        _createElementVNode("ul", _hoisted_44, [
                          _createElementVNode("li", {
                            class: _normalizeClass(passwordChecks.length ? 'text-success' : 'text-muted')
                          }, _toDisplayString(t('password_rule_length', 'At least 12 characters')), 3 /* TEXT, CLASS */),
                          _createElementVNode("li", {
                            class: _normalizeClass(passwordChecks.nonWhitespace ? 'text-success' : 'text-muted')
                          }, _toDisplayString(t('admin_users_password_rule_non_whitespace', 'Contains a non-whitespace character')), 3 /* TEXT, CLASS */),
                          _createElementVNode("li", {
                            class: _normalizeClass(passwordChecks.maxBytes ? 'text-success' : 'text-muted')
                          }, _toDisplayString(t('admin_users_password_rule_max', 'At most 72 characters')), 3 /* TEXT, CLASS */)
                        ])
                      ]))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_45, [
                  _createElementVNode("label", _hoisted_46, _toDisplayString(t('email_address')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    id: "adminUserEmail",
                    type: "email",
                    maxlength: "254",
                    class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.email }]),
                    "aria-invalid": fieldErrors.email ? 'true' : 'false',
                    "aria-describedby": fieldErrors.email ? 'adminUserEmailError' : 'adminUserEmailHint',
                    "onUpdate:modelValue": $event => ((editingUser.email) = $event),
                    autocomplete: "off",
                    onInput: $event => (clearFieldError('email'))
                  }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_47), [
                    [_vModelText, editingUser.email]
                  ]),
                  (fieldErrors.email)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_48, _toDisplayString(fieldErrors.email), 1 /* TEXT */))
                    : (_openBlock(), _createElementBlock("div", _hoisted_49, _toDisplayString(t('admin_users_email_hint')), 1 /* TEXT */))
                ]),
                _createElementVNode("div", _hoisted_50, [
                  _createElementVNode("label", _hoisted_51, [
                    _createTextVNode(_toDisplayString(t('admin_users_field_home', 'Home Dir')) + " ", 1 /* TEXT */),
                    _cache[4] || (_cache[4] = _createElementVNode("span", {
                      class: "text-danger",
                      "aria-hidden": "true"
                    }, "*", -1 /* CACHED */))
                  ]),
                  _withDirectives(_createElementVNode("input", {
                    id: "adminUserHome",
                    type: "text",
                    class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.home_dir }]),
                    "aria-invalid": fieldErrors.home_dir ? 'true' : 'false',
                    "aria-describedby": fieldErrors.home_dir ? 'adminUserHomeError' : 'adminUserHomeHint',
                    "onUpdate:modelValue": $event => ((editingUser.home_dir) = $event),
                    placeholder: t('admin_users_home_placeholder', 'e.g. /alice'),
                    required: "",
                    onInput: $event => (clearFieldError('home_dir'))
                  }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_52), [
                    [_vModelText, editingUser.home_dir]
                  ]),
                  (fieldErrors.home_dir)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_53, _toDisplayString(fieldErrors.home_dir), 1 /* TEXT */))
                    : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                        _createElementVNode("div", _hoisted_54, _toDisplayString(t('admin_users_home_hint', 'Folder inside the storage root that the user sees as Home. Use a separate folder such as /alice unless this user needs the whole root.')), 1 /* TEXT */),
                        (String(editingUser.home_dir || '').trim() === '/')
                          ? (_openBlock(), _createElementBlock("div", _hoisted_55, [
                              _cache[5] || (_cache[5] = _createElementVNode("i", {
                                class: "ri-alert-line me-1",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('admin_users_home_root_warning', 'This grants access to the entire storage root. Use only when intended.')), 1 /* TEXT */)
                            ]))
                          : _createCommentVNode("v-if", true)
                      ], 64 /* STABLE_FRAGMENT */))
                ]),
                _createElementVNode("div", _hoisted_56, [
                  _createElementVNode("label", _hoisted_57, [
                    _createTextVNode(_toDisplayString(t('admin_users_col_role', 'Role')) + " ", 1 /* TEXT */),
                    _cache[6] || (_cache[6] = _createElementVNode("span", {
                      class: "text-danger",
                      "aria-hidden": "true"
                    }, "*", -1 /* CACHED */))
                  ]),
                  _withDirectives(_createElementVNode("select", {
                    id: "adminUserRole",
                    class: "form-select form-select-sm",
                    "onUpdate:modelValue": $event => ((editingUser.role) = $event),
                    disabled: editingUser.auth_source === 'external',
                    required: "",
                    "aria-describedby": "adminUserRoleHint",
                    "data-testid": "admin-user-role"
                  }, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(roleNames, (name) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: name,
                        value: name
                      }, _toDisplayString(name), 9 /* TEXT, PROPS */, _hoisted_59))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 8 /* PROPS */, _hoisted_58), [
                    [_vModelSelect, editingUser.role]
                  ]),
                  _createElementVNode("div", _hoisted_60, _toDisplayString(t('admin_users_role_hint', 'The role sets the basic permissions. Groups can add more but never remove any.')), 1 /* TEXT */)
                ]),
                _createElementVNode("div", _hoisted_61, [
                  _createElementVNode("label", _hoisted_62, _toDisplayString(t('admin_users_field_allowed_ext', 'Allowed extensions (comma-separated)')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    type: "text",
                    id: "adminUserAllowedExt",
                    class: "form-control form-control-sm",
                    "onUpdate:modelValue": $event => ((editingUser.allowed_extensions) = $event),
                    placeholder: t('admin_users_allowed_ext_placeholder', 'e.g. jpg,png,pdf')
                  }, null, 8 /* PROPS */, _hoisted_63), [
                    [_vModelText, editingUser.allowed_extensions]
                  ])
                ]),
                _createElementVNode("div", _hoisted_64, [
                  _createElementVNode("label", _hoisted_65, _toDisplayString(t('admin_users_field_blocked_ext', 'Blocked extensions (comma-separated)')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    type: "text",
                    id: "adminUserBlockedExt",
                    class: "form-control form-control-sm",
                    "onUpdate:modelValue": $event => ((editingUser.blocked_extensions) = $event),
                    placeholder: t('admin_users_blocked_ext_placeholder', 'e.g. php,exe')
                  }, null, 8 /* PROPS */, _hoisted_66), [
                    [_vModelText, editingUser.blocked_extensions]
                  ]),
                  (systemBlocklist.length)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_67, [
                        _createElementVNode("span", _hoisted_68, _toDisplayString(t('admin_users_system_blocklist', 'System Blocklist (Always Applied):')), 1 /* TEXT */),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(systemBlocklist, (ext) => {
                          return (_openBlock(), _createElementBlock("span", {
                            key: ext,
                            class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1 admin-badge"
                          }, _toDisplayString(ext), 1 /* TEXT */))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_69, [
                  _createElementVNode("label", _hoisted_70, _toDisplayString(t('admin_users_field_groups', 'Groups')), 1 /* TEXT */),
                  (Object.keys(groupsList).length === 0)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_71, [
                        _createTextVNode(_toDisplayString(t('admin_users_no_groups', 'No groups defined yet.')) + " ", 1 /* TEXT */),
                        _createElementVNode("a", {
                          href: "#groups",
                          class: "ms-1",
                          onClick: _withModifiers(goToGroups, ["prevent"])
                        }, _toDisplayString(t('admin_users_manage_groups', 'Manage groups')), 9 /* TEXT, PROPS */, _hoisted_72)
                      ]))
                    : (_openBlock(), _createElementBlock("div", _hoisted_73, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(groupsList, (roles, gname) => {
                          return (_openBlock(), _createElementBlock("div", {
                            key: gname,
                            class: "form-check small"
                          }, [
                            _withDirectives(_createElementVNode("input", {
                              class: "form-check-input",
                              type: "checkbox",
                              id: 'admin_chk_g_'+gname,
                              value: gname,
                              "onUpdate:modelValue": $event => ((editingUser.groups) = $event),
                              disabled: editingUser.auth_source === 'external'
                            }, null, 8 /* PROPS */, _hoisted_74), [
                              [_vModelCheckbox, editingUser.groups]
                            ]),
                            _createElementVNode("label", {
                              class: "form-check-label",
                              for: 'admin_chk_g_'+gname
                            }, _toDisplayString(gname), 9 /* TEXT, PROPS */, _hoisted_75)
                          ]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]))
                ]),
                (!isNew)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_76, [
                      _createElementVNode("div", _hoisted_77, [
                        _createElementVNode("label", _hoisted_78, _toDisplayString(t('admin_users_effective_perms', 'Effective Permissions')), 1 /* TEXT */),
                        _createElementVNode("button", {
                          class: "btn btn-outline-secondary btn-sm py-0 px-2",
                          onClick: $event => (loadEffectivePermissions(editingUser.username)),
                          disabled: effectivePermissions.loading
                        }, _toDisplayString(effectivePermissions.loading ? '…' : t('admin_users_refresh', 'Refresh')), 9 /* TEXT, PROPS */, _hoisted_79)
                      ]),
                      _createElementVNode("div", _hoisted_80, _toDisplayString(t('admin_users_effective_hint', 'Permissions inherited from the user’s role and groups.')), 1 /* TEXT */),
                      (effectivePermissions.loading)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_81, _toDisplayString(t('admin_users_loading_perms', 'Loading permissions…')), 1 /* TEXT */))
                        : (effectivePermissions.perms.length === 0)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_82, _toDisplayString(t('admin_users_no_perms', 'No permissions resolved.')), 1 /* TEXT */))
                          : (_openBlock(), _createElementBlock("div", _hoisted_83, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(effectivePermissions.perms, (perm) => {
                                return (_openBlock(), _createElementBlock("span", {
                                  key: perm,
                                  class: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle admin-badge"
                                }, _toDisplayString(permissionLabel(perm)), 1 /* TEXT */))
                              }), 128 /* KEYED_FRAGMENT */))
                            ]))
                    ]))
                  : _createCommentVNode("v-if", true)
              ]),
              (!isNew)
                ? (_openBlock(), _createElementBlock("div", _hoisted_84, [
                    _withDirectives(_createElementVNode("input", {
                      id: "adminUserDisabled",
                      type: "checkbox",
                      class: "form-check-input",
                      "onUpdate:modelValue": $event => ((editingUser.disabled) = $event),
                      disabled: editingUser.username === currentUsername,
                      "aria-describedby": editingUser.username === currentUsername ? 'adminUserDisabledHint' : null
                    }, null, 8 /* PROPS */, _hoisted_85), [
                      [_vModelCheckbox, editingUser.disabled]
                    ]),
                    _createElementVNode("label", _hoisted_86, _toDisplayString(t('external_auth_block_account')), 1 /* TEXT */),
                    (editingUser.username === currentUsername)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_87, _toDisplayString(t('admin_users_block_self', 'You cannot block your own account.')), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ]))
                : _createCommentVNode("v-if", true),
              (!isNew && editingUser['2fa_enabled'] && editingUser.username !== currentUsername)
                ? (_openBlock(), _createElementBlock("div", _hoisted_88, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-danger btn-sm",
                      onClick: resetTwoFactor,
                      disabled: isSavingUser,
                      "aria-describedby": "adminUserReset2faHint",
                      "data-testid": "admin-user-reset-2fa"
                    }, _toDisplayString(t('admin_users_reset_2fa', 'Turn off two-factor sign-in')), 9 /* TEXT, PROPS */, _hoisted_89),
                    _createElementVNode("div", _hoisted_90, _toDisplayString(t('admin_users_reset_2fa_hint', 'For users who lost their authenticator app and recovery codes.')), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true),
              formError
                ? (_openBlock(), _createElementBlock("div", _hoisted_91, _toDisplayString(formError), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_92, [
                _createElementVNode("button", {
                  class: "btn btn-secondary btn-sm me-2",
                  onClick: cancelEdit,
                  disabled: isSavingUser
                }, _toDisplayString(t('cancel', 'Cancel')), 9 /* TEXT, PROPS */, _hoisted_93),
                _createElementVNode("button", {
                  class: "btn btn-primary btn-sm",
                  onClick: saveUser,
                  disabled: isSavingUser
                }, _toDisplayString(isSavingUser ? t('admin_saving', 'Saving…') : t('save', 'Save')), 9 /* TEXT, PROPS */, _hoisted_94)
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
            fieldErrors: { username: '', password: '', email: '', home_dir: '' },
            passwordVisible: false,
            effectivePermissions: { username: null, perms: [], loading: false },
            currentUsername: window.username
        };
    },
    computed: {
        passwordChecks() {
            return PasswordRules.check(this.editingUser && this.editingUser.password);
        },
        passwordStrength() {
            const score = PasswordRules.strength(this.editingUser && this.editingUser.password);
            const tones = [['bg-danger', 'text-danger'], ['bg-danger', 'text-danger'], ['bg-warning', 'text-warning-emphasis'], ['bg-primary', 'text-primary-emphasis'], ['bg-success', 'text-success']];
            return { score, label: this.t('password_strength_' + score), colorClass: tones[score][0], textClass: tones[score][1] };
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
            return Number(user.locked_until || 0) > Date.now() / 1000 ? this.t('admin_users_status_locked', 'Temporarily locked') : '';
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
            this.fieldErrors = { username: '', password: '', email: '', home_dir: '' };
            this.passwordVisible = false;
            this.openForm({
                username: '',
                password: '',
                email: '',
                role: 'user',
                home_dir: '',
                groups: [],
                allowed_extensions: '',
                blocked_extensions: ''
            });
            this.effectivePermissions = { username: null, perms: [], loading: false };
        },
        async editUser(user) {
            if (!(await this.confirmDiscard())) return;
            this.isNew = false;
            this.formError = null;
            this.fieldErrors = { username: '', password: '', email: '', home_dir: '' };
            this.passwordVisible = false;
            this.openForm({
                ...user,
                password: '',
                email: user.email || '',
                groups: [...(user.groups || [])],
                allowed_extensions: user.allowed_extensions || '',
                blocked_extensions: user.blocked_extensions || ''
            });
            this.loadEffectivePermissions(user.username);
        },
        async cancelEdit() {
            await this.closeForm();
            if (this.editingUser) return;
            this.formError = null;
            this.fieldErrors = { username: '', password: '', email: '', home_dir: '' };
            this.passwordVisible = false;
            this.effectivePermissions = { username: null, perms: [], loading: false };
        },
        async saveUser() {
            if (!this.editingUser) return;
            this.formError = null;
            const errors = { username: '', password: '', email: '', home_dir: '' };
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
            this.fieldErrors = errors;
            if (Object.values(errors).some(Boolean)) {
                this.formError = null;
                const firstInvalid = errors.username ? 'adminUserUsername' : (errors.password ? 'adminUserPassword' : (errors.email ? 'adminUserEmail' : 'adminUserHome'));
                this.$nextTick(() => {
                    const el = document.getElementById(firstInvalid);
                    if (el && typeof el.focus === 'function') el.focus();
                });
                return;
            }
            if (this.isNew) this.editingUser.username = username;
            if (this.editingUser.home_dir !== undefined) {
                this.editingUser.home_dir = homeDir;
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
                    if (await this.signInAgain(await Api.put('users/' + this.editingUser.username, payload))) return;
                }
                await this.loadUsers();
                this.toastSuccess(this.t('admin_users_saved', 'User saved.'));
                this.editingUser = null;
                this.formError = null;
                this.fieldErrors = { username: '', password: '', email: '', home_dir: '' };
            } catch (e) {
                if (!e.cancelled) this.formError = e.message;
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
        }
    }
};
