/** Limits of the number fields as in SettingsInputPolicy, by settings tab. */
const SETTINGS_NUMBER_FIELDS = {
    email: { smtp_port: [1, 65535] },
    transfers: { default_transfer_expiry: [1, 365], transfer_max_expiry_days: [1, 365] },
    sharing: { share_default_expiry_days: [1, 365], share_max_expiry_days: [1, 365], share_upload_quota_mb: [0, 1024000], share_upload_max_files: [0, 100000] },
    governance: { upload_max_file_mb: [0, 10240], quota_per_user_mb: [0, 102400] },
    security: { session_idle_timeout_minutes: [0, 1440] },
    logging: { log_retention_count: [100, 20000] }
};
const AdminSettings = {
    mixins: [AdminShared],
    props: {
        initialTab: {
            type: String,
            default: 'email'
        },
        onTabChange: {
            type: Function,
            default: null
        }
    },
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  key: 0,
  class: "alert alert-danger small"
}
const _hoisted_2 = {
  key: 1,
  class: "text-center text-muted py-5"
}
const _hoisted_3 = { key: 2 }
const _hoisted_4 = ["aria-label"]
const _hoisted_5 = { class: "admin-settings-group-label" }
const _hoisted_6 = {
  class: "admin-settings-tablist",
  role: "presentation"
}
const _hoisted_7 = ["id", "aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"]
const _hoisted_8 = { class: "admin-settings-select" }
const _hoisted_9 = {
  class: "form-label small fw-bold",
  for: "adminSettingsSection"
}
const _hoisted_10 = ["value", "onChange"]
const _hoisted_11 = ["label"]
const _hoisted_12 = ["value"]
const _hoisted_13 = ["onSubmit"]
const _hoisted_14 = ["id", "aria-labelledby"]
const _hoisted_15 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_16 = {
  key: 0,
  class: "alert alert-warning small"
}
const _hoisted_17 = { class: "d-flex flex-wrap align-items-start gap-2" }
const _hoisted_18 = { class: "flex-grow-1" }
const _hoisted_19 = { class: "fw-semibold" }
const _hoisted_20 = { class: "mt-1" }
const _hoisted_21 = ["onClick"]
const _hoisted_22 = ["role"]
const _hoisted_23 = { class: "row g-3" }
const _hoisted_24 = { class: "col-md-4" }
const _hoisted_25 = {
  class: "form-label small fw-bold",
  for: "adminEmailProtocol"
}
const _hoisted_26 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_27 = { value: "smtp" }
const _hoisted_28 = { value: "sendmail" }
const _hoisted_29 = { value: "mail" }
const _hoisted_30 = {
  key: 0,
  class: "col-md-8"
}
const _hoisted_31 = { class: "form-label small fw-bold" }
const _hoisted_32 = { class: "form-control-plaintext small text-break" }
const _hoisted_33 = { class: "form-text" }
const _hoisted_34 = { class: "form-text" }
const _hoisted_35 = {
  key: 2,
  class: "row g-3 mt-1"
}
const _hoisted_36 = { class: "col-md-8" }
const _hoisted_37 = {
  class: "form-label small fw-bold",
  for: "adminSmtpHost"
}
const _hoisted_38 = ["aria-invalid", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_39 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-smtp_host"
}
const _hoisted_40 = { class: "col-md-4" }
const _hoisted_41 = {
  class: "form-label small fw-bold",
  for: "adminSmtpPort"
}
const _hoisted_42 = ["aria-invalid", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_43 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-smtp_port"
}
const _hoisted_44 = { class: "col-md-6" }
const _hoisted_45 = {
  class: "form-label small fw-bold",
  for: "adminSmtpUser"
}
const _hoisted_46 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_47 = { class: "col-md-6" }
const _hoisted_48 = {
  class: "form-label small fw-bold",
  for: "adminSmtpPass"
}
const _hoisted_49 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_50 = { class: "form-text" }
const _hoisted_51 = { class: "col-md-4" }
const _hoisted_52 = {
  class: "form-label small fw-bold",
  for: "adminSmtpCrypto"
}
const _hoisted_53 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_54 = { value: "tls" }
const _hoisted_55 = { value: "ssl" }
const _hoisted_56 = { value: "" }
const _hoisted_57 = { class: "col-md-4" }
const _hoisted_58 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromSmtp"
}
const _hoisted_59 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_60 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-email_from"
}
const _hoisted_61 = { class: "col-md-4" }
const _hoisted_62 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromNameSmtp"
}
const _hoisted_63 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_64 = {
  key: 3,
  class: "row g-3 mt-1"
}
const _hoisted_65 = { class: "col-md-6" }
const _hoisted_66 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromOther"
}
const _hoisted_67 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_68 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-email_from"
}
const _hoisted_69 = { class: "col-md-6" }
const _hoisted_70 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromNameOther"
}
const _hoisted_71 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_72 = ["id", "aria-labelledby"]
const _hoisted_73 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_74 = { class: "row g-3" }
const _hoisted_75 = { class: "col-md-4" }
const _hoisted_76 = {
  class: "form-label small fw-bold",
  for: "adminTransferDefaultExpiry"
}
const _hoisted_77 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_78 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-default_transfer_expiry"
}
const _hoisted_79 = { class: "form-text" }
const _hoisted_80 = { class: "col-md-4" }
const _hoisted_81 = {
  class: "form-label small fw-bold",
  for: "adminTransferMaxExpiry"
}
const _hoisted_82 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_83 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-transfer_max_expiry_days"
}
const _hoisted_84 = { class: "form-text" }
const _hoisted_85 = { class: "col-md-12" }
const _hoisted_86 = { class: "form-check form-switch" }
const _hoisted_87 = ["onUpdate:modelValue"]
const _hoisted_88 = {
  class: "form-check-label small fw-bold",
  for: "adminTransferNotifyDownload"
}
const _hoisted_89 = {
  class: "form-text",
  id: "adminTransferNotifyDownloadHint"
}
const _hoisted_90 = ["id", "aria-labelledby"]
const _hoisted_91 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_92 = { class: "row g-3" }
const _hoisted_93 = { class: "col-md-4" }
const _hoisted_94 = {
  class: "form-label small fw-bold",
  for: "adminShareDefaultExpiry"
}
const _hoisted_95 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_96 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_default_expiry_days"
}
const _hoisted_97 = { class: "form-text" }
const _hoisted_98 = { class: "col-md-4" }
const _hoisted_99 = {
  class: "form-label small fw-bold",
  for: "adminShareMaxExpiry"
}
const _hoisted_100 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_101 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_max_expiry_days"
}
const _hoisted_102 = { class: "form-text" }
const _hoisted_103 = { class: "col-12" }
const _hoisted_104 = { class: "form-check form-switch mb-1" }
const _hoisted_105 = ["onUpdate:modelValue"]
const _hoisted_106 = {
  class: "form-check-label small fw-bold",
  for: "adminShareRequireExpiry"
}
const _hoisted_107 = { class: "col-12" }
const _hoisted_108 = { class: "form-check form-switch mb-1" }
const _hoisted_109 = ["onUpdate:modelValue"]
const _hoisted_110 = {
  class: "form-check-label small fw-bold",
  for: "adminShareRequirePassword"
}
const _hoisted_111 = {
  id: "adminShareRequirePasswordHelp",
  class: "form-text"
}
const _hoisted_112 = { class: "col-12" }
const _hoisted_113 = { class: "form-check form-switch mb-1" }
const _hoisted_114 = ["onUpdate:modelValue"]
const _hoisted_115 = {
  class: "form-check-label small fw-bold",
  for: "adminShareShowCreator"
}
const _hoisted_116 = {
  class: "form-text",
  id: "adminShareShowCreatorHelp"
}
const _hoisted_117 = { class: "form-check form-switch mb-1" }
const _hoisted_118 = ["onUpdate:modelValue"]
const _hoisted_119 = {
  class: "form-check-label small fw-bold",
  for: "adminShareFindAccounts"
}
const _hoisted_120 = {
  class: "form-text",
  id: "adminShareFindAccountsHelp"
}
const _hoisted_121 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_122 = { class: "row g-3" }
const _hoisted_123 = { class: "col-12" }
const _hoisted_124 = { class: "form-check form-switch mb-1" }
const _hoisted_125 = ["onUpdate:modelValue"]
const _hoisted_126 = {
  class: "form-check-label small fw-bold",
  for: "adminAllowUploadMode"
}
const _hoisted_127 = {
  id: "adminAllowUploadModeHelp",
  class: "form-text"
}
const _hoisted_128 = { class: "col-md-6" }
const _hoisted_129 = {
  class: "form-label small fw-bold",
  for: "adminShareAllowedExtensions"
}
const _hoisted_130 = ["aria-label", "onUpdate:modelValue", "placeholder"]
const _hoisted_131 = { class: "form-text" }
const _hoisted_132 = { class: "col-md-3" }
const _hoisted_133 = {
  class: "form-label small fw-bold",
  for: "adminShareQuotaMb"
}
const _hoisted_134 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_135 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_upload_quota_mb"
}
const _hoisted_136 = { class: "form-text" }
const _hoisted_137 = { class: "col-md-3" }
const _hoisted_138 = {
  class: "form-label small fw-bold",
  for: "adminShareMaxFiles"
}
const _hoisted_139 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_140 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_upload_max_files"
}
const _hoisted_141 = { class: "form-text" }
const _hoisted_142 = ["id", "aria-labelledby"]
const _hoisted_143 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_144 = { class: "row g-3" }
const _hoisted_145 = { class: "col-md-4" }
const _hoisted_146 = {
  class: "form-label small fw-bold",
  for: "adminUploadMaxFileMb"
}
const _hoisted_147 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_148 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-upload_max_file_mb"
}
const _hoisted_149 = { class: "form-text" }
const _hoisted_150 = { class: "col-md-4" }
const _hoisted_151 = {
  class: "form-label small fw-bold",
  for: "adminQuotaPerUserMb"
}
const _hoisted_152 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_153 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-quota_per_user_mb"
}
const _hoisted_154 = { class: "form-text" }
const _hoisted_155 = {
  key: 0,
  class: "col-12"
}
const _hoisted_156 = { class: "alert alert-warning small mb-0" }
const _hoisted_157 = ["id", "aria-labelledby"]
const _hoisted_158 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_159 = { class: "row g-3" }
const _hoisted_160 = { class: "col-md-6" }
const _hoisted_161 = {
  class: "form-label small fw-bold",
  for: "adminMountAllowlist"
}
const _hoisted_162 = ["aria-invalid", "onInput", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_163 = {
  key: 0,
  id: "adminMountAllowlistError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_164 = { class: "form-text" }
const _hoisted_165 = { class: "col-md-6" }
const _hoisted_166 = { class: "form-check form-switch mb-2" }
const _hoisted_167 = ["onUpdate:modelValue"]
const _hoisted_168 = {
  class: "form-check-label small fw-bold",
  for: "remoteLoginEnabled"
}
const _hoisted_169 = {
  class: "form-label small fw-bold",
  for: "adminRemoteEndpointAllowlist"
}
const _hoisted_170 = ["aria-invalid", "onInput", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_171 = {
  key: 0,
  id: "adminRemoteEndpointAllowlistError",
  class: "invalid-feedback d-block",
  role: "alert"
}
const _hoisted_172 = { class: "form-text" }
const _hoisted_173 = ["id", "aria-labelledby"]
const _hoisted_174 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_175 = { class: "row g-3" }
const _hoisted_176 = { class: "col-md-6" }
const _hoisted_177 = {
  class: "form-label small fw-bold",
  for: "adminLogRetention"
}
const _hoisted_178 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_179 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-log_retention_count"
}
const _hoisted_180 = { class: "form-text" }
const _hoisted_181 = ["id", "aria-labelledby"]
const _hoisted_182 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_183 = { class: "row g-3" }
const _hoisted_184 = { class: "col-md-4" }
const _hoisted_185 = {
  class: "form-label small fw-bold",
  for: "adminSessionIdleTimeout"
}
const _hoisted_186 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_187 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-session_idle_timeout_minutes"
}
const _hoisted_188 = { class: "form-text" }
const _hoisted_189 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_190 = { class: "form-check form-switch mb-0" }
const _hoisted_191 = ["onUpdate:modelValue", "disabled"]
const _hoisted_192 = {
  class: "form-check-label small fw-bold",
  for: "adminAllowProgramFiles"
}
const _hoisted_193 = {
  id: "adminAllowProgramFilesHelp",
  class: "form-text"
}
const _hoisted_194 = {
  key: 0,
  class: "alert alert-warning small py-2 mt-2 mb-0",
  role: "status"
}
const _hoisted_195 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_196 = { class: "row g-3" }
const _hoisted_197 = { class: "col-md-12" }
const _hoisted_198 = { class: "form-check form-switch mb-0" }
const _hoisted_199 = ["onUpdate:modelValue"]
const _hoisted_200 = {
  class: "form-check-label small fw-bold",
  for: "adminDavEnabled"
}
const _hoisted_201 = { class: "form-text mt-1" }
const _hoisted_202 = { class: "mt-4 pt-3 border-top admin-settings-savebar" }
const _hoisted_203 = { class: "d-flex flex-wrap align-items-center justify-content-end gap-2" }
const _hoisted_204 = {
  key: 0,
  class: "text-warning-emphasis small me-auto",
  role: "status"
}
const _hoisted_205 = ["onClick", "disabled"]
const _hoisted_206 = ["onClick", "disabled", "title"]
const _hoisted_207 = ["disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, createElementVNode: _createElementVNode, withModifiers: _withModifiers, withKeys: _withKeys, normalizeClass: _normalizeClass, vModelSelect: _vModelSelect, withDirectives: _withDirectives, vModelText: _vModelText, vModelCheckbox: _vModelCheckbox, createTextVNode: _createTextVNode } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      (!settings)
        ? (_openBlock(), _createElementBlock("div", _hoisted_2, _toDisplayString(t('admin_settings_loading', 'Loading settings…')), 1 /* TEXT */))
        : (_openBlock(), _createElementBlock("div", _hoisted_3, [
            _createElementVNode("div", {
              class: "admin-settings-tabs",
              role: "tablist",
              "aria-label": t('admin_settings_tabs_label', 'Settings sections')
            }, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(settingsGroups, (group) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: group.key,
                  class: "admin-settings-group"
                }, [
                  _createElementVNode("div", _hoisted_5, _toDisplayString(t(group.labelKey, group.labelFallback)), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_6, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(group.tabs, (tab) => {
                      return (_openBlock(), _createElementBlock("button", {
                        key: tab.id,
                        type: "button",
                        class: _normalizeClass(["nav-link", { active: settingsTab === tab.id }]),
                        role: "tab",
                        id: 'adminSettingsTab-' + tab.id,
                        "aria-selected": settingsTab === tab.id ? 'true' : 'false',
                        "aria-controls": settingsTab === tab.id ? 'adminSettingsPanel-' + tab.id : null,
                        tabindex: settingsTab === tab.id ? 0 : -1,
                        onClick: $event => (selectTab(tab.id)),
                        onKeydown: [
                          _withKeys(_withModifiers($event => (focusTab(tab.id, 1)), ["prevent"]), ["right"]),
                          _withKeys(_withModifiers($event => (focusTab(tab.id, -1)), ["prevent"]), ["left"]),
                          _withKeys(_withModifiers($event => (focusTab(tab.id, -999)), ["prevent"]), ["home"]),
                          _withKeys(_withModifiers($event => (focusTab(tab.id, 999)), ["prevent"]), ["end"])
                        ]
                      }, _toDisplayString(t(tab.labelKey, tab.labelFallback)), 43 /* TEXT, CLASS, PROPS, NEED_HYDRATION */, _hoisted_7))
                    }), 128 /* KEYED_FRAGMENT */))
                  ])
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ], 8 /* PROPS */, _hoisted_4),
            _createElementVNode("div", _hoisted_8, [
              _createElementVNode("label", _hoisted_9, _toDisplayString(t('admin_settings_tabs_label', 'Settings sections')), 1 /* TEXT */),
              _createElementVNode("select", {
                id: "adminSettingsSection",
                class: "form-select",
                value: settingsTab,
                onChange: $event => (selectTab($event.target.value))
              }, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(settingsGroups, (group) => {
                  return (_openBlock(), _createElementBlock("optgroup", {
                    key: group.key,
                    label: t(group.labelKey, group.labelFallback)
                  }, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(group.tabs, (tab) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: tab.id,
                        value: tab.id
                      }, _toDisplayString(t(tab.labelKey, tab.labelFallback)), 9 /* TEXT, PROPS */, _hoisted_12))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 8 /* PROPS */, _hoisted_11))
                }), 128 /* KEYED_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_10)
            ]),
            _createElementVNode("form", {
              novalidate: "",
              onSubmit: _withModifiers(saveSettings, ["prevent"])
            }, [
              (settingsTab === 'email')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 0,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-email',
                    "aria-labelledby": 'adminSettingsTab-email',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_15, _toDisplayString(t('admin_settings_email_heading', 'Email Configuration')), 1 /* TEXT */),
                    emailProtocolUnavailable
                      ? (_openBlock(), _createElementBlock("div", _hoisted_16, [
                          _createElementVNode("div", _hoisted_17, [
                            _cache[0] || (_cache[0] = _createElementVNode("i", {
                              class: "ri-alert-line mt-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("div", _hoisted_18, [
                              _createElementVNode("div", _hoisted_19, _toDisplayString(t('admin_settings_sendmail_unavailable_title', 'Sendmail is not available on this server.')), 1 /* TEXT */),
                              _createElementVNode("div", null, _toDisplayString(t(settings.email_delivery_reason)), 1 /* TEXT */),
                              _createElementVNode("div", _hoisted_20, _toDisplayString(t('admin_settings_sendmail_unavailable_hint', 'Switch to SMTP to configure outbound mail, or contact the server operator.')), 1 /* TEXT */)
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-sm btn-outline-primary",
                              onClick: useSmtpInstead
                            }, _toDisplayString(t('admin_settings_use_smtp', 'Switch to SMTP')), 9 /* TEXT, PROPS */, _hoisted_21)
                          ])
                        ]))
                      : (_openBlock(), _createElementBlock("div", {
                          key: 1,
                          class: _normalizeClass(["alert small", 'alert-' + emailState.type]),
                          role: emailState.type === 'danger' ? 'alert' : 'status',
                          "data-testid": "email-state"
                        }, _toDisplayString(emailState.text), 11 /* TEXT, CLASS, PROPS */, _hoisted_22)),
                    _createElementVNode("div", _hoisted_23, [
                      _createElementVNode("div", _hoisted_24, [
                        _createElementVNode("label", _hoisted_25, _toDisplayString(t('admin_settings_email_protocol', 'Protocol')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          id: "adminEmailProtocol",
                          name: "email_protocol",
                          class: "form-select form-select-sm",
                          "onUpdate:modelValue": $event => ((settings.email_protocol) = $event),
                          "aria-label": t('admin_settings_email_protocol', 'Protocol')
                        }, [
                          _createElementVNode("option", _hoisted_27, _toDisplayString(t('admin_settings_email_protocol_smtp', 'SMTP')), 1 /* TEXT */),
                          _createElementVNode("option", _hoisted_28, _toDisplayString(t('admin_settings_email_protocol_sendmail', 'Sendmail')), 1 /* TEXT */),
                          _createElementVNode("option", _hoisted_29, _toDisplayString(t('admin_settings_email_protocol_mail', 'PHP mail()')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_26), [
                          [_vModelSelect, settings.email_protocol]
                        ])
                      ]),
                      (settings.email_protocol === 'sendmail')
                        ? (_openBlock(), _createElementBlock("div", _hoisted_30, [
                            _createElementVNode("div", _hoisted_31, _toDisplayString(t('admin_settings_email_sendmail_path', 'Sendmail Path')), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_32, _toDisplayString(settings.sendmail_path), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_33, _toDisplayString(t('admin_settings_sendmail_managed', 'The server operator configures this program. It cannot be changed here.')), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_34, _toDisplayString(t('admin_settings_sendmail_switch_hint', 'Use SMTP if you control a mail server; otherwise ask the server operator to enable a trusted Sendmail binary.')), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (settings.email_protocol === 'smtp')
                      ? (_openBlock(), _createElementBlock("div", _hoisted_35, [
                          _createElementVNode("div", _hoisted_36, [
                            _createElementVNode("label", _hoisted_37, _toDisplayString(t('admin_settings_email_smtp_host', 'SMTP Host')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpHost",
                              name: "smtp_host",
                              type: "text",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.smtp_host }]),
                              "aria-invalid": fieldErrors.smtp_host ? 'true' : null,
                              "aria-describedby": "settingsError-smtp_host",
                              "onUpdate:modelValue": $event => ((settings.smtp_host) = $event),
                              "aria-label": t('admin_settings_email_smtp_host', 'SMTP Host'),
                              placeholder: t('admin_settings_email_smtp_host_placeholder', 'smtp.example.com')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_38), [
                              [_vModelText, settings.smtp_host]
                            ]),
                            (fieldErrors.smtp_host)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_39, _toDisplayString(fieldErrors.smtp_host), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_40, [
                            _createElementVNode("label", _hoisted_41, _toDisplayString(t('admin_settings_email_port', 'Port')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpPort",
                              name: "smtp_port",
                              type: "number",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.smtp_port }]),
                              "aria-invalid": fieldErrors.smtp_port ? 'true' : null,
                              "aria-describedby": "settingsError-smtp_port",
                              "onUpdate:modelValue": $event => ((settings.smtp_port) = $event),
                              "aria-label": t('admin_settings_email_port', 'Port'),
                              placeholder: t('admin_settings_email_port_placeholder', '587')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_42), [
                              [
                                _vModelText,
                                settings.smtp_port,
                                void 0,
                                { number: true }
                              ]
                            ]),
                            (fieldErrors.smtp_port)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_43, _toDisplayString(fieldErrors.smtp_port), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_44, [
                            _createElementVNode("label", _hoisted_45, _toDisplayString(t('admin_settings_email_username', 'Username')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpUser",
                              name: "smtp_user",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_user) = $event),
                              "aria-label": t('admin_settings_email_username', 'Username'),
                              autocomplete: "username"
                            }, null, 8 /* PROPS */, _hoisted_46), [
                              [_vModelText, settings.smtp_user]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_47, [
                            _createElementVNode("label", _hoisted_48, _toDisplayString(t('admin_settings_email_password', 'Password')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpPass",
                              name: "smtp_pass",
                              type: "password",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_pass) = $event),
                              "aria-label": t('admin_settings_email_password', 'Password'),
                              autocomplete: "new-password"
                            }, null, 8 /* PROPS */, _hoisted_49), [
                              [_vModelText, settings.smtp_pass]
                            ]),
                            _createElementVNode("div", _hoisted_50, _toDisplayString(t(settingsOriginal.smtp_pass ? 'admin_settings_email_password_hint' : 'admin_settings_email_password_none')), 1 /* TEXT */)
                          ]),
                          _createElementVNode("div", _hoisted_51, [
                            _createElementVNode("label", _hoisted_52, _toDisplayString(t('admin_settings_email_encryption', 'Encryption')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("select", {
                              id: "adminSmtpCrypto",
                              name: "smtp_crypto",
                              class: "form-select form-select-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_crypto) = $event),
                              "aria-label": t('admin_settings_email_encryption', 'Encryption')
                            }, [
                              _createElementVNode("option", _hoisted_54, _toDisplayString(t('admin_settings_email_encryption_tls', 'TLS')), 1 /* TEXT */),
                              _createElementVNode("option", _hoisted_55, _toDisplayString(t('admin_settings_email_encryption_ssl', 'SSL')), 1 /* TEXT */),
                              _createElementVNode("option", _hoisted_56, _toDisplayString(t('admin_settings_email_encryption_none', 'None')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_53), [
                              [_vModelSelect, settings.smtp_crypto]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_57, [
                            _createElementVNode("label", _hoisted_58, _toDisplayString(t('admin_settings_email_from_email', 'From Email')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromSmtp",
                              name: "email_from",
                              type: "email",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.email_from }]),
                              "aria-invalid": fieldErrors.email_from ? 'true' : null,
                              "aria-describedby": "settingsError-email_from",
                              "onUpdate:modelValue": $event => ((settings.email_from) = $event),
                              "aria-label": t('admin_settings_email_from_email', 'From Email')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_59), [
                              [_vModelText, settings.email_from]
                            ]),
                            (fieldErrors.email_from)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_60, _toDisplayString(fieldErrors.email_from), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_61, [
                            _createElementVNode("label", _hoisted_62, _toDisplayString(t('admin_settings_email_from_name', 'From Name')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromNameSmtp",
                              name: "email_from_name",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.email_from_name) = $event),
                              "aria-label": t('admin_settings_email_from_name', 'From Name')
                            }, null, 8 /* PROPS */, _hoisted_63), [
                              [_vModelText, settings.email_from_name]
                            ])
                          ])
                        ]))
                      : _createCommentVNode("v-if", true),
                    (settings.email_protocol !== 'smtp')
                      ? (_openBlock(), _createElementBlock("div", _hoisted_64, [
                          _createElementVNode("div", _hoisted_65, [
                            _createElementVNode("label", _hoisted_66, _toDisplayString(t('admin_settings_email_from_email', 'From Email')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromOther",
                              name: "email_from",
                              type: "email",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.email_from }]),
                              "aria-invalid": fieldErrors.email_from ? 'true' : null,
                              "aria-describedby": "settingsError-email_from",
                              "onUpdate:modelValue": $event => ((settings.email_from) = $event),
                              "aria-label": t('admin_settings_email_from_email', 'From Email')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_67), [
                              [_vModelText, settings.email_from]
                            ]),
                            (fieldErrors.email_from)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_68, _toDisplayString(fieldErrors.email_from), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_69, [
                            _createElementVNode("label", _hoisted_70, _toDisplayString(t('admin_settings_email_from_name', 'From Name')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromNameOther",
                              name: "email_from_name",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.email_from_name) = $event),
                              "aria-label": t('admin_settings_email_from_name', 'From Name')
                            }, null, 8 /* PROPS */, _hoisted_71), [
                              [_vModelText, settings.email_from_name]
                            ])
                          ])
                        ]))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_14))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'transfers')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 1,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-transfers',
                    "aria-labelledby": 'adminSettingsTab-transfers',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_73, _toDisplayString(t('admin_settings_transfers_heading', 'Transfers')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_74, [
                      _createElementVNode("div", _hoisted_75, [
                        _createElementVNode("label", _hoisted_76, _toDisplayString(t('admin_settings_transfers_default_expiry', 'Default Expiry (Days)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminTransferDefaultExpiry",
                          name: "default_transfer_expiry",
                          type: "number",
                          min: "1",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.default_transfer_expiry }]),
                          "aria-invalid": fieldErrors.default_transfer_expiry ? 'true' : null,
                          "aria-describedby": "settingsError-default_transfer_expiry",
                          "onUpdate:modelValue": $event => ((settings.default_transfer_expiry) = $event),
                          "aria-label": t('admin_settings_transfers_default_expiry', 'Default Expiry (Days)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_77), [
                          [
                            _vModelText,
                            settings.default_transfer_expiry,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.default_transfer_expiry)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_78, _toDisplayString(fieldErrors.default_transfer_expiry), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_79, _toDisplayString(t('admin_settings_transfers_default_expiry_hint', 'Used when no expiry is provided.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_80, [
                        _createElementVNode("label", _hoisted_81, _toDisplayString(t('admin_settings_transfers_max_expiry', 'Max Expiry (Days)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminTransferMaxExpiry",
                          name: "transfer_max_expiry_days",
                          type: "number",
                          min: "1",
                          max: "365",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.transfer_max_expiry_days }]),
                          "aria-invalid": fieldErrors.transfer_max_expiry_days ? 'true' : null,
                          "aria-describedby": "settingsError-transfer_max_expiry_days",
                          "onUpdate:modelValue": $event => ((settings.transfer_max_expiry_days) = $event),
                          "aria-label": t('admin_settings_transfers_max_expiry', 'Max Expiry (Days)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_82), [
                          [
                            _vModelText,
                            settings.transfer_max_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.transfer_max_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_83, _toDisplayString(fieldErrors.transfer_max_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_84, _toDisplayString(t('admin_settings_transfers_max_expiry_hint', 'Upper bound for all transfers.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_85, [
                        _createElementVNode("div", _hoisted_86, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminTransferNotifyDownload",
                            "onUpdate:modelValue": $event => ((settings.transfer_default_notify_download) = $event),
                            "aria-describedby": "adminTransferNotifyDownloadHint"
                          }, null, 8 /* PROPS */, _hoisted_87), [
                            [_vModelCheckbox, settings.transfer_default_notify_download]
                          ]),
                          _createElementVNode("label", _hoisted_88, _toDisplayString(t('admin_settings_transfers_notify_download')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_89, _toDisplayString(t('admin_settings_transfers_notify_download_hint')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_72))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'sharing')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 2,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-sharing',
                    "aria-labelledby": 'adminSettingsTab-sharing',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_91, _toDisplayString(t('admin_settings_sharing_heading', 'Share Links')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_92, [
                      _createElementVNode("div", _hoisted_93, [
                        _createElementVNode("label", _hoisted_94, _toDisplayString(t('admin_settings_sharing_default_expiry', 'Default Expiry (Days)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminShareDefaultExpiry",
                          name: "share_default_expiry_days",
                          type: "number",
                          min: "1",
                          max: "365",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.share_default_expiry_days }]),
                          "aria-invalid": fieldErrors.share_default_expiry_days ? 'true' : null,
                          "aria-describedby": "settingsError-share_default_expiry_days",
                          "onUpdate:modelValue": $event => ((settings.share_default_expiry_days) = $event),
                          "aria-label": t('admin_settings_sharing_default_expiry', 'Default Expiry (Days)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_95), [
                          [
                            _vModelText,
                            settings.share_default_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_default_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_96, _toDisplayString(fieldErrors.share_default_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_97, _toDisplayString(t('admin_settings_sharing_default_expiry_hint', 'Preselected for new links.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_98, [
                        _createElementVNode("label", _hoisted_99, _toDisplayString(t('admin_settings_sharing_max_expiry', 'Max Expiry (Days)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminShareMaxExpiry",
                          name: "share_max_expiry_days",
                          type: "number",
                          min: "1",
                          max: "365",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.share_max_expiry_days }]),
                          "aria-invalid": fieldErrors.share_max_expiry_days ? 'true' : null,
                          "aria-describedby": "settingsError-share_max_expiry_days",
                          "onUpdate:modelValue": $event => ((settings.share_max_expiry_days) = $event),
                          "aria-label": t('admin_settings_sharing_max_expiry', 'Max Expiry (Days)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_100), [
                          [
                            _vModelText,
                            settings.share_max_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_max_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_101, _toDisplayString(fieldErrors.share_max_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_102, _toDisplayString(t('admin_settings_sharing_max_expiry_hint', 'Applies to links with an expiry date. Turn on "Require Expiry" to rule out links without one.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_103, [
                        _createElementVNode("div", _hoisted_104, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareRequireExpiry",
                            "onUpdate:modelValue": $event => ((settings.share_require_expiry) = $event)
                          }, null, 8 /* PROPS */, _hoisted_105), [
                            [_vModelCheckbox, settings.share_require_expiry]
                          ]),
                          _createElementVNode("label", _hoisted_106, _toDisplayString(t('admin_settings_sharing_require_expiry', 'Require Expiry')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_107, [
                        _createElementVNode("div", _hoisted_108, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareRequirePassword",
                            "onUpdate:modelValue": $event => ((settings.share_require_password) = $event),
                            "aria-describedby": "adminShareRequirePasswordHelp"
                          }, null, 8 /* PROPS */, _hoisted_109), [
                            [_vModelCheckbox, settings.share_require_password]
                          ]),
                          _createElementVNode("label", _hoisted_110, _toDisplayString(t('admin_settings_sharing_require_password', 'Require Password')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_111, _toDisplayString(t('admin_settings_sharing_require_password_help')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_112, [
                        _createElementVNode("div", _hoisted_113, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareShowCreator",
                            "onUpdate:modelValue": $event => ((settings.share_show_creator) = $event),
                            "aria-describedby": "adminShareShowCreatorHelp"
                          }, null, 8 /* PROPS */, _hoisted_114), [
                            [_vModelCheckbox, settings.share_show_creator]
                          ]),
                          _createElementVNode("label", _hoisted_115, _toDisplayString(t('admin_settings_share_show_creator')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_116, _toDisplayString(t('admin_settings_share_show_creator_help')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_117, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareFindAccounts",
                            "onUpdate:modelValue": $event => ((settings.share_find_accounts) = $event),
                            "aria-describedby": "adminShareFindAccountsHelp"
                          }, null, 8 /* PROPS */, _hoisted_118), [
                            [_vModelCheckbox, settings.share_find_accounts]
                          ]),
                          _createElementVNode("label", _hoisted_119, _toDisplayString(t('admin_settings_share_find_accounts')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_120, _toDisplayString(t('admin_settings_share_find_accounts_help')), 1 /* TEXT */)
                        ])
                      ])
                    ]),
                    _createElementVNode("h2", _hoisted_121, _toDisplayString(t('admin_settings_sharing_upload_heading', 'Upload-Mode Policy')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_122, [
                      _createElementVNode("div", _hoisted_123, [
                        _createElementVNode("div", _hoisted_124, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminAllowUploadMode",
                            "onUpdate:modelValue": $event => ((settings.allow_public_uploads) = $event),
                            "aria-describedby": "adminAllowUploadModeHelp"
                          }, null, 8 /* PROPS */, _hoisted_125), [
                            [_vModelCheckbox, settings.allow_public_uploads]
                          ]),
                          _createElementVNode("label", _hoisted_126, _toDisplayString(t('admin_settings_sharing_allow_upload_mode', 'Allow upload links')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_127, _toDisplayString(t('admin_settings_sharing_allow_upload_mode_hint', 'Upload links work for folders only and offer no downloads.')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_128, [
                        _createElementVNode("label", _hoisted_129, _toDisplayString(t('admin_settings_sharing_allowed_types', 'Allowed File Extensions')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminShareAllowedExtensions",
                          name: "share_upload_allowed_extensions_text",
                          class: "form-control form-control-sm",
                          "aria-label": t('admin_settings_sharing_allowed_types', 'Allowed File Extensions'),
                          rows: "3",
                          "onUpdate:modelValue": $event => ((settings.share_upload_allowed_extensions_text) = $event),
                          placeholder: t('admin_settings_sharing_allowed_types_placeholder', 'pdf\\njpg\\npng')
                        }, null, 8 /* PROPS */, _hoisted_130), [
                          [_vModelText, settings.share_upload_allowed_extensions_text]
                        ]),
                        _createElementVNode("div", _hoisted_131, _toDisplayString(t('admin_settings_sharing_allowed_types_hint', 'Leave empty to allow all types. One extension per line, without dots.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_132, [
                        _createElementVNode("label", _hoisted_133, _toDisplayString(t('admin_settings_sharing_quota_mb', 'Total Quota (MB)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminShareQuotaMb",
                          name: "share_upload_quota_mb",
                          type: "number",
                          min: "0",
                          max: "1024000",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.share_upload_quota_mb }]),
                          "aria-invalid": fieldErrors.share_upload_quota_mb ? 'true' : null,
                          "aria-describedby": "settingsError-share_upload_quota_mb",
                          "onUpdate:modelValue": $event => ((settings.share_upload_quota_mb) = $event),
                          "aria-label": t('admin_settings_sharing_quota_mb', 'Total Quota (MB)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_134), [
                          [
                            _vModelText,
                            settings.share_upload_quota_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_upload_quota_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_135, _toDisplayString(fieldErrors.share_upload_quota_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_136, _toDisplayString(t('admin_settings_sharing_quota_mb_hint', '0 disables the quota.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_137, [
                        _createElementVNode("label", _hoisted_138, _toDisplayString(t('admin_settings_sharing_max_files', 'Max Files')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminShareMaxFiles",
                          name: "share_upload_max_files",
                          type: "number",
                          min: "0",
                          max: "100000",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.share_upload_max_files }]),
                          "aria-invalid": fieldErrors.share_upload_max_files ? 'true' : null,
                          "aria-describedby": "settingsError-share_upload_max_files",
                          "onUpdate:modelValue": $event => ((settings.share_upload_max_files) = $event),
                          "aria-label": t('admin_settings_sharing_max_files', 'Max Files')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_139), [
                          [
                            _vModelText,
                            settings.share_upload_max_files,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_upload_max_files)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_140, _toDisplayString(fieldErrors.share_upload_max_files), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_141, _toDisplayString(t('admin_settings_sharing_max_files_hint', '0 disables the file-count limit.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_90))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'governance')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 3,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-governance',
                    "aria-labelledby": 'adminSettingsTab-governance',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_143, _toDisplayString(t('admin_settings_governance_heading', 'Uploads & Quotas')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_144, [
                      _createElementVNode("div", _hoisted_145, [
                        _createElementVNode("label", _hoisted_146, _toDisplayString(t('admin_settings_governance_max_upload', 'Max Upload Size (MB)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminUploadMaxFileMb",
                          name: "upload_max_file_mb",
                          type: "number",
                          min: "0",
                          max: "10240",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.upload_max_file_mb }]),
                          "aria-invalid": fieldErrors.upload_max_file_mb ? 'true' : null,
                          "aria-describedby": "settingsError-upload_max_file_mb",
                          "onUpdate:modelValue": $event => ((settings.upload_max_file_mb) = $event),
                          "aria-label": t('admin_settings_governance_max_upload', 'Max Upload Size (MB)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_147), [
                          [
                            _vModelText,
                            settings.upload_max_file_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.upload_max_file_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_148, _toDisplayString(fieldErrors.upload_max_file_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_149, _toDisplayString(t('admin_settings_governance_max_upload_hint', '0 disables the limit. Applies to single and chunked uploads.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_150, [
                        _createElementVNode("label", _hoisted_151, _toDisplayString(t('admin_settings_governance_quota', 'Per-User Quota (MB)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminQuotaPerUserMb",
                          name: "quota_per_user_mb",
                          type: "number",
                          min: "0",
                          max: "102400",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.quota_per_user_mb }]),
                          "aria-invalid": fieldErrors.quota_per_user_mb ? 'true' : null,
                          "aria-describedby": "settingsError-quota_per_user_mb",
                          "onUpdate:modelValue": $event => ((settings.quota_per_user_mb) = $event),
                          "aria-label": t('admin_settings_governance_quota', 'Per-User Quota (MB)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_152), [
                          [
                            _vModelText,
                            settings.quota_per_user_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.quota_per_user_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_153, _toDisplayString(fieldErrors.quota_per_user_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_154, _toDisplayString(t('admin_settings_governance_quota_hint', '0 disables the quota. Applies to the user home directory.')), 1 /* TEXT */)
                      ]),
                      phpUploadLimitWarning
                        ? (_openBlock(), _createElementBlock("div", _hoisted_155, [
                            _createElementVNode("div", _hoisted_156, [
                              _cache[1] || (_cache[1] = _createElementVNode("i", {
                                class: "ri-alert-line me-1",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(phpUploadLimitWarning), 1 /* TEXT */)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true)
                    ])
                  ], 8 /* PROPS */, _hoisted_142))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'mounts')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 4,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-mounts',
                    "aria-labelledby": 'adminSettingsTab-mounts',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_158, _toDisplayString(t('admin_settings_mounts_heading', 'External Mounts')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_159, [
                      _createElementVNode("div", _hoisted_160, [
                        _createElementVNode("label", _hoisted_161, _toDisplayString(t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminMountAllowlist",
                          name: "mount_root_allowlist_text",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': mountRootError }]),
                          "aria-invalid": mountRootError ? 'true' : null,
                          "aria-describedby": "adminMountAllowlistError",
                          onInput: $event => (mountRootError = ''),
                          rows: "4",
                          "onUpdate:modelValue": $event => ((settings.mount_root_allowlist_text) = $event),
                          "aria-label": t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)'),
                          placeholder: t('admin_settings_mounts_allowlist_placeholder', '/srv/data\\n/mnt/storage')
                        }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_162), [
                          [_vModelText, settings.mount_root_allowlist_text]
                        ]),
                        mountRootError
                          ? (_openBlock(), _createElementBlock("div", _hoisted_163, _toDisplayString(mountRootError), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_164, _toDisplayString(t('admin_settings_mounts_allowlist_hint', 'Only paths under these roots can be mounted. Leave empty to disable external mounts.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_165, [
                        _createElementVNode("div", _hoisted_166, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "remoteLoginEnabled",
                            "onUpdate:modelValue": $event => ((settings.remote_login_enabled) = $event)
                          }, null, 8 /* PROPS */, _hoisted_167), [
                            [_vModelCheckbox, settings.remote_login_enabled]
                          ]),
                          _createElementVNode("label", _hoisted_168, _toDisplayString(t('admin_settings_remote_login_enabled', 'Enable direct remote login')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("label", _hoisted_169, _toDisplayString(t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminRemoteEndpointAllowlist",
                          name: "remote_endpoint_allowlist_text",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': endpointError }]),
                          "aria-invalid": endpointError ? 'true' : null,
                          "aria-describedby": "adminRemoteEndpointAllowlistError",
                          onInput: $event => (endpointError = ''),
                          rows: "4",
                          "onUpdate:modelValue": $event => ((settings.remote_endpoint_allowlist_text) = $event),
                          "aria-label": t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)'),
                          placeholder: t('admin_settings_remote_endpoint_allowlist_placeholder', 'sftp://files.example.com:22\\nftps://ftp.example.com:990')
                        }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_170), [
                          [_vModelText, settings.remote_endpoint_allowlist_text]
                        ]),
                        endpointError
                          ? (_openBlock(), _createElementBlock("div", _hoisted_171, _toDisplayString(endpointError), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_172, _toDisplayString(t('admin_settings_remote_endpoint_allowlist_hint', 'Use protocol://hostname:port. Empty means deny all remote connections; wildcards and open networks are not accepted.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_157))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'logging')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 5,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-logging',
                    "aria-labelledby": 'adminSettingsTab-logging',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_174, _toDisplayString(t('admin_settings_logging_heading', 'Audit Logging')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_175, [
                      _createElementVNode("div", _hoisted_176, [
                        _createElementVNode("label", _hoisted_177, _toDisplayString(t('admin_settings_logging_retention', 'Retention Count')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminLogRetention",
                          name: "log_retention_count",
                          type: "number",
                          min: "100",
                          max: "20000",
                          step: "100",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.log_retention_count }]),
                          "aria-invalid": fieldErrors.log_retention_count ? 'true' : null,
                          "aria-describedby": "settingsError-log_retention_count",
                          "onUpdate:modelValue": $event => ((settings.log_retention_count) = $event),
                          "aria-label": t('admin_settings_logging_retention', 'Retention Count')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_178), [
                          [
                            _vModelText,
                            settings.log_retention_count,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.log_retention_count)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_179, _toDisplayString(fieldErrors.log_retention_count), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_180, _toDisplayString(t('admin_settings_logging_retention_hint', 'How many recent audit log entries to keep (100-20000).')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_173))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'security')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 6,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-security',
                    "aria-labelledby": 'adminSettingsTab-security',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_182, _toDisplayString(t('admin_settings_security_heading', 'Session Security')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_183, [
                      _createElementVNode("div", _hoisted_184, [
                        _createElementVNode("label", _hoisted_185, _toDisplayString(t('admin_settings_security_idle_timeout', 'Idle Timeout (Minutes)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          id: "adminSessionIdleTimeout",
                          name: "session_idle_timeout_minutes",
                          type: "number",
                          min: "0",
                          max: "1440",
                          class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.session_idle_timeout_minutes }]),
                          "aria-invalid": fieldErrors.session_idle_timeout_minutes ? 'true' : null,
                          "aria-describedby": "settingsError-session_idle_timeout_minutes",
                          "onUpdate:modelValue": $event => ((settings.session_idle_timeout_minutes) = $event),
                          "aria-label": t('admin_settings_security_idle_timeout', 'Idle Timeout (Minutes)')
                        }, null, 10 /* CLASS, PROPS */, _hoisted_186), [
                          [
                            _vModelText,
                            settings.session_idle_timeout_minutes,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.session_idle_timeout_minutes)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_187, _toDisplayString(fieldErrors.session_idle_timeout_minutes), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_188, _toDisplayString(t('admin_settings_security_idle_timeout_hint', '0 disables idle timeout. Applies to API and UI sessions.')), 1 /* TEXT */)
                      ])
                    ]),
                    _createElementVNode("h2", _hoisted_189, _toDisplayString(t('admin_settings_files_heading')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_190, [
                      _withDirectives(_createElementVNode("input", {
                        class: "form-check-input",
                        type: "checkbox",
                        id: "adminAllowProgramFiles",
                        "onUpdate:modelValue": $event => ((settings.allow_program_files) = $event),
                        disabled: !mayAllowPrograms,
                        "aria-describedby": "adminAllowProgramFilesHelp"
                      }, null, 8 /* PROPS */, _hoisted_191), [
                        [_vModelCheckbox, settings.allow_program_files]
                      ]),
                      _createElementVNode("label", _hoisted_192, _toDisplayString(t('admin_settings_program_files')), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_193, [
                        _createTextVNode(_toDisplayString(t('admin_settings_program_files_hint')) + " ", 1 /* TEXT */),
                        (!mayAllowPrograms)
                          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                              _createTextVNode(_toDisplayString(t('error_program_files_admin')), 1 /* TEXT */)
                            ], 64 /* STABLE_FRAGMENT */))
                          : _createCommentVNode("v-if", true)
                      ]),
                      (settings.allow_program_files)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_194, _toDisplayString(t('admin_settings_program_files_warning')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _createElementVNode("h2", _hoisted_195, _toDisplayString(t('admin_settings_dav_heading', 'WebDAV')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_196, [
                      _createElementVNode("div", _hoisted_197, [
                        _createElementVNode("div", _hoisted_198, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminDavEnabled",
                            "onUpdate:modelValue": $event => ((settings.webdav_enabled) = $event)
                          }, null, 8 /* PROPS */, _hoisted_199), [
                            [_vModelCheckbox, settings.webdav_enabled]
                          ]),
                          _createElementVNode("label", _hoisted_200, _toDisplayString(t('admin_settings_dav_enabled', 'Enable WebDAV')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_201, _toDisplayString(t('admin_settings_dav_enabled_hint', 'Allow users to access files via WebDAV.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_181))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_202, [
                _createElementVNode("div", _hoisted_203, [
                  settingsDirty
                    ? (_openBlock(), _createElementBlock("div", _hoisted_204, _toDisplayString(t('admin_settings_unsaved', 'You have unsaved settings changes.')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  (settingsTab === 'email')
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        type: "button",
                        class: "btn btn-outline-secondary btn-sm",
                        onClick: validateEmailSettings,
                        disabled: !settings || settingsDirty || emailProtocolUnavailable || isValidatingEmail
                      }, _toDisplayString(isValidatingEmail ? t('admin_settings_validating', 'Validating…') : t('admin_settings_validate', 'Validate')), 9 /* TEXT, PROPS */, _hoisted_205))
                    : _createCommentVNode("v-if", true),
                  (settingsTab === 'email')
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        class: "btn btn-outline-secondary btn-sm",
                        onClick: testEmail,
                        disabled: !settings || settingsDirty || emailIncomplete || emailProtocolUnavailable || isTestingEmail,
                        title: emailIncomplete ? t('admin_settings_email_incomplete') : null
                      }, _toDisplayString(isTestingEmail ? t('admin_settings_sending', 'Sending…') : t('admin_settings_send_test_email', 'Send Test Email')), 9 /* TEXT, PROPS */, _hoisted_206))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: !settingsDirty || isSavingSettings
                  }, _toDisplayString(isSavingSettings ? t('admin_settings_saving', 'Saving…') : t('admin_settings_save', 'Save Settings')), 9 /* TEXT, PROPS */, _hoisted_207)
                ])
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_13)
          ]))
    ]))
  }
}
})(Vue),
    data() {
        return {
            settings: null,
            settingsOriginal: null,
            settingsTab: this.initialTab || 'email',
            emailValidation: { ok: null, message: '', timeoutId: null },
            error: null,
            isSavingSettings: false,
            mountRootError: '',
            endpointError: '',
            isValidatingEmail: false,
            isTestingEmail: false
        };
    },
    computed: {
        mayAllowPrograms() { return (window.userPermissions || []).includes('*'); },
        settingsGroups() {
            return [
                {
                    key: 'delivery',
                    labelKey: 'admin_settings_group_delivery',
                    labelFallback: 'Mail & Delivery',
                    tabs: [
                        { id: 'email', labelKey: 'admin_settings_tab_email', labelFallback: 'Email' },
                        { id: 'transfers', labelKey: 'admin_settings_tab_transfers', labelFallback: 'Transfers' }
                    ]
                },
                {
                    key: 'sharing',
                    labelKey: 'admin_settings_group_sharing',
                    labelFallback: 'Sharing & Access',
                    tabs: [
                        { id: 'sharing', labelKey: 'admin_settings_tab_sharing', labelFallback: 'Sharing' },
                        { id: 'governance', labelKey: 'admin_settings_tab_governance', labelFallback: 'Limits' },
                        { id: 'mounts', labelKey: 'admin_settings_tab_mounts', labelFallback: 'Mounts' }
                    ]
                },
                {
                    key: 'security',
                    labelKey: 'admin_settings_group_security',
                    labelFallback: 'Security & Audit',
                    tabs: [
                        { id: 'security', labelKey: 'admin_settings_tab_security', labelFallback: 'Security' },
                        { id: 'logging', labelKey: 'admin_settings_tab_logging', labelFallback: 'Logging' }
                    ]
                }
            ];
        },
        /** The answer to the last check, or else whether mails can be sent. */
        emailState() {
            if (this.emailValidation.message) return { type: this.emailValidation.ok ? 'success' : 'danger', text: this.emailValidation.message };
            if (this.settings.email_delivery_ready && !this.settingsDirty) return { type: 'success', text: this.t('admin_settings_email_ready') };
            return { type: 'warning', text: this.t(this.settingsDirty ? 'admin_settings_email_save_first' : this.emailIncomplete ? 'admin_settings_email_incomplete' : 'admin_settings_email_test_required') };
        },
        emailIncomplete() {
            return !this.settings.email_from || (this.settings.email_protocol === 'smtp' && !this.settings.smtp_host);
        },
        emailProtocolUnavailable() {
            return Boolean(this.settings && this.settings.email_protocol === 'sendmail' &&
                ['sendmail_migration_required', 'sendmail_unavailable'].includes(this.settings.email_delivery_reason));
        },
        settingsDirty() {
            if (!this.settings || !this.settingsOriginal) return false;
            try {
                return JSON.stringify(this.settings) !== JSON.stringify(this.settingsOriginal);
            } catch (e) {
                return false;
            }
        },
        /** Messages for fields the server would reject, by field name. */
        fieldErrors() {
            const errors = {};
            if (!this.settings) return errors;
            for (const fields of Object.values(SETTINGS_NUMBER_FIELDS)) {
                for (const [name, [min, max]] of Object.entries(fields)) {
                    const value = this.settings[name];
                    if (value === undefined || value === null) continue;
                    if (name === 'smtp_port' && this.settings.email_protocol !== 'smtp') continue;
                    if (!Number.isInteger(value) || value < min || value > max) {
                        errors[name] = this.t('error_value_range', 'Enter a whole number from {min} to {max}.', { min, max });
                    }
                }
            }
            for (const [name, maximum] of [['default_transfer_expiry', 'transfer_max_expiry_days'], ['share_default_expiry_days', 'share_max_expiry_days']]) {
                if (!errors[name] && !errors[maximum] && this.settings[name] > this.settings[maximum]) {
                    errors[name] = this.t('error_expiry_above_max', 'The default expiry must not exceed the maximum expiry.');
                }
            }
            const { email_from: sender, smtp_host: host, email_protocol: protocol } = this.settings;
            if (String(sender || '').trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(sender).trim())) {
                errors.email_from = this.t('transfer_invalid_email');
            }
            if (protocol === 'smtp' && !/^[a-z0-9.:[\]-]*$/i.test(String(host || '').trim())) {
                errors.smtp_host = this.t('admin_settings_email_host_invalid');
            }
            return errors;
        },
        phpUploadLimitWarning() {
            if (!this.settings) return '';
            const configured = Number(this.settings.upload_max_file_mb) || 0;
            const phpBytes = this.parseIniSize(this.settings.php_upload_max_filesize);
            if (configured > 0 && phpBytes > 0 && phpBytes < configured * 1024 * 1024) {
                return this.t('upload_php_limit_warning', 'The server accepts at most {php} per request.', {
                    php: formatBytes(phpBytes, i18n.locale),
                    configured: configured + ' MB'
                });
            }
            return '';
        }
    },
    watch: {
        settingsTab(newTab) {
            if (this.onTabChange) {
                this.onTabChange(newTab);
            }
        },
        // A result belongs to the settings it was checked with.
        settingsDirty() { if (this.emailValidation.ok === false) this.clearEmailValidation(); },
        initialTab(newTab) {
            if (newTab && newTab !== this.settingsTab) {
                this.settingsTab = newTab;
            }
        }
    },
    mounted() {
        this._beforeUnloadHandler = (event) => {
            if (!this.settingsDirty) return;
            event.preventDefault();
            event.returnValue = '';
        };
        window.addEventListener('beforeunload', this._beforeUnloadHandler);
        this.loadSettings();
    },
    beforeUnmount() {
        if (this._beforeUnloadHandler) {
            window.removeEventListener('beforeunload', this._beforeUnloadHandler);
        }
        this.clearEmailValidation();
    },
    methods: {
        selectTab(tabId) {
            if (!tabId || tabId === this.settingsTab) return;
            this.settingsTab = tabId;
        },
        focusTab(currentId, delta) {
            const tabs = this.settingsGroups.flatMap((group) => group.tabs);
            if (!tabs.length) return;
            let index = tabs.findIndex((tab) => tab.id === currentId);
            if (index < 0) index = 0;
            let next = index + delta;
            if (delta <= -999) next = 0;
            else if (delta >= 999) next = tabs.length - 1;
            else next = (next + tabs.length) % tabs.length;
            const target = tabs[next];
            this.selectTab(target.id);
            this.$nextTick(() => {
                const el = document.getElementById('adminSettingsTab-' + target.id);
                if (el && typeof el.focus === 'function') el.focus();
            });
        },
        useSmtpInstead() {
            if (!this.settings) return;
            this.settings.email_protocol = 'smtp';
            this.$nextTick(() => {
                const host = document.getElementById('adminSmtpHost');
                if (host && typeof host.focus === 'function') host.focus();
            });
        },
        async loadSettings() {
            this.error = null;
            try {
                const settings = await Api.get('settings');
                if (!settings.mount_root_allowlist_text && Array.isArray(settings.mount_root_allowlist)) {
                    settings.mount_root_allowlist_text = settings.mount_root_allowlist.join('\n');
                }
                if (typeof settings.remote_endpoint_allowlist_text !== 'string' && Array.isArray(settings.remote_endpoint_allowlist)) {
                    settings.remote_endpoint_allowlist_text = settings.remote_endpoint_allowlist.map((entry) => {
                        if (typeof entry === 'string') return entry;
                        return `${entry.protocol}://${entry.host}:${entry.port}`;
                    }).join('\n');
                }
                if (!settings.share_upload_allowed_extensions_text && Array.isArray(settings.share_upload_allowed_extensions)) {
                    settings.share_upload_allowed_extensions_text = settings.share_upload_allowed_extensions.join('\n');
                }
                if (!settings.email_protocol) {
                    settings.email_protocol = 'smtp';
                }
                // The form appears with this assignment, so its saved state must be complete by then.
                this.settingsOriginal = JSON.parse(JSON.stringify(settings));
                this.settings = settings;
                this.clearEmailValidation();
            } catch (e) {
                this.error = e.message;
            }
        },
        editableSettings() {
            const fields = ['email_protocol', 'smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'smtp_crypto',
                'email_from', 'email_from_name', 'default_transfer_expiry', 'transfer_max_expiry_days',
                'transfer_default_notify_download', 'log_retention_count', 'session_idle_timeout_minutes',
                'share_default_expiry_days', 'share_require_expiry', 'share_max_expiry_days', 'share_require_password', 'share_show_creator', 'share_find_accounts',
                'upload_max_file_mb', 'share_upload_allowed_extensions_text', 'share_upload_quota_mb',
                'share_upload_max_files', 'quota_per_user_mb', 'allow_public_uploads', 'allow_program_files', 'webdav_enabled',
                'mount_root_allowlist_text', 'remote_login_enabled', 'remote_endpoint_allowlist_text'];
            return Object.fromEntries(fields.filter((key) => Object.hasOwn(this.settings, key))
                .map((key) => [key, this.settings[key]]));
        },
        async saveSettings() {
            if (!this.settingsDirty) return;
            this.error = null;
            const [invalid] = Object.keys(this.fieldErrors);
            if (invalid) return this.showInvalidField(invalid);
            this.isSavingSettings = true;
            try {
                await Api.post('settings', this.editableSettings());
                this.mountRootError = this.endpointError = '';
                // The server tidies lists; the form shows what is stored.
                await this.loadSettings();
                this.toastSuccess(this.t('admin_settings_saved', 'Settings saved.'));
            } catch (e) {
                const [problem, field] = e.key === 'error_mount_root_invalid' ? ['mountRootError', 'adminMountAllowlist']
                    : e.code === 'invalid_remote_endpoint_allowlist' ? ['endpointError', 'adminRemoteEndpointAllowlist'] : [];
                if (problem) {
                    this[problem] = e.message;
                    this.selectTab('mounts');
                    await this.$nextTick();
                    document.getElementById(field)?.focus();
                    return;
                }
                this.reportFailure(e, this.t('admin_settings_save_failed', 'Failed to save settings.'));
            } finally {
                this.isSavingSettings = false;
                this.restoreFocus();
            }
        },
        async showInvalidField(name) {
            const [tab] = Object.entries(SETTINGS_NUMBER_FIELDS).find(([, fields]) => name in fields) || ['email'];
            this.selectTab(tab);
            await this.$nextTick();
            this.$el.querySelector(`[name="${name}"]`)?.focus();
        },
        async testEmail() {
            if (!this.settings) return;
            const email = await this.promptForEmail();
            if (!email) return;
            this.clearEmailValidation();
            this.isTestingEmail = true;
            try {
                const response = await Api.post('settings/test-email', { email, locale: i18n.locale });
                this.settings.email_delivery_ready = response.email_delivery_ready === true;
                this.settings.email_delivery_verified_at = response.email_delivery_verified_at || null;
                this.settingsOriginal = JSON.parse(JSON.stringify(this.settings));
                this.setEmailValidation(true, this.t('admin_settings_test_email_sent', 'Test email sent successfully.'));
                this.toastSuccess(this.t('admin_settings_test_email_sent_short', 'Test email sent.'));
            } catch (e) {
                if (!e.cancelled) this.setEmailValidation(false, this.t('admin_settings_test_failed_prefix', 'Test failed: ') + e.message);
            } finally {
                this.isTestingEmail = false;
            }
        },
        async validateEmailSettings() {
            if (!this.settings) return;
            this.clearEmailValidation();
            this.isValidatingEmail = true;
            try {
                const res = await Api.post('settings/validate-email', {});
                this.setEmailValidation(true, res.message || this.t('admin_settings_validation_success', 'Validation successful'));
            } catch (e) {
                if (!e.cancelled) this.setEmailValidation(false, this.t('admin_settings_validation_failed_prefix', 'Validation failed: ') + e.message);
            } finally {
                this.isValidatingEmail = false;
            }
        },
        setEmailValidation(ok, message) {
            this.clearEmailValidation();
            this.emailValidation.ok = ok;
            this.emailValidation.message = message;
            // What went wrong stays until the next check.
            if (ok) this.emailValidation.timeoutId = setTimeout(() => {
                this.clearEmailValidation();
            }, 5000);
        },
        clearEmailValidation() {
            if (this.emailValidation.timeoutId) {
                clearTimeout(this.emailValidation.timeoutId);
            }
            this.emailValidation.ok = null;
            this.emailValidation.message = '';
            this.emailValidation.timeoutId = null;
        },
        async promptForEmail() {
            const result = await Swal.fire({
                title: this.t('admin_settings_send_test_email', 'Send test email'),
                input: 'email',
                inputLabel: this.t('admin_settings_recipient_email', 'Recipient email'),
                inputPlaceholder: this.t('admin_settings_recipient_email_placeholder', 'name@example.com'),
                showCancelButton: true,
                confirmButtonText: this.t('admin_settings_send', 'Send'),
                inputValidator: (value) => {
                    if (!value) return this.t('admin_settings_email_required', 'Email is required');
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : this.t('email_recipient_required');
                }
            });
            if (!result.isConfirmed) return null;
            return result.value;
        }
    }
};
