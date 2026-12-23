const ShareModal = {
    components: { FolderRecipients },
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "shareModal",
  tabindex: "-1",
  "aria-labelledby": "shareModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "shareModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = { class: "modal-body" }
const _hoisted_8 = {
  key: 0,
  class: "alert alert-light border small mb-3 d-flex align-items-start gap-2",
  "data-testid": "share-target"
}
const _hoisted_9 = { class: "min-w-0" }
const _hoisted_10 = { class: "text-muted" }
const _hoisted_11 = { class: "fw-semibold text-break" }
const _hoisted_12 = { class: "text-muted text-break" }
const _hoisted_13 = {
  key: 2,
  class: "h6 mb-1"
}
const _hoisted_14 = {
  key: 3,
  class: "text-center py-3"
}
const _hoisted_15 = ["aria-label"]
const _hoisted_16 = { key: 4 }
const _hoisted_17 = {
  key: 0,
  class: "alert alert-warning border small mb-3",
  role: "status"
}
const _hoisted_18 = {
  key: 1,
  class: "alert alert-warning border small mb-3",
  role: "status"
}
const _hoisted_19 = {
  key: 2,
  class: "alert alert-success border small mb-3",
  role: "status"
}
const _hoisted_20 = {
  class: "form-label small fw-bold",
  for: "shareUrlInput"
}
const _hoisted_21 = { class: "input-group mb-3" }
const _hoisted_22 = ["value", "aria-label"]
const _hoisted_23 = ["onClick"]
const _hoisted_24 = ["onClick", "title", "aria-label"]
const _hoisted_25 = { class: "alert alert-light border small mb-3" }
const _hoisted_26 = { key: 0 }
const _hoisted_27 = { class: "text-muted" }
const _hoisted_28 = { key: 1 }
const _hoisted_29 = {
  key: 3,
  class: "alert alert-warning small",
  role: "status"
}
const _hoisted_30 = { class: "fw-semibold" }
const _hoisted_31 = { class: "d-flex align-items-center flex-wrap gap-2 mt-1" }
const _hoisted_32 = { class: "user-select-all text-break" }
const _hoisted_33 = ["onClick"]
const _hoisted_34 = { class: "small mt-1" }
const _hoisted_35 = ["open", "onToggle"]
const _hoisted_36 = { class: "h6 mb-2" }
const _hoisted_37 = ["onSubmit"]
const _hoisted_38 = ["value"]
const _hoisted_39 = {
  key: 0,
  class: "mb-3"
}
const _hoisted_40 = {
  class: "form-label",
  for: "shareEditModeSelect"
}
const _hoisted_41 = ["onUpdate:modelValue", "disabled"]
const _hoisted_42 = ["value"]
const _hoisted_43 = { class: "form-text" }
const _hoisted_44 = { class: "mb-3" }
const _hoisted_45 = {
  class: "form-label",
  for: "shareEditExpirySelect"
}
const _hoisted_46 = ["onUpdate:modelValue"]
const _hoisted_47 = ["value"]
const _hoisted_48 = { class: "form-text" }
const _hoisted_49 = {
  key: 1,
  class: "mb-3"
}
const _hoisted_50 = {
  class: "form-label",
  for: "shareEditMaxDownloads"
}
const _hoisted_51 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_52 = {
  class: "form-text",
  id: "shareEditMaxDownloadsHint"
}
const _hoisted_53 = { class: "mb-3" }
const _hoisted_54 = {
  class: "form-label",
  for: "shareEditPassword"
}
const _hoisted_55 = { class: "input-group" }
const _hoisted_56 = ["aria-invalid", "aria-describedby", "type", "onUpdate:modelValue", "placeholder", "onInput"]
const _hoisted_57 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_58 = {
  key: 0,
  id: "shareEditPasswordError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_59 = { class: "form-text" }
const _hoisted_60 = {
  key: 2,
  class: "mb-3"
}
const _hoisted_61 = {
  class: "form-label",
  for: "shareEditPasswordConfirm"
}
const _hoisted_62 = ["aria-invalid", "aria-describedby", "onUpdate:modelValue"]
const _hoisted_63 = {
  key: 0,
  id: "shareEditPasswordConfirmError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_64 = {
  key: 3,
  class: "form-check mb-2"
}
const _hoisted_65 = ["onUpdate:modelValue", "disabled", "onChange"]
const _hoisted_66 = {
  class: "form-check-label small",
  for: "shareEditRemovePassword"
}
const _hoisted_67 = {
  key: 4,
  class: "form-text mb-2"
}
const _hoisted_68 = ["disabled"]
const _hoisted_69 = { class: "form-text mt-2" }
const _hoisted_70 = { class: "d-flex align-items-center justify-content-between gap-2 border-top mt-3 pt-3" }
const _hoisted_71 = { class: "small text-muted" }
const _hoisted_72 = ["disabled", "onClick"]
const _hoisted_73 = { key: 5 }
const _hoisted_74 = { class: "small text-muted" }
const _hoisted_75 = {
  key: 0,
  class: "d-grid mb-3"
}
const _hoisted_76 = ["onClick"]
const _hoisted_77 = ["onSubmit"]
const _hoisted_78 = ["value"]
const _hoisted_79 = {
  key: 0,
  class: "alert alert-light border small"
}
const _hoisted_80 = { key: 0 }
const _hoisted_81 = { key: 1 }
const _hoisted_82 = { key: 2 }
const _hoisted_83 = { key: 3 }
const _hoisted_84 = {
  key: 1,
  class: "mb-3"
}
const _hoisted_85 = {
  class: "form-label",
  for: "shareModeSelect"
}
const _hoisted_86 = ["onUpdate:modelValue"]
const _hoisted_87 = ["value"]
const _hoisted_88 = { class: "form-text" }
const _hoisted_89 = {
  key: 2,
  class: "alert alert-warning small"
}
const _hoisted_90 = { class: "fw-bold mb-1" }
const _hoisted_91 = { class: "mt-1" }
const _hoisted_92 = { key: 0 }
const _hoisted_93 = { key: 1 }
const _hoisted_94 = {
  key: 0,
  class: "mt-1"
}
const _hoisted_95 = { class: "mt-1" }
const _hoisted_96 = { key: 0 }
const _hoisted_97 = { key: 1 }
const _hoisted_98 = { class: "mt-1" }
const _hoisted_99 = { key: 0 }
const _hoisted_100 = { key: 1 }
const _hoisted_101 = { class: "mb-3" }
const _hoisted_102 = {
  class: "form-label",
  for: "sharePasswordInput"
}
const _hoisted_103 = { class: "input-group" }
const _hoisted_104 = ["aria-invalid", "type", "onUpdate:modelValue", "placeholder", "onInput"]
const _hoisted_105 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_106 = {
  key: 0,
  id: "sharePasswordInputError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_107 = { class: "form-text" }
const _hoisted_108 = {
  key: 3,
  class: "mb-3"
}
const _hoisted_109 = {
  class: "form-label",
  for: "sharePasswordConfirmInput"
}
const _hoisted_110 = ["aria-invalid", "onUpdate:modelValue", "onInput"]
const _hoisted_111 = {
  key: 0,
  id: "sharePasswordConfirmInputError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_112 = { class: "mb-3" }
const _hoisted_113 = {
  class: "form-label",
  for: "shareExpirySelect"
}
const _hoisted_114 = ["onUpdate:modelValue"]
const _hoisted_115 = ["value"]
const _hoisted_116 = ["value"]
const _hoisted_117 = {
  key: 0,
  class: "form-text"
}
const _hoisted_118 = {
  key: 1,
  class: "form-text"
}
const _hoisted_119 = {
  key: 4,
  class: "mb-3"
}
const _hoisted_120 = {
  class: "form-label",
  for: "shareMaxDownloads"
}
const _hoisted_121 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_122 = {
  class: "form-text",
  id: "shareMaxDownloadsHint"
}
const _hoisted_123 = ["disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createBlock: _createBlock, renderList: _renderList, Fragment: _Fragment, vModelSelect: _vModelSelect, withDirectives: _withDirectives, vModelText: _vModelText, vModelDynamic: _vModelDynamic, normalizeClass: _normalizeClass, vModelCheckbox: _vModelCheckbox, withModifiers: _withModifiers } = _Vue

    const _component_folder_recipients = _resolveComponent("folder-recipients")

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", {
                class: "ri-share-line me-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createTextVNode(" " + _toDisplayString(t('share_title') || 'Share'), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close') || 'Close'
            }, null, 8 /* PROPS */, _hoisted_6)
          ]),
          _createElementVNode("div", _hoisted_7, [
            currentFile
              ? (_openBlock(), _createElementBlock("div", _hoisted_8, [
                  _cache[1] || (_cache[1] = _createElementVNode("i", {
                    class: "ri-share-line mt-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_9, [
                    _createElementVNode("div", _hoisted_10, _toDisplayString(t('share_target_label', 'Sharing')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_11, _toDisplayString(displayName(currentFile)), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_12, _toDisplayString(displayPath(targetPath)), 1 /* TEXT */)
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            ownFolder
              ? (_openBlock(), _createBlock(_component_folder_recipients, {
                  key: targetPath,
                  path: targetPath,
                  onChange: onRecipientsChange
                }, null, 8 /* PROPS */, ["path", "onChange"]))
              : _createCommentVNode("v-if", true),
            ownFolder
              ? (_openBlock(), _createElementBlock("h3", _hoisted_13, _toDisplayString(t('share_public_link')), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            loading
              ? (_openBlock(), _createElementBlock("div", _hoisted_14, [
                  _createElementVNode("div", {
                    class: "spinner-border",
                    role: "status",
                    "aria-label": t('loading') || 'Loading'
                  }, null, 8 /* PROPS */, _hoisted_15)
                ]))
              : currentShare
                ? (_openBlock(), _createElementBlock("div", _hoisted_16, [
                    shareExpired
                      ? (_openBlock(), _createElementBlock("div", _hoisted_17, [
                          _createElementVNode("strong", null, _toDisplayString(t('share_link_expired', 'This link has expired')), 1 /* TEXT */),
                          _createElementVNode("div", null, _toDisplayString(t('share_link_expired_desc', 'Nobody can open it. Choose a new expiry below to use the same link again.')), 1 /* TEXT */)
                        ]))
                      : usedUp
                        ? (_openBlock(), _createElementBlock("div", _hoisted_18, _toDisplayString(t('share_used_up')), 1 /* TEXT */))
                        : (_openBlock(), _createElementBlock("div", _hoisted_19, [
                            _createElementVNode("strong", null, _toDisplayString(t('share_link_active', 'Public link active')), 1 /* TEXT */),
                            _createElementVNode("div", null, _toDisplayString(t('share_link_active_desc', 'Anyone with access to this link can use it according to the settings below.')), 1 /* TEXT */)
                          ])),
                    _createElementVNode("label", _hoisted_20, _toDisplayString(t('share_public_link', 'Public link')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_21, [
                      _createElementVNode("input", {
                        type: "text",
                        class: "form-control",
                        value: shareUrl,
                        readonly: "",
                        id: "shareUrlInput",
                        "aria-label": t('share_public_link', 'Public link')
                      }, null, 8 /* PROPS */, _hoisted_22),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-primary",
                        onClick: copyLink
                      }, [
                        _cache[2] || (_cache[2] = _createElementVNode("i", {
                          class: "ri-file-copy-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('copy') || 'Copy'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_23),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-outline-secondary",
                        onClick: openLink,
                        title: t('share_open_link', 'Open link'),
                        "aria-label": t('share_open_link', 'Open link')
                      }, [...(_cache[3] || (_cache[3] = [
                        _createElementVNode("i", {
                          class: "ri-external-link-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)
                      ]))], 8 /* PROPS */, _hoisted_24)
                    ]),
                    _createElementVNode("div", _hoisted_25, [
                      _createElementVNode("div", null, [
                        _createElementVNode("strong", null, _toDisplayString(t('share_created_at', 'Created')) + ":", 1 /* TEXT */),
                        _createTextVNode(" " + _toDisplayString(formatDate(currentShare.created_at)), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", null, [
                        _createElementVNode("strong", null, _toDisplayString(t('share_mode_label') || 'Mode') + ":", 1 /* TEXT */),
                        _createTextVNode(" " + _toDisplayString(modeLabel(currentShare.mode)), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", null, [
                        _createElementVNode("strong", null, _toDisplayString(t('expires')) + ":", 1 /* TEXT */),
                        _cache[4] || (_cache[4] = _createTextVNode("  ", -1 /* CACHED */)),
                        (currentShare.expires_at)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_26, [
                              _createTextVNode(_toDisplayString(formatDate(currentShare.expires_at)) + " ", 1 /* TEXT */),
                              _createElementVNode("span", _hoisted_27, "(" + _toDisplayString(expiryHuman(currentShare.expires_at)) + ")", 1 /* TEXT */)
                            ]))
                          : (_openBlock(), _createElementBlock("span", _hoisted_28, _toDisplayString(t('share_no_expiry', 'No expiry')), 1 /* TEXT */))
                      ]),
                      _createElementVNode("div", null, [
                        _createElementVNode("strong", null, _toDisplayString(t('password') || 'Password') + ":", 1 /* TEXT */),
                        _cache[5] || (_cache[5] = _createTextVNode("  ", -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(currentShare.password_protected ? t('password_protected') : t('share_no_password', 'No password')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", null, [
                        _createElementVNode("strong", null, _toDisplayString(t('downloads') || 'Downloads') + ":", 1 /* TEXT */),
                        _createTextVNode(" " + _toDisplayString(currentShare.max_downloads ? t('share_downloads_of', '', { count: currentShare.downloads, max: currentShare.max_downloads }) : currentShare.downloads), 1 /* TEXT */)
                      ])
                    ]),
                    knownPassword
                      ? (_openBlock(), _createElementBlock("div", _hoisted_29, [
                          _createElementVNode("div", _hoisted_30, _toDisplayString(t('share_password_for_link', 'Password for this link')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_31, [
                            _createElementVNode("code", _hoisted_32, _toDisplayString(knownPassword), 1 /* TEXT */),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm",
                              onClick: copyPassword
                            }, _toDisplayString(t('copy') || 'Copy'), 9 /* TEXT, PROPS */, _hoisted_33)
                          ]),
                          _createElementVNode("div", _hoisted_34, _toDisplayString(t('share_password_session_hint', 'Shown only during this session. Copy it before closing the share.')), 1 /* TEXT */)
                        ]))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("details", {
                      class: "border-top pt-3",
                      open: editOpen,
                      onToggle: $event => (editOpen = $event.target.open)
                    }, [
                      _createElementVNode("summary", _hoisted_36, _toDisplayString(t('share_edit_settings', 'Change link settings')), 1 /* TEXT */),
                      _createElementVNode("form", {
                        onSubmit: _withModifiers(updateShare, ["prevent"])
                      }, [
                        _createElementVNode("input", {
                          type: "hidden",
                          name: "share_edit_username",
                          autocomplete: "username",
                          value: targetPath || ''
                        }, null, 8 /* PROPS */, _hoisted_38),
                        (editModeOptions.length > 1)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_39, [
                              _createElementVNode("label", _hoisted_40, _toDisplayString(t('share_mode_label') || 'Share Mode'), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("select", {
                                id: "shareEditModeSelect",
                                class: "form-select",
                                "onUpdate:modelValue": $event => ((editForm.mode) = $event),
                                disabled: modeOptions.length <= 1
                              }, [
                                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editModeOptions, (opt) => {
                                  return (_openBlock(), _createElementBlock("option", {
                                    key: opt.value,
                                    value: opt.value
                                  }, _toDisplayString(opt.label), 9 /* TEXT, PROPS */, _hoisted_42))
                                }), 128 /* KEYED_FRAGMENT */))
                              ], 8 /* PROPS */, _hoisted_41), [
                                [_vModelSelect, editForm.mode]
                              ]),
                              _createElementVNode("div", _hoisted_43, _toDisplayString(t('share_mode_read_help')), 1 /* TEXT */)
                            ]))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_44, [
                          _createElementVNode("label", _hoisted_45, _toDisplayString(t('expiration') || 'Expiration'), 1 /* TEXT */),
                          _withDirectives(_createElementVNode("select", {
                            id: "shareEditExpirySelect",
                            class: "form-select",
                            "onUpdate:modelValue": $event => ((editForm.expiryDays) = $event)
                          }, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editExpiryOptions, (days) => {
                              return (_openBlock(), _createElementBlock("option", {
                                key: days,
                                value: days
                              }, _toDisplayString(days === 0 ? (t('share_no_expiry', 'No expiry')) : (days + ' ' + (days === 1 ? (t('day') || 'Day') : (t('days') || 'Days')))), 9 /* TEXT, PROPS */, _hoisted_47))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_46), [
                            [_vModelSelect, editForm.expiryDays]
                          ]),
                          _createElementVNode("div", _hoisted_48, _toDisplayString(t('share_edit_expiry_hint', 'The link stays the same when you change its expiry.')), 1 /* TEXT */)
                        ]),
                        (editForm.mode === 'read')
                          ? (_openBlock(), _createElementBlock("div", _hoisted_49, [
                              _createElementVNode("label", _hoisted_50, _toDisplayString(t('share_max_downloads')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("input", {
                                id: "shareEditMaxDownloads",
                                type: "number",
                                class: "form-control",
                                min: "1",
                                max: "9999",
                                step: "1",
                                inputmode: "numeric",
                                "onUpdate:modelValue": $event => ((editForm.maxDownloads) = $event),
                                placeholder: t('share_max_downloads_none'),
                                "aria-describedby": "shareEditMaxDownloadsHint"
                              }, null, 8 /* PROPS */, _hoisted_51), [
                                [_vModelText, editForm.maxDownloads]
                              ]),
                              _createElementVNode("div", _hoisted_52, _toDisplayString(t('share_max_downloads_hint')), 1 /* TEXT */)
                            ]))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_53, [
                          _createElementVNode("label", _hoisted_54, _toDisplayString(t('share_new_password', 'New password (optional)')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_55, [
                            _withDirectives(_createElementVNode("input", {
                              "aria-invalid": editForm.error && editForm.error.password ? 'true' : null,
                              "aria-describedby": editForm.error && editForm.error.password ? 'shareEditPasswordError' : null,
                              id: "shareEditPassword",
                              type: editForm.passwordVisible ? 'text' : 'password',
                              class: _normalizeClass(["form-control", { 'is-invalid': editForm.error && editForm.error.password }]),
                              "onUpdate:modelValue": $event => ((editForm.newPassword) = $event),
                              autocomplete: "new-password",
                              placeholder: t('share_password_keep_placeholder', 'Leave blank to keep the current password'),
                              onInput: $event => (editForm.removePassword = false)
                            }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_56), [
                              [_vModelDynamic, editForm.newPassword]
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-outline-secondary",
                              onClick: $event => (editForm.passwordVisible = !editForm.passwordVisible),
                              "aria-label": editForm.passwordVisible ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password'),
                              "aria-pressed": editForm.passwordVisible ? 'true' : 'false'
                            }, [
                              _createElementVNode("i", {
                                class: _normalizeClass(editForm.passwordVisible ? 'ri-eye-off-line' : 'ri-eye-line'),
                                "aria-hidden": "true"
                              }, null, 2 /* CLASS */)
                            ], 8 /* PROPS */, _hoisted_57)
                          ]),
                          (editForm.error && editForm.error.password)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_58, _toDisplayString(editForm.error.password), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true),
                          _createElementVNode("div", _hoisted_59, _toDisplayString(t('share_password_length_hint')), 1 /* TEXT */)
                        ]),
                        (editForm.newPassword)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_60, [
                              _createElementVNode("label", _hoisted_61, _toDisplayString(t('confirm_new_password', 'Confirm new password')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("input", {
                                "aria-invalid": editForm.error && editForm.error.confirm ? 'true' : null,
                                "aria-describedby": editForm.error && editForm.error.confirm ? 'shareEditPasswordConfirmError' : null,
                                id: "shareEditPasswordConfirm",
                                type: "password",
                                class: _normalizeClass(["form-control", { 'is-invalid': editForm.error && editForm.error.confirm }]),
                                "onUpdate:modelValue": $event => ((editForm.newPasswordConfirm) = $event),
                                autocomplete: "new-password"
                              }, null, 10 /* CLASS, PROPS */, _hoisted_62), [
                                [_vModelText, editForm.newPasswordConfirm]
                              ]),
                              (editForm.error && editForm.error.confirm)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_63, _toDisplayString(editForm.error.confirm), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (currentShare.password_protected)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_64, [
                              _withDirectives(_createElementVNode("input", {
                                class: "form-check-input",
                                type: "checkbox",
                                id: "shareEditRemovePassword",
                                "onUpdate:modelValue": $event => ((editForm.removePassword) = $event),
                                disabled: policy.require_password || Boolean(editForm.newPassword),
                                onChange: onRemovePasswordChange
                              }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_65), [
                                [_vModelCheckbox, editForm.removePassword]
                              ]),
                              _createElementVNode("label", _hoisted_66, _toDisplayString(t('share_remove_password', 'Remove password protection')), 1 /* TEXT */)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (policy.require_password)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_67, _toDisplayString(t('share_policy_password_required', 'Password is required by policy.')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("button", {
                          type: "submit",
                          class: "btn btn-primary w-100",
                          disabled: loading
                        }, _toDisplayString(loading ? t('saving', 'Saving…') : t('share_save_changes', 'Save changes')), 9 /* TEXT, PROPS */, _hoisted_68),
                        _createElementVNode("div", _hoisted_69, _toDisplayString(t('share_edit_hint', 'Changes apply immediately to this same link.')), 1 /* TEXT */)
                      ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_37)
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_35),
                    _createElementVNode("div", _hoisted_70, [
                      _createElementVNode("span", _hoisted_71, _toDisplayString(t('share_stop_secondary_hint', 'Revoke access for everyone with this link.')), 1 /* TEXT */),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-outline-danger btn-sm",
                        disabled: loading,
                        onClick: deleteShare
                      }, _toDisplayString(t('stop_sharing') || 'Stop Sharing'), 9 /* TEXT, PROPS */, _hoisted_72)
                    ])
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_73, [
                    _createElementVNode("p", _hoisted_74, _toDisplayString(t('share_desc') || 'Create a public link for this item.'), 1 /* TEXT */),
                    (!isDirectory && transferAvailable)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_75, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "btn btn-outline-primary btn-sm",
                            onClick: sendCopy
                          }, [
                            _cache[6] || (_cache[6] = _createElementVNode("i", {
                              class: "ri-send-plane-fill me-2",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(" " + _toDisplayString(t('send_files') || 'Send a Copy'), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_76)
                        ]))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("form", {
                      onSubmit: _withModifiers(createShare, ["prevent"])
                    }, [
                      _createElementVNode("input", {
                        type: "hidden",
                        name: "share_username",
                        autocomplete: "username",
                        value: targetPath || ''
                      }, null, 8 /* PROPS */, _hoisted_78),
                      (policyLoaded && (policy.require_password || policy.require_expiry || (policy.allow_upload_mode && isDirectory)))
                        ? (_openBlock(), _createElementBlock("div", _hoisted_79, [
                            (policy.require_password)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_80, [
                                  _createElementVNode("strong", null, _toDisplayString(t('share_policy_password_required', 'Password is required by policy.')), 1 /* TEXT */)
                                ]))
                              : _createCommentVNode("v-if", true),
                            (policy.require_expiry)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_81, _toDisplayString(t('share_policy_expiry_required', 'Expiry is required. Default: {days} days.', { days: policy.default_expiry_days })), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (policy.require_expiry)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_82, _toDisplayString(t('share_policy_max_expiry', 'Links can expire after at most {days} days.', { days: policy.max_expiry_days })), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (policy.allow_upload_mode && isDirectory)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_83, _toDisplayString(t('share_policy_upload_allowed', 'Upload-mode links are available for folders.')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]))
                        : _createCommentVNode("v-if", true),
                      (modeOptions.length > 1)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_84, [
                            _createElementVNode("label", _hoisted_85, _toDisplayString(t('share_mode_label') || 'Share Mode'), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("select", {
                              id: "shareModeSelect",
                              class: "form-select",
                              "onUpdate:modelValue": $event => ((form.mode) = $event)
                            }, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(modeOptions, (opt) => {
                                return (_openBlock(), _createElementBlock("option", {
                                  key: opt.value,
                                  value: opt.value
                                }, _toDisplayString(opt.label), 9 /* TEXT, PROPS */, _hoisted_87))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_86), [
                              [_vModelSelect, form.mode]
                            ]),
                            _createElementVNode("div", _hoisted_88, _toDisplayString(t('share_mode_read_help')), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true),
                      (form.mode === 'upload')
                        ? (_openBlock(), _createElementBlock("div", _hoisted_89, [
                            _createElementVNode("div", _hoisted_90, _toDisplayString(t('share_mode_upload_title', 'Upload-only share')), 1 /* TEXT */),
                            _createElementVNode("div", null, _toDisplayString(t('share_mode_upload_desc', 'Recipients can upload files but cannot download existing content.')), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_91, [
                              (uploadPolicy.max_file_bytes > 0)
                                ? (_openBlock(), _createElementBlock("span", _hoisted_92, _toDisplayString(t('share_mode_upload_max_file', 'Max file size: {size}', { size: formatSize(uploadPolicy.max_file_bytes) })), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("span", _hoisted_93, _toDisplayString(t('share_mode_upload_no_max_file', 'No max file size configured.')), 1 /* TEXT */))
                            ]),
                            (uploadPolicy.allowed_extensions_label)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_94, _toDisplayString(t('share_mode_upload_allowed_types', 'Allowed types: {types}', { types: uploadPolicy.allowed_extensions_label })), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            _createElementVNode("div", _hoisted_95, [
                              (uploadPolicy.quota_mb > 0)
                                ? (_openBlock(), _createElementBlock("span", _hoisted_96, _toDisplayString(t('share_mode_upload_quota', 'Total quota: {quota} MB', { quota: uploadPolicy.quota_mb })), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("span", _hoisted_97, _toDisplayString(t('share_mode_upload_no_quota', 'No total quota configured.')), 1 /* TEXT */))
                            ]),
                            _createElementVNode("div", _hoisted_98, [
                              (uploadPolicy.max_files > 0)
                                ? (_openBlock(), _createElementBlock("span", _hoisted_99, _toDisplayString(t('share_mode_upload_max_files', 'Max files: {count}', { count: uploadPolicy.max_files })), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("span", _hoisted_100, _toDisplayString(t('share_mode_upload_no_max_files', 'No max file count configured.')), 1 /* TEXT */))
                            ])
                          ]))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("div", _hoisted_101, [
                        _createElementVNode("label", _hoisted_102, _toDisplayString(policy.require_password ? (t('password') || 'Password') : (t('password_optional') || 'Password (Optional)')), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_103, [
                          _withDirectives(_createElementVNode("input", {
                            id: "sharePasswordInput",
                            "aria-invalid": createError.password ? 'true' : null,
                            "aria-describedby": "sharePasswordInputError",
                            type: createPasswordVisible ? 'text' : 'password',
                            class: _normalizeClass(["form-control", { 'is-invalid': createError.password }]),
                            "onUpdate:modelValue": $event => ((form.password) = $event),
                            placeholder: policy.require_password ? t('share_password_required_placeholder', 'Enter a password') : t('share_password_optional_placeholder', 'Leave blank for no password'),
                            autocomplete: "new-password",
                            onInput: $event => (createError.password = '')
                          }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_104), [
                            [_vModelDynamic, form.password]
                          ]),
                          _createElementVNode("button", {
                            type: "button",
                            class: "btn btn-outline-secondary",
                            onClick: $event => (createPasswordVisible = !createPasswordVisible),
                            "aria-label": createPasswordVisible ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password'),
                            "aria-pressed": createPasswordVisible ? 'true' : 'false'
                          }, [
                            _createElementVNode("i", {
                              class: _normalizeClass(createPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */)
                          ], 8 /* PROPS */, _hoisted_105)
                        ]),
                        (createError.password)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_106, _toDisplayString(createError.password), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_107, _toDisplayString(t('share_password_length_hint')) + " " + _toDisplayString(policy.require_password ? t('share_password_required_hint', 'A password must be set before the link can be created.') : t('share_password_optional_hint', 'Leave this empty to create a link without password protection.')), 1 /* TEXT */)
                      ]),
                      (form.password)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_108, [
                            _createElementVNode("label", _hoisted_109, _toDisplayString(t('share_password_confirm', 'Confirm password')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "sharePasswordConfirmInput",
                              "aria-invalid": createError.confirm ? 'true' : null,
                              "aria-describedby": "sharePasswordConfirmInputError",
                              type: "password",
                              class: _normalizeClass(["form-control", { 'is-invalid': createError.confirm }]),
                              "onUpdate:modelValue": $event => ((form.passwordConfirm) = $event),
                              autocomplete: "new-password",
                              onInput: $event => (createError.confirm = '')
                            }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_110), [
                              [_vModelText, form.passwordConfirm]
                            ]),
                            (createError.confirm)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_111, _toDisplayString(createError.confirm), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("div", _hoisted_112, [
                        _createElementVNode("label", _hoisted_113, _toDisplayString(policy.require_expiry ? (t('expiration') || 'Expiration') : (t('expiration_optional') || 'Expiration (Optional)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          id: "shareExpirySelect",
                          class: "form-select",
                          "onUpdate:modelValue": $event => ((form.expiryDays) = $event)
                        }, [
                          (!policy.require_expiry)
                            ? (_openBlock(), _createElementBlock("option", {
                                key: 0,
                                value: 0
                              }, _toDisplayString(t('share_no_expiry', 'No expiry')), 9 /* TEXT, PROPS */, _hoisted_115))
                            : _createCommentVNode("v-if", true),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(expiryOptions, (days) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: days,
                              value: days
                            }, _toDisplayString(days) + " " + _toDisplayString(days === 1 ? (t('day') || 'Day') : (t('days') || 'Days')), 9 /* TEXT, PROPS */, _hoisted_116))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 8 /* PROPS */, _hoisted_114), [
                          [_vModelSelect, form.expiryDays]
                        ]),
                        expiryPreview
                          ? (_openBlock(), _createElementBlock("div", _hoisted_117, _toDisplayString(t('share_expires_preview', 'Expires {date}', { date: expiryPreview })), 1 /* TEXT */))
                          : (_openBlock(), _createElementBlock("div", _hoisted_118, _toDisplayString(t('share_no_expiry_hint', 'This link will not expire unless it is revoked.')), 1 /* TEXT */))
                      ]),
                      (form.mode === 'read')
                        ? (_openBlock(), _createElementBlock("div", _hoisted_119, [
                            _createElementVNode("label", _hoisted_120, _toDisplayString(t('share_max_downloads')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "shareMaxDownloads",
                              type: "number",
                              class: "form-control",
                              min: "1",
                              max: "9999",
                              step: "1",
                              inputmode: "numeric",
                              "onUpdate:modelValue": $event => ((form.maxDownloads) = $event),
                              placeholder: t('share_max_downloads_none'),
                              "aria-describedby": "shareMaxDownloadsHint"
                            }, null, 8 /* PROPS */, _hoisted_121), [
                              [_vModelText, form.maxDownloads]
                            ]),
                            _createElementVNode("div", _hoisted_122, _toDisplayString(t('share_max_downloads_hint')), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("button", {
                        type: "submit",
                        class: "btn btn-primary w-100",
                        disabled: loading
                      }, _toDisplayString(t('create_link') || 'Create Link'), 9 /* TEXT, PROPS */, _hoisted_123)
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_77)
                  ]))
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    props: {
        transferAvailable: {
            type: Boolean,
            default: false
        }
    },
    setup(props, context) {
        const { ref, reactive, computed, onMounted, nextTick } = Vue;
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            if (value === key) {
                return fallback || key;
            }
            return value;
        };
        const loading = ref(false);
        const displayName = (entry) => StorageNames.name(entry);
        const displayPath = (path) => StorageNames.path(path);
        const currentFile = ref(null);
        const currentShare = ref(null);
        const targetPath = ref('');
        const isDirectory = ref(false);
        const form = reactive({ password: '', passwordConfirm: '', expiryDays: 0, mode: 'read', maxDownloads: '' });
        const editForm = reactive({ maxDownloads: '', mode: 'read', expiryDays: 0, initialExpiryDays: 0, newPassword: '', newPasswordConfirm: '', removePassword: false, passwordVisible: false, error: {} });
        const createPasswordVisible = ref(false);
        const createError = reactive({ password: '', confirm: '' });
        const knownPassword = ref('');
        const policyLoaded = ref(false);
        const policy = reactive({
            require_password: false,
            require_expiry: false,
            default_expiry_days: 7,
            max_expiry_days: 30,
            allow_upload_mode: false,
            available_modes: ['read'],
            upload_policy: {
                max_file_bytes: 0,
                allowed_extensions: [],
                allowed_extensions_label: '',
                quota_mb: 0,
                max_files: 0
            }
        });
        let modalInstance = null;
        let modalEl = null;
        let lastFocus = null;

        /** Folders of the own files can also go to accounts and groups. */
        const ownFolder = computed(() => isDirectory.value && targetPath.value.startsWith('Home/') && hasPermission('share'));
        const hasRecipients = ref(false);
        /** The mark in the file list stays as long as there is a link or a recipient. */
        const announce = () => context.emit('change', { path: targetPath.value, shared: Boolean(currentShare.value) || hasRecipients.value });
        const onRecipientsChange = (shared) => {
            if (hasRecipients.value === shared) return;
            hasRecipients.value = shared;
            if (!loading.value) announce();
        };

        const shareUrl = computed(() => {
            if (!currentShare.value) return '';
            return Api.route('s/' + currentShare.value.hash);
        });
        const shareExpired = computed(() => Boolean(currentShare.value?.expires_at) && Number(currentShare.value.expires_at) * 1000 <= Date.now());
        const usedUp = computed(() => Number(currentShare.value?.max_downloads) > 0 && currentShare.value.downloads >= currentShare.value.max_downloads);
        /** A new link shows its settings once; they open for changing on request. */
        const editOpen = ref(false);
        /** The form is replaced while it is sent, so the element that had the focus is gone. */
        const focus = (selector) => nextTick(() => document.querySelector('#shareModal ' + selector)?.focus());
        const uploadPolicy = computed(() => policy.upload_policy || {});
        const modeOptions = computed(() => {
            const options = [
                { value: 'read', label: t('share_mode_read', 'Read-only (view and download)') }
            ];
            if (policy.allow_upload_mode && isDirectory.value) {
                options.push({ value: 'upload', label: t('share_mode_upload', 'Upload-only (receive files)') });
            }
            return options;
        });
        const editModeOptions = computed(() => {
            const options = [
                { value: 'read', label: t('share_mode_read', 'Read-only (view and download)') }
            ];
            if (policy.allow_upload_mode && isDirectory.value) {
                options.push({ value: 'upload', label: t('share_mode_upload', 'Upload-only (receive files)') });
            }
            if (editForm.mode && !options.some((opt) => opt.value === editForm.mode)) {
                const currentLabel = editForm.mode === 'upload'
                    ? t('share_mode_upload', 'Upload-only (receive files)')
                    : t('share_mode_write', 'Write');
                options.push({ value: editForm.mode, label: currentLabel });
            }
            return options;
        });
        const expiryOptions = computed(() => {
            const baseOptions = [1, 3, 7, 14, 30, 60, 90, 180, 365];
            const maxDays = Number(policy.max_expiry_days || 30);
            const filtered = baseOptions.filter((d) => d <= maxDays);
            if (!filtered.includes(maxDays)) {
                filtered.push(maxDays);
            }
            if (!filtered.includes(policy.default_expiry_days)) {
                filtered.push(policy.default_expiry_days);
            }
            return Array.from(new Set(filtered))
                .filter((d) => d > 0)
                .sort((a, b) => a - b);
        });
        const editExpiryOptions = computed(() => {
            const options = new Set([...expiryOptions.value, Number(editForm.expiryDays || 0)]);
            if (!policy.require_expiry) {
                options.add(0);
            }
            return Array.from(options).filter((d) => d >= 0).sort((a, b) => a - b);
        });
        const expiryPreview = computed(() => {
            const days = Number(form.expiryDays || 0);
            if (days <= 0) return '';
            const ts = Math.floor(Date.now() / 1000) + (days * 86400);
            return formatDate(ts);
        });

        const formatSize = (bytes) => formatBytes(bytes, i18n.locale);
        const formatDate = (ts) => i18n.formatDate(ts);
        const expiryHuman = (ts) => {
            if (!ts) return t('share_no_expiry', 'No expiry');
            const now = Math.floor(Date.now() / 1000);
            const diff = Number(ts) - now;
            if (diff <= 0) return t('expired', 'Expired');
            const days = Math.ceil(diff / 86400);
            if (days === 1) return t('share_expiry_in_day', 'in 1 day');
            return t('share_expiry_in_days', 'in {days} days', { days });
        };
        const modeLabel = (mode) => {
            if (mode === 'upload') return t('share_mode_upload', 'Upload-only (receive files)');
            if (mode === 'write') return t('share_mode_write', 'Write');
            return t('share_mode_read', 'Read-only (view and download)');
        };

        const resetEditForm = (share) => {
            const maxDays = Number(policy.max_expiry_days || 30);
            let days = 0;
            const expired = share && share.expires_at && Number(share.expires_at) * 1000 <= Date.now();
            if (expired) {
                editOpen.value = true;
                days = Number(policy.default_expiry_days || 7);
            } else if (share && share.expires_at) {
                const remaining = Math.ceil((Number(share.expires_at) - Math.floor(Date.now() / 1000)) / 86400);
                days = Math.min(maxDays, Math.max(1, remaining));
            }
            editForm.mode = share?.mode || 'read';
            editForm.maxDownloads = share?.max_downloads || '';
            editForm.expiryDays = days;
            // The past date of an expired link cannot be sent again.
            editForm.initialExpiryDays = expired ? -1 : days;
            editForm.newPassword = '';
            editForm.newPasswordConfirm = '';
            editForm.removePassword = false;
            editForm.passwordVisible = false;
            editForm.error = {};
        };

        const open = async (file, edit = false) => {
            currentFile.value = file;
            targetPath.value = file.path;
            isDirectory.value = file.type === 'dir';
            knownPassword.value = '';
            form.password = '';
            form.passwordConfirm = '';
            form.expiryDays = 0;
            form.mode = 'read';
            form.maxDownloads = '';
            editOpen.value = edit;
            createPasswordVisible.value = false;
            createError.password = '';
            createError.confirm = '';
            currentShare.value = null;
            hasRecipients.value = false;
            policyLoaded.value = false;

            if (!modalEl) modalEl = document.getElementById('shareModal');
            if (!modalInstance && modalEl) modalInstance = new bootstrap.Modal(modalEl);
            lastFocus = document.activeElement;
            if (modalInstance) modalInstance.show();

            loading.value = true;
            try {
                const policyRes = await Api.get('share/policy');
                policy.require_password = Boolean(policyRes.require_password);
                policy.require_expiry = Boolean(policyRes.require_expiry);
                policy.default_expiry_days = Number(policyRes.default_expiry_days || 7);
                policy.max_expiry_days = Number(policyRes.max_expiry_days || 30);
                policy.allow_upload_mode = Boolean(policyRes.allow_upload_mode);
                policy.available_modes = Array.isArray(policyRes.available_modes) ? policyRes.available_modes : ['read'];
                policy.upload_policy = policyRes.upload_policy || policy.upload_policy;
                policyLoaded.value = true;

                form.expiryDays = policy.default_expiry_days;

                const res = await Api.get('share/list');
                const existing = res.items.find((s) => s.path === file.path);
                if (existing) {
                    currentShare.value = existing;
                    form.mode = existing.mode || 'read';
                    resetEditForm(existing);
                }
            } catch (e) {
                console.error(e);
            } finally {
                loading.value = false;
            }
        };

        const createShare = async () => {
            createError.password = '';
            createError.confirm = '';
            loading.value = true;
            try {
                if (form.mode === 'upload' && !isDirectory.value) {
                    throw new Error(t('share_mode_upload_folders_only', 'Upload mode is only available for folders.'));
                }

                if (policy.require_password && !form.password) {
                    createError.password = t('share_policy_password_required', 'Password is required by policy.');
                    throw new Error(createError.password);
                }
                if (form.password && form.password.length < 8) {
                    createError.password = t('share_password_too_short', 'Password must be at least 8 characters.');
                    throw new Error(createError.password);
                }
                if (form.password && form.password !== form.passwordConfirm) {
                    createError.confirm = t('password_mismatch', 'Passwords do not match');
                    throw new Error(createError.confirm);
                }

                const allowedModes = Array.isArray(policy.available_modes) ? policy.available_modes : ['read'];
                if (!allowedModes.includes(form.mode)) {
                    throw new Error(t('share_mode_not_allowed', 'Share mode is not allowed by policy.'));
                }

                const maxDays = Number(policy.max_expiry_days || 30);
                let expiryDays = Number(form.expiryDays || 0);
                if (policy.require_expiry && expiryDays <= 0) {
                    expiryDays = Number(policy.default_expiry_days || 7);
                    form.expiryDays = expiryDays;
                }
                if (expiryDays > maxDays) {
                    expiryDays = maxDays;
                    form.expiryDays = maxDays;
                }

                let expires = null;
                if (expiryDays > 0) {
                    expires = Math.floor(Date.now() / 1000) + (expiryDays * 86400);
                }

                const res = await Api.post('share/create', {
                    path: targetPath.value,
                    password: form.password,
                    expires,
                    mode: form.mode,
                    max_downloads: Number(form.maxDownloads) || null
                });
                knownPassword.value = form.password || '';
                currentShare.value = res.share;
                form.password = form.passwordConfirm = '';
                resetEditForm(res.share);
                announce();
            } catch (e) {
                if (!createError.password && !createError.confirm) {
                    Swal.fire(i18n.t('error'), e.message, 'error');
                }
            } finally {
                loading.value = false;
                focus(currentShare.value ? '#shareUrlInput' : createError.confirm ? '#sharePasswordConfirmInput' : createError.password ? '#sharePasswordInput' : 'form [type="submit"]');
            }
        };

        const onRemovePasswordChange = () => {
            if (editForm.removePassword) {
                editForm.newPassword = '';
                editForm.newPasswordConfirm = '';
            }
        };

        const updateShare = async () => {
            if (!currentShare.value) return;
            editForm.error = {};
            const newPassword = String(editForm.newPassword || '');
            if (newPassword) {
                if (newPassword.length < 8) {
                    editForm.error = { password: t('share_password_too_short', 'Password must be at least 8 characters.') };
                    return;
                }
                if (newPassword !== editForm.newPasswordConfirm) {
                    editForm.error = { confirm: t('password_mismatch', 'Passwords do not match') };
                    return;
                }
            }
            if (editForm.removePassword && policy.require_password) {
                editForm.error = { password: t('share_policy_password_required', 'Password is required by policy.') };
                return;
            }
            loading.value = true;
            try {
                const payload = {
                    hash: currentShare.value.hash,
                    mode: editForm.mode,
                    max_downloads: Number(editForm.maxDownloads) || null
                };
                if (Number(editForm.expiryDays) !== Number(editForm.initialExpiryDays)) {
                    const days = Number(editForm.expiryDays || 0);
                    payload.expires = days > 0 ? Math.floor(Date.now() / 1000) + (days * 86400) : null;
                } else {
                    payload.expires = currentShare.value.expires_at || null;
                }
                if (newPassword) {
                    payload.password = newPassword;
                } else if (editForm.removePassword) {
                    payload.remove_password = true;
                }
                const res = await Api.post('share/update', payload);
                currentShare.value = res.share;
                if (newPassword) {
                    knownPassword.value = newPassword;
                } else if (editForm.removePassword) {
                    knownPassword.value = '';
                }
                resetEditForm(res.share);
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: 'success',
                    title: t('share_updated', 'Share updated.'),
                    timer: 2600,
                    showConfirmButton: false,
                    timerProgressBar: true
                });
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            } finally {
                loading.value = false;
                focus('form [type="submit"]');
            }
        };

        /** Undo: the same address works again. */
        const restoreShare = async (share, password) => {
            loading.value = true;
            try {
                const res = await Api.post('share/restore', { hash: share.hash });
                currentShare.value = res.share;
                knownPassword.value = password;
                resetEditForm(res.share);
                announce();
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            } finally {
                loading.value = false;
                focus('#shareUrlInput');
            }
        };

        const deleteShare = async () => {
            if (!currentShare.value) return;
            const share = { ...currentShare.value };
            const passwordAtStop = knownPassword.value;
            const target = displayPath(targetPath.value || share.path);
            const confirmed = await Swal.fire({
                icon: 'warning',
                title: t('share_stop_confirm_title', 'Stop sharing this link?'),
                text: t('share_stop_confirm_text', 'Everyone with the link to {target} will lose access immediately.', { target }),
                showCancelButton: true,
                showCloseButton: true,
                focusCancel: true,
                confirmButtonText: t('stop_sharing', 'Stop Sharing'),
                cancelButtonText: t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!confirmed.isConfirmed) return;
            loading.value = true;
            try {
                await Api.post('share/delete', { hash: share.hash });
                currentShare.value = null;
                knownPassword.value = '';
                announce();
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
                loading.value = false;
                return;
            }
            loading.value = false;
            focus('#shareModeSelect');
            const result = await Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: t('share_stopped', 'Sharing stopped.'),
                showConfirmButton: true,
                confirmButtonText: t('undo', 'Undo'),
                timer: 10000,
                timerProgressBar: true
            });
            if (result.isConfirmed) await restoreShare(share, passwordAtStop);
        };

        const copyLink = () => AppDialogs.copyText(shareUrl.value);
        const copyPassword = () => AppDialogs.copyText(knownPassword.value);

        const openLink = () => {
            if (!shareUrl.value) return;
            window.open(shareUrl.value, '_blank', 'noopener');
        };

        const hasUnsavedInput = () => (currentShare.value
            ? Boolean(editForm.newPassword || editForm.newPasswordConfirm || editForm.removePassword)
                || editForm.mode !== (currentShare.value.mode || 'read')
                || (editForm.mode === 'read' && Number(editForm.maxDownloads || 0) !== Number(currentShare.value.max_downloads || 0))
                // An expired link starts with a suggested period.
                || (editForm.initialExpiryDays >= 0 && Number(editForm.expiryDays) !== Number(editForm.initialExpiryDays))
            : Boolean(form.password || form.passwordConfirm));

        /** True when nothing would be lost or the user agrees to lose it. */
        const confirmDiscard = async () => {
            if (!hasUnsavedInput()) return true;
            const { isConfirmed } = await Swal.fire({
                icon: 'warning',
                title: t('admin_settings_discard_title', 'Discard unsaved changes?'),
                text: t('admin_discard_text', 'Your changes have not been saved yet.'),
                showCancelButton: true,
                focusCancel: true,
                confirmButtonText: t('admin_settings_discard_confirm', 'Discard changes'),
                cancelButtonText: t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!isConfirmed) return false;
            form.password = form.passwordConfirm = '';
            if (currentShare.value) resetEditForm(currentShare.value);
            return true;
        };

        const sendCopy = async () => {
            if (!currentFile.value || !(await confirmDiscard())) return;
            if (modalInstance) modalInstance.hide();
            context.emit('transfer', currentFile.value);
        };

        onMounted(() => {
            modalEl = document.getElementById('shareModal');
            if (!modalEl) return;
            modalEl.addEventListener('hide.bs.modal', async (event) => {
                if (!hasUnsavedInput()) return;
                event.preventDefault();
                if (await confirmDiscard()) modalInstance?.hide();
            });
            modalEl.addEventListener('hidden.bs.modal', () => {
                const fallback = document.querySelector('[data-testid="toolbar-more-actions"], [data-testid="open-shared-links"], [data-testid="user-menu"], [data-testid="shared-links-toggle"]');
                if (lastFocus && document.contains(lastFocus) && lastFocus.getClientRects().length > 0) {
                    lastFocus.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            formatSize, displayName, displayPath,
            open, loading, shareExpired, currentShare, currentFile, targetPath, form, editForm, createPasswordVisible, createError, knownPassword,
            usedUp, editOpen, createShare, updateShare, deleteShare, onRemovePasswordChange, shareUrl, copyLink, copyPassword, openLink, formatDate, expiryHuman, expiryPreview,
            expiryOptions, editExpiryOptions, policy, policyLoaded, uploadPolicy, modeOptions, editModeOptions, isDirectory, ownFolder, onRecipientsChange,
            modeLabel, sendCopy, t
        };
    }
};
