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
const _hoisted_8 = ["onSubmit"]
const _hoisted_9 = ["id", "aria-labelledby"]
const _hoisted_10 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_11 = {
  key: 0,
  class: "alert alert-warning small"
}
const _hoisted_12 = { class: "d-flex flex-wrap align-items-start gap-2" }
const _hoisted_13 = { class: "flex-grow-1" }
const _hoisted_14 = { class: "fw-semibold" }
const _hoisted_15 = { class: "mt-1" }
const _hoisted_16 = ["onClick"]
const _hoisted_17 = {
  key: 1,
  class: "alert alert-success small"
}
const _hoisted_18 = {
  key: 2,
  class: "alert alert-warning small"
}
const _hoisted_19 = ["role"]
const _hoisted_20 = { class: "row g-3" }
const _hoisted_21 = { class: "col-md-4" }
const _hoisted_22 = {
  class: "form-label small fw-bold",
  for: "adminEmailProtocol"
}
const _hoisted_23 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_24 = { value: "smtp" }
const _hoisted_25 = { value: "sendmail" }
const _hoisted_26 = { value: "mail" }
const _hoisted_27 = {
  key: 0,
  class: "col-md-8"
}
const _hoisted_28 = { class: "form-label small fw-bold" }
const _hoisted_29 = { class: "form-control-plaintext small text-break" }
const _hoisted_30 = { class: "form-text" }
const _hoisted_31 = { class: "form-text" }
const _hoisted_32 = {
  key: 4,
  class: "row g-3 mt-1"
}
const _hoisted_33 = { class: "col-md-8" }
const _hoisted_34 = {
  class: "form-label small fw-bold",
  for: "adminSmtpHost"
}
const _hoisted_35 = ["aria-invalid", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_36 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-smtp_host"
}
const _hoisted_37 = { class: "col-md-4" }
const _hoisted_38 = {
  class: "form-label small fw-bold",
  for: "adminSmtpPort"
}
const _hoisted_39 = ["aria-invalid", "onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_40 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-smtp_port"
}
const _hoisted_41 = { class: "col-md-6" }
const _hoisted_42 = {
  class: "form-label small fw-bold",
  for: "adminSmtpUser"
}
const _hoisted_43 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_44 = { class: "col-md-6" }
const _hoisted_45 = {
  class: "form-label small fw-bold",
  for: "adminSmtpPass"
}
const _hoisted_46 = ["onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_47 = { class: "form-text" }
const _hoisted_48 = { class: "col-md-4" }
const _hoisted_49 = {
  class: "form-label small fw-bold",
  for: "adminSmtpCrypto"
}
const _hoisted_50 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_51 = { value: "tls" }
const _hoisted_52 = { value: "ssl" }
const _hoisted_53 = { value: "" }
const _hoisted_54 = { class: "col-md-4" }
const _hoisted_55 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromSmtp"
}
const _hoisted_56 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_57 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-email_from"
}
const _hoisted_58 = { class: "col-md-4" }
const _hoisted_59 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromNameSmtp"
}
const _hoisted_60 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_61 = {
  key: 5,
  class: "row g-3 mt-1"
}
const _hoisted_62 = { class: "col-md-6" }
const _hoisted_63 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromOther"
}
const _hoisted_64 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_65 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-email_from"
}
const _hoisted_66 = { class: "col-md-6" }
const _hoisted_67 = {
  class: "form-label small fw-bold",
  for: "adminEmailFromNameOther"
}
const _hoisted_68 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_69 = ["id", "aria-labelledby"]
const _hoisted_70 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_71 = { class: "row g-3" }
const _hoisted_72 = { class: "col-md-4" }
const _hoisted_73 = {
  class: "form-label small fw-bold",
  for: "adminTransferDefaultExpiry"
}
const _hoisted_74 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_75 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-default_transfer_expiry"
}
const _hoisted_76 = { class: "form-text" }
const _hoisted_77 = { class: "col-md-4" }
const _hoisted_78 = {
  class: "form-label small fw-bold",
  for: "adminTransferMaxExpiry"
}
const _hoisted_79 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_80 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-transfer_max_expiry_days"
}
const _hoisted_81 = { class: "form-text" }
const _hoisted_82 = { class: "col-md-12" }
const _hoisted_83 = { class: "form-check form-switch" }
const _hoisted_84 = ["onUpdate:modelValue"]
const _hoisted_85 = {
  class: "form-check-label small fw-bold",
  for: "adminTransferNotifyDownload"
}
const _hoisted_86 = {
  class: "form-text",
  id: "adminTransferNotifyDownloadHint"
}
const _hoisted_87 = ["id", "aria-labelledby"]
const _hoisted_88 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_89 = { class: "row g-3" }
const _hoisted_90 = { class: "col-md-4" }
const _hoisted_91 = {
  class: "form-label small fw-bold",
  for: "adminShareDefaultExpiry"
}
const _hoisted_92 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_93 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_default_expiry_days"
}
const _hoisted_94 = { class: "form-text" }
const _hoisted_95 = { class: "col-md-4" }
const _hoisted_96 = {
  class: "form-label small fw-bold",
  for: "adminShareMaxExpiry"
}
const _hoisted_97 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_98 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_max_expiry_days"
}
const _hoisted_99 = { class: "form-text" }
const _hoisted_100 = { class: "col-md-4 d-flex align-items-end" }
const _hoisted_101 = { class: "form-check form-switch mb-1" }
const _hoisted_102 = ["onUpdate:modelValue"]
const _hoisted_103 = {
  class: "form-check-label small fw-bold",
  for: "adminShareRequireExpiry"
}
const _hoisted_104 = { class: "col-md-6 d-flex align-items-end" }
const _hoisted_105 = { class: "form-check form-switch mb-1" }
const _hoisted_106 = ["onUpdate:modelValue"]
const _hoisted_107 = {
  class: "form-check-label small fw-bold",
  for: "adminShareRequirePassword"
}
const _hoisted_108 = { class: "col-md-6" }
const _hoisted_109 = { class: "form-check form-switch mb-1" }
const _hoisted_110 = ["onUpdate:modelValue"]
const _hoisted_111 = {
  class: "form-check-label small fw-bold",
  for: "adminShareShowCreator"
}
const _hoisted_112 = {
  class: "form-text",
  id: "adminShareShowCreatorHelp"
}
const _hoisted_113 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_114 = { class: "row g-3" }
const _hoisted_115 = { class: "col-md-6 d-flex align-items-end" }
const _hoisted_116 = { class: "form-check form-switch mb-1" }
const _hoisted_117 = ["onUpdate:modelValue"]
const _hoisted_118 = {
  class: "form-check-label small fw-bold",
  for: "adminAllowUploadMode"
}
const _hoisted_119 = { class: "col-md-6" }
const _hoisted_120 = { class: "form-text" }
const _hoisted_121 = { class: "col-md-6" }
const _hoisted_122 = {
  class: "form-label small fw-bold",
  for: "adminShareAllowedExtensions"
}
const _hoisted_123 = ["aria-label", "onUpdate:modelValue", "placeholder"]
const _hoisted_124 = { class: "form-text" }
const _hoisted_125 = { class: "col-md-3" }
const _hoisted_126 = {
  class: "form-label small fw-bold",
  for: "adminShareQuotaMb"
}
const _hoisted_127 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_128 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_upload_quota_mb"
}
const _hoisted_129 = { class: "form-text" }
const _hoisted_130 = { class: "col-md-3" }
const _hoisted_131 = {
  class: "form-label small fw-bold",
  for: "adminShareMaxFiles"
}
const _hoisted_132 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_133 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-share_upload_max_files"
}
const _hoisted_134 = { class: "form-text" }
const _hoisted_135 = ["id", "aria-labelledby"]
const _hoisted_136 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_137 = { class: "row g-3" }
const _hoisted_138 = { class: "col-md-4" }
const _hoisted_139 = {
  class: "form-label small fw-bold",
  for: "adminUploadMaxFileMb"
}
const _hoisted_140 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_141 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-upload_max_file_mb"
}
const _hoisted_142 = { class: "form-text" }
const _hoisted_143 = { class: "col-md-4" }
const _hoisted_144 = {
  class: "form-label small fw-bold",
  for: "adminQuotaPerUserMb"
}
const _hoisted_145 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_146 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-quota_per_user_mb"
}
const _hoisted_147 = { class: "form-text" }
const _hoisted_148 = {
  key: 0,
  class: "alert alert-warning small mt-2 mb-0"
}
const _hoisted_149 = ["id", "aria-labelledby"]
const _hoisted_150 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_151 = { class: "row g-3" }
const _hoisted_152 = { class: "col-md-6" }
const _hoisted_153 = {
  class: "form-label small fw-bold",
  for: "adminMountAllowlist"
}
const _hoisted_154 = ["onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_155 = { class: "form-text" }
const _hoisted_156 = { class: "col-md-6" }
const _hoisted_157 = { class: "form-check form-switch mb-2" }
const _hoisted_158 = ["onUpdate:modelValue"]
const _hoisted_159 = {
  class: "form-check-label small fw-bold",
  for: "remoteLoginEnabled"
}
const _hoisted_160 = {
  class: "form-label small fw-bold",
  for: "adminRemoteEndpointAllowlist"
}
const _hoisted_161 = ["onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_162 = { class: "form-text" }
const _hoisted_163 = ["id", "aria-labelledby"]
const _hoisted_164 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_165 = { class: "row g-3" }
const _hoisted_166 = { class: "col-md-6" }
const _hoisted_167 = {
  class: "form-label small fw-bold",
  for: "adminLogRetention"
}
const _hoisted_168 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_169 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-log_retention_count"
}
const _hoisted_170 = { class: "form-text" }
const _hoisted_171 = ["id", "aria-labelledby"]
const _hoisted_172 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_173 = { class: "row g-3" }
const _hoisted_174 = { class: "col-md-4" }
const _hoisted_175 = {
  class: "form-label small fw-bold",
  for: "adminSessionIdleTimeout"
}
const _hoisted_176 = ["aria-invalid", "onUpdate:modelValue", "aria-label"]
const _hoisted_177 = {
  key: 0,
  class: "invalid-feedback",
  id: "settingsError-session_idle_timeout_minutes"
}
const _hoisted_178 = { class: "form-text" }
const _hoisted_179 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_180 = { class: "row g-3" }
const _hoisted_181 = { class: "col-md-12" }
const _hoisted_182 = { class: "form-check form-switch mb-0" }
const _hoisted_183 = ["onUpdate:modelValue"]
const _hoisted_184 = {
  class: "form-check-label small fw-bold",
  for: "adminDavEnabled"
}
const _hoisted_185 = { class: "form-text mt-1" }
const _hoisted_186 = { class: "mt-4 pt-3 border-top admin-settings-savebar" }
const _hoisted_187 = { class: "d-flex flex-wrap align-items-center justify-content-end gap-2" }
const _hoisted_188 = {
  key: 0,
  class: "text-warning-emphasis small me-auto",
  role: "status"
}
const _hoisted_189 = ["onClick", "disabled"]
const _hoisted_190 = ["onClick", "disabled"]
const _hoisted_191 = ["disabled"]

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
                    _createElementVNode("h2", _hoisted_10, _toDisplayString(t('admin_settings_email_heading', 'Email Configuration')), 1 /* TEXT */),
                    emailProtocolUnavailable
                      ? (_openBlock(), _createElementBlock("div", _hoisted_11, [
                          _createElementVNode("div", _hoisted_12, [
                            _cache[0] || (_cache[0] = _createElementVNode("i", {
                              class: "ri-alert-line mt-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("div", _hoisted_13, [
                              _createElementVNode("div", _hoisted_14, _toDisplayString(t('admin_settings_sendmail_unavailable_title', 'Sendmail is not available on this server.')), 1 /* TEXT */),
                              _createElementVNode("div", null, _toDisplayString(t(settings.email_delivery_reason)), 1 /* TEXT */),
                              _createElementVNode("div", _hoisted_15, _toDisplayString(t('admin_settings_sendmail_unavailable_hint', 'Switch to SMTP to configure outbound mail, or contact the server operator.')), 1 /* TEXT */)
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-sm btn-outline-primary",
                              onClick: useSmtpInstead
                            }, _toDisplayString(t('admin_settings_use_smtp', 'Switch to SMTP')), 9 /* TEXT, PROPS */, _hoisted_16)
                          ])
                        ]))
                      : (settings.email_delivery_ready)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_17, _toDisplayString(t('admin_settings_email_ready', 'Email delivery is ready for file transfers.')), 1 /* TEXT */))
                        : (_openBlock(), _createElementBlock("div", _hoisted_18, _toDisplayString(settingsDirty ? t('admin_settings_email_save_first', 'Save the email settings, then send a test email before sending files.') : t('admin_settings_email_test_required', 'Send a successful test email before sending files.')), 1 /* TEXT */)),
                    (emailValidation.message)
                      ? (_openBlock(), _createElementBlock("div", {
                          key: 3,
                          class: _normalizeClass(["alert small", emailValidation.ok ? 'alert-success' : 'alert-danger']),
                          role: emailValidation.ok ? 'status' : 'alert'
                        }, _toDisplayString(emailValidation.message), 11 /* TEXT, CLASS, PROPS */, _hoisted_19))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_20, [
                      _createElementVNode("div", _hoisted_21, [
                        _createElementVNode("label", _hoisted_22, _toDisplayString(t('admin_settings_email_protocol', 'Protocol')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          id: "adminEmailProtocol",
                          name: "email_protocol",
                          class: "form-select form-select-sm",
                          "onUpdate:modelValue": $event => ((settings.email_protocol) = $event),
                          "aria-label": t('admin_settings_email_protocol', 'Protocol')
                        }, [
                          _createElementVNode("option", _hoisted_24, _toDisplayString(t('admin_settings_email_protocol_smtp', 'SMTP')), 1 /* TEXT */),
                          _createElementVNode("option", _hoisted_25, _toDisplayString(t('admin_settings_email_protocol_sendmail', 'Sendmail')), 1 /* TEXT */),
                          _createElementVNode("option", _hoisted_26, _toDisplayString(t('admin_settings_email_protocol_mail', 'PHP mail()')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_23), [
                          [_vModelSelect, settings.email_protocol]
                        ])
                      ]),
                      (settings.email_protocol === 'sendmail')
                        ? (_openBlock(), _createElementBlock("div", _hoisted_27, [
                            _createElementVNode("div", _hoisted_28, _toDisplayString(t('admin_settings_email_sendmail_path', 'Sendmail Path')), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_29, _toDisplayString(settings.sendmail_path), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_30, _toDisplayString(t('admin_settings_sendmail_managed', 'The server operator configures this program. It cannot be changed here.')), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_31, _toDisplayString(t('admin_settings_sendmail_switch_hint', 'Use SMTP if you control a mail server; otherwise ask the server operator to enable a trusted Sendmail binary.')), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (settings.email_protocol === 'smtp')
                      ? (_openBlock(), _createElementBlock("div", _hoisted_32, [
                          _createElementVNode("div", _hoisted_33, [
                            _createElementVNode("label", _hoisted_34, _toDisplayString(t('admin_settings_email_smtp_host', 'SMTP Host')), 1 /* TEXT */),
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
                            }, null, 10 /* CLASS, PROPS */, _hoisted_35), [
                              [_vModelText, settings.smtp_host]
                            ]),
                            (fieldErrors.smtp_host)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_36, _toDisplayString(fieldErrors.smtp_host), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_37, [
                            _createElementVNode("label", _hoisted_38, _toDisplayString(t('admin_settings_email_port', 'Port')), 1 /* TEXT */),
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
                            }, null, 10 /* CLASS, PROPS */, _hoisted_39), [
                              [
                                _vModelText,
                                settings.smtp_port,
                                void 0,
                                { number: true }
                              ]
                            ]),
                            (fieldErrors.smtp_port)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_40, _toDisplayString(fieldErrors.smtp_port), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_41, [
                            _createElementVNode("label", _hoisted_42, _toDisplayString(t('admin_settings_email_username', 'Username')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpUser",
                              name: "smtp_user",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_user) = $event),
                              "aria-label": t('admin_settings_email_username', 'Username'),
                              autocomplete: "username"
                            }, null, 8 /* PROPS */, _hoisted_43), [
                              [_vModelText, settings.smtp_user]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_44, [
                            _createElementVNode("label", _hoisted_45, _toDisplayString(t('admin_settings_email_password', 'Password')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminSmtpPass",
                              name: "smtp_pass",
                              type: "password",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_pass) = $event),
                              "aria-label": t('admin_settings_email_password', 'Password'),
                              placeholder: t('admin_settings_email_password_placeholder', '********'),
                              autocomplete: "new-password"
                            }, null, 8 /* PROPS */, _hoisted_46), [
                              [_vModelText, settings.smtp_pass]
                            ]),
                            _createElementVNode("div", _hoisted_47, _toDisplayString(t('admin_settings_email_password_hint', 'Leave masked to keep the existing password.')), 1 /* TEXT */)
                          ]),
                          _createElementVNode("div", _hoisted_48, [
                            _createElementVNode("label", _hoisted_49, _toDisplayString(t('admin_settings_email_encryption', 'Encryption')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("select", {
                              id: "adminSmtpCrypto",
                              name: "smtp_crypto",
                              class: "form-select form-select-sm",
                              "onUpdate:modelValue": $event => ((settings.smtp_crypto) = $event),
                              "aria-label": t('admin_settings_email_encryption', 'Encryption')
                            }, [
                              _createElementVNode("option", _hoisted_51, _toDisplayString(t('admin_settings_email_encryption_tls', 'TLS')), 1 /* TEXT */),
                              _createElementVNode("option", _hoisted_52, _toDisplayString(t('admin_settings_email_encryption_ssl', 'SSL')), 1 /* TEXT */),
                              _createElementVNode("option", _hoisted_53, _toDisplayString(t('admin_settings_email_encryption_none', 'None')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_50), [
                              [_vModelSelect, settings.smtp_crypto]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_54, [
                            _createElementVNode("label", _hoisted_55, _toDisplayString(t('admin_settings_email_from_email', 'From Email')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromSmtp",
                              name: "email_from",
                              type: "email",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.email_from }]),
                              "aria-invalid": fieldErrors.email_from ? 'true' : null,
                              "aria-describedby": "settingsError-email_from",
                              "onUpdate:modelValue": $event => ((settings.email_from) = $event),
                              "aria-label": t('admin_settings_email_from_email', 'From Email')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_56), [
                              [_vModelText, settings.email_from]
                            ]),
                            (fieldErrors.email_from)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_57, _toDisplayString(fieldErrors.email_from), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_58, [
                            _createElementVNode("label", _hoisted_59, _toDisplayString(t('admin_settings_email_from_name', 'From Name')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromNameSmtp",
                              name: "email_from_name",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.email_from_name) = $event),
                              "aria-label": t('admin_settings_email_from_name', 'From Name')
                            }, null, 8 /* PROPS */, _hoisted_60), [
                              [_vModelText, settings.email_from_name]
                            ])
                          ])
                        ]))
                      : _createCommentVNode("v-if", true),
                    (settings.email_protocol !== 'smtp')
                      ? (_openBlock(), _createElementBlock("div", _hoisted_61, [
                          _createElementVNode("div", _hoisted_62, [
                            _createElementVNode("label", _hoisted_63, _toDisplayString(t('admin_settings_email_from_email', 'From Email')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromOther",
                              name: "email_from",
                              type: "email",
                              class: _normalizeClass(["form-control form-control-sm", { 'is-invalid': fieldErrors.email_from }]),
                              "aria-invalid": fieldErrors.email_from ? 'true' : null,
                              "aria-describedby": "settingsError-email_from",
                              "onUpdate:modelValue": $event => ((settings.email_from) = $event),
                              "aria-label": t('admin_settings_email_from_email', 'From Email')
                            }, null, 10 /* CLASS, PROPS */, _hoisted_64), [
                              [_vModelText, settings.email_from]
                            ]),
                            (fieldErrors.email_from)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_65, _toDisplayString(fieldErrors.email_from), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_66, [
                            _createElementVNode("label", _hoisted_67, _toDisplayString(t('admin_settings_email_from_name', 'From Name')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "adminEmailFromNameOther",
                              name: "email_from_name",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((settings.email_from_name) = $event),
                              "aria-label": t('admin_settings_email_from_name', 'From Name')
                            }, null, 8 /* PROPS */, _hoisted_68), [
                              [_vModelText, settings.email_from_name]
                            ])
                          ])
                        ]))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_9))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'transfers')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 1,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-transfers',
                    "aria-labelledby": 'adminSettingsTab-transfers',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_70, _toDisplayString(t('admin_settings_transfers_heading', 'Transfers')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_71, [
                      _createElementVNode("div", _hoisted_72, [
                        _createElementVNode("label", _hoisted_73, _toDisplayString(t('admin_settings_transfers_default_expiry', 'Default Expiry (Days)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_74), [
                          [
                            _vModelText,
                            settings.default_transfer_expiry,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.default_transfer_expiry)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_75, _toDisplayString(fieldErrors.default_transfer_expiry), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_76, _toDisplayString(t('admin_settings_transfers_default_expiry_hint', 'Used when no expiry is provided.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_77, [
                        _createElementVNode("label", _hoisted_78, _toDisplayString(t('admin_settings_transfers_max_expiry', 'Max Expiry (Days)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_79), [
                          [
                            _vModelText,
                            settings.transfer_max_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.transfer_max_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_80, _toDisplayString(fieldErrors.transfer_max_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_81, _toDisplayString(t('admin_settings_transfers_max_expiry_hint', 'Upper bound for all transfers.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_82, [
                        _createElementVNode("div", _hoisted_83, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminTransferNotifyDownload",
                            "onUpdate:modelValue": $event => ((settings.transfer_default_notify_download) = $event),
                            "aria-describedby": "adminTransferNotifyDownloadHint"
                          }, null, 8 /* PROPS */, _hoisted_84), [
                            [_vModelCheckbox, settings.transfer_default_notify_download]
                          ]),
                          _createElementVNode("label", _hoisted_85, _toDisplayString(t('admin_settings_transfers_notify_download')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_86, _toDisplayString(t('admin_settings_transfers_notify_download_hint')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_69))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'sharing')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 2,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-sharing',
                    "aria-labelledby": 'adminSettingsTab-sharing',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_88, _toDisplayString(t('admin_settings_sharing_heading', 'Share Links')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_89, [
                      _createElementVNode("div", _hoisted_90, [
                        _createElementVNode("label", _hoisted_91, _toDisplayString(t('admin_settings_sharing_default_expiry', 'Default Expiry (Days)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_92), [
                          [
                            _vModelText,
                            settings.share_default_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_default_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_93, _toDisplayString(fieldErrors.share_default_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_94, _toDisplayString(t('admin_settings_sharing_default_expiry_hint', 'Preselected for new links.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_95, [
                        _createElementVNode("label", _hoisted_96, _toDisplayString(t('admin_settings_sharing_max_expiry', 'Max Expiry (Days)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_97), [
                          [
                            _vModelText,
                            settings.share_max_expiry_days,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_max_expiry_days)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_98, _toDisplayString(fieldErrors.share_max_expiry_days), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_99, _toDisplayString(t('admin_settings_sharing_max_expiry_hint', 'Applies to links with an expiry date. Turn on "Require Expiry" to rule out links without one.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_100, [
                        _createElementVNode("div", _hoisted_101, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareRequireExpiry",
                            "onUpdate:modelValue": $event => ((settings.share_require_expiry) = $event)
                          }, null, 8 /* PROPS */, _hoisted_102), [
                            [_vModelCheckbox, settings.share_require_expiry]
                          ]),
                          _createElementVNode("label", _hoisted_103, _toDisplayString(t('admin_settings_sharing_require_expiry', 'Require Expiry')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_104, [
                        _createElementVNode("div", _hoisted_105, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareRequirePassword",
                            "onUpdate:modelValue": $event => ((settings.share_require_password) = $event)
                          }, null, 8 /* PROPS */, _hoisted_106), [
                            [_vModelCheckbox, settings.share_require_password]
                          ]),
                          _createElementVNode("label", _hoisted_107, _toDisplayString(t('admin_settings_sharing_require_password', 'Require Password')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_108, [
                        _createElementVNode("div", _hoisted_109, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminShareShowCreator",
                            "onUpdate:modelValue": $event => ((settings.share_show_creator) = $event),
                            "aria-describedby": "adminShareShowCreatorHelp"
                          }, null, 8 /* PROPS */, _hoisted_110), [
                            [_vModelCheckbox, settings.share_show_creator]
                          ]),
                          _createElementVNode("label", _hoisted_111, _toDisplayString(t('admin_settings_share_show_creator')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_112, _toDisplayString(t('admin_settings_share_show_creator_help')), 1 /* TEXT */)
                        ])
                      ])
                    ]),
                    _createElementVNode("h2", _hoisted_113, _toDisplayString(t('admin_settings_sharing_upload_heading', 'Upload-Mode Policy')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_114, [
                      _createElementVNode("div", _hoisted_115, [
                        _createElementVNode("div", _hoisted_116, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminAllowUploadMode",
                            "onUpdate:modelValue": $event => ((settings.allow_public_uploads) = $event)
                          }, null, 8 /* PROPS */, _hoisted_117), [
                            [_vModelCheckbox, settings.allow_public_uploads]
                          ]),
                          _createElementVNode("label", _hoisted_118, _toDisplayString(t('admin_settings_sharing_allow_upload_mode', 'Allow upload-mode shares')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_119, [
                        _createElementVNode("div", _hoisted_120, _toDisplayString(t('admin_settings_sharing_allow_upload_mode_hint', 'Upload-mode shares are folder-only and block downloads.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_121, [
                        _createElementVNode("label", _hoisted_122, _toDisplayString(t('admin_settings_sharing_allowed_types', 'Allowed File Extensions')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminShareAllowedExtensions",
                          name: "share_upload_allowed_extensions_text",
                          class: "form-control form-control-sm",
                          "aria-label": t('admin_settings_sharing_allowed_types', 'Allowed File Extensions'),
                          rows: "3",
                          "onUpdate:modelValue": $event => ((settings.share_upload_allowed_extensions_text) = $event),
                          placeholder: t('admin_settings_sharing_allowed_types_placeholder', 'pdf\\njpg\\npng')
                        }, null, 8 /* PROPS */, _hoisted_123), [
                          [_vModelText, settings.share_upload_allowed_extensions_text]
                        ]),
                        _createElementVNode("div", _hoisted_124, _toDisplayString(t('admin_settings_sharing_allowed_types_hint', 'Leave empty to allow all types. One extension per line, without dots.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_125, [
                        _createElementVNode("label", _hoisted_126, _toDisplayString(t('admin_settings_sharing_quota_mb', 'Total Quota (MB)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_127), [
                          [
                            _vModelText,
                            settings.share_upload_quota_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_upload_quota_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_128, _toDisplayString(fieldErrors.share_upload_quota_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_129, _toDisplayString(t('admin_settings_sharing_quota_mb_hint', '0 disables the quota.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_130, [
                        _createElementVNode("label", _hoisted_131, _toDisplayString(t('admin_settings_sharing_max_files', 'Max Files')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_132), [
                          [
                            _vModelText,
                            settings.share_upload_max_files,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.share_upload_max_files)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_133, _toDisplayString(fieldErrors.share_upload_max_files), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_134, _toDisplayString(t('admin_settings_sharing_max_files_hint', '0 disables the file-count limit.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_87))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'governance')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 3,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-governance',
                    "aria-labelledby": 'adminSettingsTab-governance',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_136, _toDisplayString(t('admin_settings_governance_heading', 'Uploads & Quotas')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_137, [
                      _createElementVNode("div", _hoisted_138, [
                        _createElementVNode("label", _hoisted_139, _toDisplayString(t('admin_settings_governance_max_upload', 'Max Upload Size (MB)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_140), [
                          [
                            _vModelText,
                            settings.upload_max_file_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.upload_max_file_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_141, _toDisplayString(fieldErrors.upload_max_file_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_142, _toDisplayString(t('admin_settings_governance_max_upload_hint', '0 disables the limit. Applies to single and chunked uploads.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_143, [
                        _createElementVNode("label", _hoisted_144, _toDisplayString(t('admin_settings_governance_quota', 'Per-User Quota (MB)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_145), [
                          [
                            _vModelText,
                            settings.quota_per_user_mb,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.quota_per_user_mb)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_146, _toDisplayString(fieldErrors.quota_per_user_mb), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_147, _toDisplayString(t('admin_settings_governance_quota_hint', '0 disables the quota. Applies to the user home directory.')), 1 /* TEXT */)
                      ]),
                      phpUploadLimitWarning
                        ? (_openBlock(), _createElementBlock("div", _hoisted_148, [
                            _cache[1] || (_cache[1] = _createElementVNode("i", {
                              class: "ri-alert-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(phpUploadLimitWarning), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true)
                    ])
                  ], 8 /* PROPS */, _hoisted_135))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'mounts')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 4,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-mounts',
                    "aria-labelledby": 'adminSettingsTab-mounts',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_150, _toDisplayString(t('admin_settings_mounts_heading', 'External Mounts')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_151, [
                      _createElementVNode("div", _hoisted_152, [
                        _createElementVNode("label", _hoisted_153, _toDisplayString(t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminMountAllowlist",
                          name: "mount_root_allowlist_text",
                          class: "form-control form-control-sm",
                          rows: "4",
                          "onUpdate:modelValue": $event => ((settings.mount_root_allowlist_text) = $event),
                          "aria-label": t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)'),
                          placeholder: t('admin_settings_mounts_allowlist_placeholder', '/srv/data\\n/mnt/storage')
                        }, null, 8 /* PROPS */, _hoisted_154), [
                          [_vModelText, settings.mount_root_allowlist_text]
                        ]),
                        _createElementVNode("div", _hoisted_155, _toDisplayString(t('admin_settings_mounts_allowlist_hint', 'Only paths under these roots can be mounted. Leave empty to disable external mounts.')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_156, [
                        _createElementVNode("div", _hoisted_157, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "remoteLoginEnabled",
                            "onUpdate:modelValue": $event => ((settings.remote_login_enabled) = $event)
                          }, null, 8 /* PROPS */, _hoisted_158), [
                            [_vModelCheckbox, settings.remote_login_enabled]
                          ]),
                          _createElementVNode("label", _hoisted_159, _toDisplayString(t('admin_settings_remote_login_enabled', 'Enable direct remote login')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("label", _hoisted_160, _toDisplayString(t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          id: "adminRemoteEndpointAllowlist",
                          name: "remote_endpoint_allowlist_text",
                          class: "form-control form-control-sm",
                          rows: "4",
                          "onUpdate:modelValue": $event => ((settings.remote_endpoint_allowlist_text) = $event),
                          "aria-label": t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)'),
                          placeholder: t('admin_settings_remote_endpoint_allowlist_placeholder', 'sftp://files.example.com:22\\nftps://ftp.example.com:990')
                        }, null, 8 /* PROPS */, _hoisted_161), [
                          [_vModelText, settings.remote_endpoint_allowlist_text]
                        ]),
                        _createElementVNode("div", _hoisted_162, _toDisplayString(t('admin_settings_remote_endpoint_allowlist_hint', 'Use protocol://hostname:port. Empty means deny all remote connections; wildcards and open networks are not accepted.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_149))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'logging')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 5,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-logging',
                    "aria-labelledby": 'adminSettingsTab-logging',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_164, _toDisplayString(t('admin_settings_logging_heading', 'Audit Logging')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_165, [
                      _createElementVNode("div", _hoisted_166, [
                        _createElementVNode("label", _hoisted_167, _toDisplayString(t('admin_settings_logging_retention', 'Retention Count')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_168), [
                          [
                            _vModelText,
                            settings.log_retention_count,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.log_retention_count)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_169, _toDisplayString(fieldErrors.log_retention_count), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_170, _toDisplayString(t('admin_settings_logging_retention_hint', 'How many recent audit log entries to keep (100-20000).')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_163))
                : _createCommentVNode("v-if", true),
              (settingsTab === 'security')
                ? (_openBlock(), _createElementBlock("div", {
                    key: 6,
                    role: "tabpanel",
                    id: 'adminSettingsPanel-security',
                    "aria-labelledby": 'adminSettingsTab-security',
                    tabindex: "0"
                  }, [
                    _createElementVNode("h2", _hoisted_172, _toDisplayString(t('admin_settings_security_heading', 'Session Security')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_173, [
                      _createElementVNode("div", _hoisted_174, [
                        _createElementVNode("label", _hoisted_175, _toDisplayString(t('admin_settings_security_idle_timeout', 'Idle Timeout (Minutes)')), 1 /* TEXT */),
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
                        }, null, 10 /* CLASS, PROPS */, _hoisted_176), [
                          [
                            _vModelText,
                            settings.session_idle_timeout_minutes,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        (fieldErrors.session_idle_timeout_minutes)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_177, _toDisplayString(fieldErrors.session_idle_timeout_minutes), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_178, _toDisplayString(t('admin_settings_security_idle_timeout_hint', '0 disables idle timeout. Applies to API and UI sessions.')), 1 /* TEXT */)
                      ])
                    ]),
                    _createElementVNode("h2", _hoisted_179, _toDisplayString(t('admin_settings_dav_heading', 'WebDAV')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_180, [
                      _createElementVNode("div", _hoisted_181, [
                        _createElementVNode("div", _hoisted_182, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "adminDavEnabled",
                            "onUpdate:modelValue": $event => ((settings.webdav_enabled) = $event)
                          }, null, 8 /* PROPS */, _hoisted_183), [
                            [_vModelCheckbox, settings.webdav_enabled]
                          ]),
                          _createElementVNode("label", _hoisted_184, _toDisplayString(t('admin_settings_dav_enabled', 'Enable WebDAV')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_185, _toDisplayString(t('admin_settings_dav_enabled_hint', 'Allow users to access files via WebDAV.')), 1 /* TEXT */)
                      ])
                    ])
                  ], 8 /* PROPS */, _hoisted_171))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_186, [
                _createElementVNode("div", _hoisted_187, [
                  settingsDirty
                    ? (_openBlock(), _createElementBlock("div", _hoisted_188, _toDisplayString(t('admin_settings_unsaved', 'You have unsaved settings changes.')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  (settingsTab === 'email')
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        type: "button",
                        class: "btn btn-outline-secondary btn-sm",
                        onClick: validateEmailSettings,
                        disabled: !settings || settingsDirty || emailProtocolUnavailable || isValidatingEmail
                      }, _toDisplayString(isValidatingEmail ? t('admin_settings_validating', 'Validating…') : t('admin_settings_validate', 'Validate')), 9 /* TEXT, PROPS */, _hoisted_189))
                    : _createCommentVNode("v-if", true),
                  (settingsTab === 'email')
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        class: "btn btn-outline-secondary btn-sm",
                        onClick: testEmail,
                        disabled: !settings || settingsDirty || emailProtocolUnavailable || isTestingEmail
                      }, _toDisplayString(isTestingEmail ? t('admin_settings_sending', 'Sending…') : t('admin_settings_send_test_email', 'Send Test Email')), 9 /* TEXT, PROPS */, _hoisted_190))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: !settingsDirty || isSavingSettings
                  }, _toDisplayString(isSavingSettings ? t('admin_settings_saving', 'Saving…') : t('admin_settings_save', 'Save Settings')), 9 /* TEXT, PROPS */, _hoisted_191)
                ])
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_8)
          ]))
    ]))
  }
}
})(Vue),
    data() {
        return {
            settings: null,
            settingsOriginal: null,
            systemInfo: null,
            settingsTab: this.initialTab || 'email',
            emailValidation: { ok: null, message: '', timeoutId: null },
            error: null,
            isSavingSettings: false,
            isValidatingEmail: false,
            isTestingEmail: false
        };
    },
    computed: {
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
            if (!this.settings || !this.systemInfo) return '';
            const configured = Number(this.settings.upload_max_file_mb) || 0;
            const phpBytes = this.parseIniSize(this.systemInfo.upload_max_filesize);
            if (configured > 0 && phpBytes > 0 && phpBytes < configured * 1024 * 1024) {
                return this.t('upload_php_limit_warning', 'The server accepts at most {php} per request.', {
                    php: this.systemInfo.upload_max_filesize,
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
        parseIniSize(value) {
            const match = String(value || '').trim().match(/^(\d+(?:\.\d+)?)\s*([kmgt]?)b?$/i);
            if (!match) return 0;
            const multipliers = { '': 1, k: 1024, m: 1024 * 1024, g: 1024 * 1024 * 1024, t: 1024 * 1024 * 1024 * 1024 };
            return Math.round(Number(match[1]) * (multipliers[match[2].toLowerCase()] || 1));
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
                this.systemInfo = await Api.get('system').catch(() => null);
            } catch (e) {
                this.error = e.message;
            }
        },
        editableSettings() {
            const fields = ['email_protocol', 'smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'smtp_crypto',
                'email_from', 'email_from_name', 'default_transfer_expiry', 'transfer_max_expiry_days',
                'transfer_default_notify_download', 'log_retention_count', 'session_idle_timeout_minutes',
                'share_default_expiry_days', 'share_require_expiry', 'share_max_expiry_days', 'share_require_password', 'share_show_creator',
                'upload_max_file_mb', 'share_upload_allowed_extensions_text', 'share_upload_quota_mb',
                'share_upload_max_files', 'quota_per_user_mb', 'allow_public_uploads', 'webdav_enabled',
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
                const response = await Api.post('settings', this.editableSettings());
                if (typeof response.email_delivery_ready === 'boolean') {
                    this.settings.email_delivery_ready = response.email_delivery_ready;
                }
                if (Object.prototype.hasOwnProperty.call(response, 'email_delivery_verified_at')) {
                    this.settings.email_delivery_verified_at = response.email_delivery_verified_at;
                }
                this.settingsOriginal = JSON.parse(JSON.stringify(this.settings));
                this.toastSuccess(this.t('admin_settings_saved', 'Settings saved.'));
            } catch (e) {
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
                    return null;
                }
            });
            if (!result.isConfirmed) return null;
            return result.value;
        }
    }
};
