const UserProfile = {
    emits: ['logout'],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "userProfileModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "userProfileModalTitle",
  "aria-modal": "true",
  role: "dialog"
}
const _hoisted_2 = { class: "modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "userProfileModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = { class: "modal-body" }
const _hoisted_8 = {
  key: 0,
  class: "alert alert-warning d-flex align-items-start",
  role: "alert"
}
const _hoisted_9 = { class: "small" }
const _hoisted_10 = ["onClick"]
const _hoisted_11 = {
  key: 1,
  class: "nav nav-tabs profile-tabs mb-3",
  role: "tablist"
}
const _hoisted_12 = {
  class: "nav-item",
  role: "presentation"
}
const _hoisted_13 = ["aria-selected", "onClick"]
const _hoisted_14 = {
  class: "nav-item",
  role: "presentation"
}
const _hoisted_15 = ["aria-selected", "onClick"]
const _hoisted_16 = {
  key: 0,
  class: "nav-item",
  role: "presentation"
}
const _hoisted_17 = ["aria-selected", "onClick"]
const _hoisted_18 = {
  role: "tabpanel",
  id: "profile-panel-general",
  "aria-labelledby": "profile-tab-general",
  tabindex: "0"
}
const _hoisted_19 = {
  key: 0,
  class: "text-center py-4"
}
const _hoisted_20 = ["aria-label"]
const _hoisted_21 = {
  key: 1,
  class: "row"
}
const _hoisted_22 = {
  class: "col-sm-3 col-form-label fw-bold",
  for: "profile-username"
}
const _hoisted_23 = { class: "col-sm-9" }
const _hoisted_24 = ["value"]
const _hoisted_25 = {
  class: "col-sm-3 col-form-label fw-bold",
  for: "profile-role"
}
const _hoisted_26 = { class: "col-sm-9" }
const _hoisted_27 = ["value"]
const _hoisted_28 = {
  class: "col-sm-3 col-form-label fw-bold",
  for: "profile-home-dir"
}
const _hoisted_29 = { class: "col-sm-9" }
const _hoisted_30 = ["value"]
const _hoisted_31 = ["onSubmit"]
const _hoisted_32 = { class: "h6 mb-2" }
const _hoisted_33 = {
  class: "small text-muted mb-2",
  id: "profile-email-hint"
}
const _hoisted_34 = { class: "row g-2 align-items-center" }
const _hoisted_35 = {
  class: "col-sm-3 col-form-label fw-bold",
  for: "profile-email"
}
const _hoisted_36 = { class: "col-sm-9" }
const _hoisted_37 = { class: "input-group input-group-sm" }
const _hoisted_38 = ["aria-invalid", "onUpdate:modelValue", "onInput"]
const _hoisted_39 = ["disabled"]
const _hoisted_40 = { class: "mt-4 pt-3 border-top" }
const _hoisted_41 = { class: "h6 mb-2" }
const _hoisted_42 = { class: "small text-muted mb-2" }
const _hoisted_43 = { class: "row g-2 align-items-center" }
const _hoisted_44 = {
  class: "col-sm-3 col-form-label fw-bold",
  for: "profile-language-select"
}
const _hoisted_45 = { class: "col-sm-9" }
const _hoisted_46 = ["onUpdate:modelValue", "onChange"]
const _hoisted_47 = ["value"]
const _hoisted_48 = { class: "mt-4 pt-3 border-top" }
const _hoisted_49 = { class: "h6 mb-3" }
const _hoisted_50 = {
  key: 0,
  class: "mb-2"
}
const _hoisted_51 = { class: "small fw-bold d-block text-success" }
const _hoisted_52 = {
  key: 1,
  class: "mb-2"
}
const _hoisted_53 = { class: "small fw-bold d-block text-danger" }
const _hoisted_54 = { key: 2 }
const _hoisted_55 = { class: "small fw-bold d-block text-secondary" }
const _hoisted_56 = {
  role: "tabpanel",
  id: "profile-panel-security",
  "aria-labelledby": "profile-tab-security",
  tabindex: "0"
}
const _hoisted_57 = {
  key: 0,
  class: "text-muted",
  role: "status"
}
const _hoisted_58 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_59 = ["onSubmit"]
const _hoisted_60 = ["value"]
const _hoisted_61 = { class: "mb-3 row" }
const _hoisted_62 = {
  class: "col-sm-3 col-form-label",
  for: "profile-current-password"
}
const _hoisted_63 = { class: "col-sm-9" }
const _hoisted_64 = { class: "input-group" }
const _hoisted_65 = ["type", "onUpdate:modelValue", "placeholder"]
const _hoisted_66 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_67 = { class: "mb-3 row" }
const _hoisted_68 = {
  class: "col-sm-3 col-form-label",
  for: "profile-new-password"
}
const _hoisted_69 = { class: "col-sm-9" }
const _hoisted_70 = { class: "input-group" }
const _hoisted_71 = ["type", "aria-invalid", "onUpdate:modelValue", "placeholder"]
const _hoisted_72 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_73 = {
  key: 0,
  class: "profile-strength mt-2",
  "aria-live": "polite"
}
const _hoisted_74 = { class: "d-flex align-items-center gap-2" }
const _hoisted_75 = ["aria-valuenow"]
const _hoisted_76 = {
  key: 1,
  id: "profile-password-error",
  class: "invalid-feedback d-block"
}
const _hoisted_77 = {
  key: 2,
  class: "profile-password-hints mt-2 mb-0"
}
const _hoisted_78 = { class: "mb-3 row" }
const _hoisted_79 = {
  class: "col-sm-3 col-form-label",
  for: "profile-confirm-password"
}
const _hoisted_80 = { class: "col-sm-9" }
const _hoisted_81 = { class: "input-group" }
const _hoisted_82 = ["type", "aria-invalid", "onUpdate:modelValue", "placeholder"]
const _hoisted_83 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_84 = {
  key: 0,
  id: "profile-confirm-error",
  class: "invalid-feedback d-block"
}
const _hoisted_85 = { class: "mb-4 row" }
const _hoisted_86 = { class: "col-sm-9 offset-sm-3" }
const _hoisted_87 = ["disabled"]
const _hoisted_88 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_89 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_90 = {
  key: 0,
  class: "profile-stepper mb-3",
  role: "list"
}
const _hoisted_91 = { class: "profile-step-label" }
const _hoisted_92 = { class: "profile-step-label" }
const _hoisted_93 = { class: "profile-step-label" }
const _hoisted_94 = {
  key: 2,
  class: "alert alert-success d-flex flex-column gap-2",
  role: "alert"
}
const _hoisted_95 = { class: "d-flex align-items-center" }
const _hoisted_96 = { class: "small text-muted" }
const _hoisted_97 = ["onClick", "disabled"]
const _hoisted_98 = ["onClick", "disabled"]
const _hoisted_99 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_100 = {
  key: 0,
  class: "card bg-body-tertiary"
}
const _hoisted_101 = { class: "card-body" }
const _hoisted_102 = { class: "h6 mb-2" }
const _hoisted_103 = { class: "small text-muted mb-3" }
const _hoisted_104 = ["onSubmit"]
const _hoisted_105 = { class: "row g-2" }
const _hoisted_106 = { class: "col-md-6" }
const _hoisted_107 = {
  class: "form-label small",
  for: "disable-2fa-password"
}
const _hoisted_108 = ["onUpdate:modelValue"]
const _hoisted_109 = { class: "col-md-6" }
const _hoisted_110 = {
  class: "form-label small",
  for: "disable-2fa-code"
}
const _hoisted_111 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_112 = { class: "d-flex justify-content-end gap-2 mt-3" }
const _hoisted_113 = ["onClick", "disabled"]
const _hoisted_114 = ["disabled"]
const _hoisted_115 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_116 = { key: 3 }
const _hoisted_117 = { class: "small text-muted" }
const _hoisted_118 = {
  key: 0,
  class: "small text-muted"
}
const _hoisted_119 = ["onClick", "disabled"]
const _hoisted_120 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_121 = {
  key: 2,
  class: "card bg-body-tertiary mt-3"
}
const _hoisted_122 = { class: "card-body text-center" }
const _hoisted_123 = { class: "h6 card-title" }
const _hoisted_124 = { class: "small text-muted mb-3" }
const _hoisted_125 = { class: "profile-qr-wrap mb-3" }
const _hoisted_126 = ["src", "alt"]
const _hoisted_127 = ["href"]
const _hoisted_128 = { class: "profile-secret-block mb-2" }
const _hoisted_129 = { class: "small text-muted" }
const _hoisted_130 = { class: "font-monospace user-select-all" }
const _hoisted_131 = ["onClick", "disabled"]
const _hoisted_132 = ["onSubmit"]
const _hoisted_133 = {
  class: "form-label small",
  for: "enable-2fa-code"
}
const _hoisted_134 = { class: "input-group input-group-sm" }
const _hoisted_135 = ["aria-invalid", "placeholder", "onUpdate:modelValue"]
const _hoisted_136 = ["disabled"]
const _hoisted_137 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_138 = ["onClick", "disabled"]
const _hoisted_139 = {
  key: 4,
  class: "mt-3"
}
const _hoisted_140 = {
  class: "alert alert-warning",
  role: "alert"
}
const _hoisted_141 = {
  class: "h6",
  id: "recoveryCodesTitle",
  tabindex: "-1"
}
const _hoisted_142 = { class: "small mb-2" }
const _hoisted_143 = { class: "small text-muted mb-2" }
const _hoisted_144 = {
  class: "profile-recovery-list font-monospace small user-select-all mb-3",
  "aria-live": "polite"
}
const _hoisted_145 = { class: "d-flex flex-wrap gap-2" }
const _hoisted_146 = ["onClick"]
const _hoisted_147 = ["onClick"]
const _hoisted_148 = ["onClick"]
const _hoisted_149 = {
  key: 2,
  "aria-labelledby": "profile-sessions-title",
  "data-testid": "profile-sessions"
}
const _hoisted_150 = {
  class: "h6 border-bottom pb-2 mb-3 mt-4",
  id: "profile-sessions-title",
  tabindex: "-1"
}
const _hoisted_151 = { class: "small text-muted" }
const _hoisted_152 = { class: "list-group mb-2" }
const _hoisted_153 = {
  key: 0,
  class: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle ms-2"
}
const _hoisted_154 = { class: "small text-muted" }
const _hoisted_155 = { class: "small text-muted" }
const _hoisted_156 = ["onClick", "disabled", "aria-label"]
const _hoisted_157 = ["onClick", "disabled"]
const _hoisted_158 = { class: "h6 border-bottom pb-2 mb-3 mt-4" }
const _hoisted_159 = {
  key: 0,
  class: "small text-muted"
}
const _hoisted_160 = { class: "small text-muted" }
const _hoisted_161 = {
  key: 1,
  class: "small"
}
const _hoisted_162 = {
  key: 3,
  id: "profile-webdav-secret",
  class: "alert alert-warning",
  role: "alert",
  tabindex: "-1"
}
const _hoisted_163 = { class: "d-block mb-2" }
const _hoisted_164 = { class: "user-select-all text-break" }
const _hoisted_165 = ["onClick"]
const _hoisted_166 = { class: "input-group input-group-sm mb-3" }
const _hoisted_167 = {
  class: "visually-hidden",
  for: "profile-webdav-label"
}
const _hoisted_168 = ["onUpdate:modelValue", "aria-label", "placeholder"]
const _hoisted_169 = ["onClick", "disabled"]
const _hoisted_170 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_171 = {
  key: 4,
  class: "list-group list-group-flush border rounded"
}
const _hoisted_172 = { class: "small text-muted" }
const _hoisted_173 = {
  key: 0,
  class: "small text-muted"
}
const _hoisted_174 = ["onClick", "disabled"]
const _hoisted_175 = {
  key: 5,
  class: "small text-muted"
}
const _hoisted_176 = {
  role: "tabpanel",
  id: "profile-panel-mounts",
  "aria-labelledby": "profile-tab-mounts",
  tabindex: "0"
}
const _hoisted_177 = { class: "h6 border-bottom pb-2 mb-3" }
const _hoisted_178 = { class: "small text-muted" }
const _hoisted_179 = { class: "alert alert-light border small" }
const _hoisted_180 = {
  key: 1,
  class: "text-center py-3"
}
const _hoisted_181 = ["aria-label"]
const _hoisted_182 = { key: 2 }
const _hoisted_183 = {
  key: 0,
  class: "text-center py-4 text-muted small"
}
const _hoisted_184 = {
  key: 1,
  class: "list-group list-group-flush mb-4 border rounded"
}
const _hoisted_185 = { class: "me-3" }
const _hoisted_186 = { class: "fw-bold d-flex align-items-center gap-2" }
const _hoisted_187 = { class: "badge text-bg-light border" }
const _hoisted_188 = { class: "small text-muted font-monospace" }
const _hoisted_189 = { class: "d-flex gap-2" }
const _hoisted_190 = ["aria-label", "onClick", "disabled"]
const _hoisted_191 = ["aria-label", "onClick", "disabled"]
const _hoisted_192 = {
  key: 0,
  class: "spinner-border spinner-border-sm",
  "aria-hidden": "true"
}
const _hoisted_193 = {
  key: 1,
  class: "ri-delete-bin-line"
}
const _hoisted_194 = { class: "card bg-body-tertiary" }
const _hoisted_195 = { class: "card-body" }
const _hoisted_196 = { class: "d-flex justify-content-between align-items-center mb-2" }
const _hoisted_197 = { class: "h6 mb-0" }
const _hoisted_198 = ["onClick", "disabled"]
const _hoisted_199 = { class: "row g-2" }
const _hoisted_200 = { class: "col-md-4" }
const _hoisted_201 = {
  class: "form-label small",
  for: "mount-name"
}
const _hoisted_202 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_203 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_204 = { class: "col-md-4" }
const _hoisted_205 = {
  class: "form-label small",
  for: "mount-type"
}
const _hoisted_206 = ["onUpdate:modelValue", "disabled"]
const _hoisted_207 = { value: "local" }
const _hoisted_208 = ["disabled"]
const _hoisted_209 = { value: "ftps" }
const _hoisted_210 = { value: "sftp" }
const _hoisted_211 = {
  key: 0,
  class: "col-md-4"
}
const _hoisted_212 = {
  class: "form-label small",
  for: "mount-path"
}
const _hoisted_213 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_214 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_215 = {
  key: 1,
  class: "form-text text-break"
}
const _hoisted_216 = {
  key: 2,
  class: "mt-2"
}
const _hoisted_217 = { class: "row g-2" }
const _hoisted_218 = { class: "col-md-6" }
const _hoisted_219 = {
  class: "form-label small",
  for: "mount-host"
}
const _hoisted_220 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_221 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_222 = { class: "col-md-2" }
const _hoisted_223 = {
  class: "form-label small",
  for: "mount-port"
}
const _hoisted_224 = ["onUpdate:modelValue"]
const _hoisted_225 = { class: "col-md-4" }
const _hoisted_226 = {
  class: "form-label small",
  for: "mount-root"
}
const _hoisted_227 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_228 = {
  key: 0,
  class: "row g-2 mt-1"
}
const _hoisted_229 = { class: "col-12" }
const _hoisted_230 = {
  class: "form-label small",
  for: "mount-host-key-fingerprint"
}
const _hoisted_231 = ["required", "onUpdate:modelValue"]
const _hoisted_232 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_233 = { class: "form-text" }
const _hoisted_234 = {
  key: 1,
  class: "row g-2 mt-1"
}
const _hoisted_235 = { class: "col-12" }
const _hoisted_236 = {
  class: "form-label small",
  for: "mount-tls-spki-pin"
}
const _hoisted_237 = ["onUpdate:modelValue"]
const _hoisted_238 = { class: "form-text" }
const _hoisted_239 = {
  key: 2,
  class: "row g-2 mt-1"
}
const _hoisted_240 = { class: "col-md-4" }
const _hoisted_241 = {
  class: "form-label small",
  for: "mount-auth-method"
}
const _hoisted_242 = ["onUpdate:modelValue"]
const _hoisted_243 = { value: "password" }
const _hoisted_244 = { value: "private_key" }
const _hoisted_245 = {
  key: 3,
  class: "row g-2 mt-1"
}
const _hoisted_246 = { class: "col-md-6" }
const _hoisted_247 = {
  class: "form-label small",
  for: "mount-private-key"
}
const _hoisted_248 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_249 = { class: "col-md-6" }
const _hoisted_250 = {
  class: "form-label small",
  for: "mount-public-key"
}
const _hoisted_251 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_252 = { class: "col-12" }
const _hoisted_253 = {
  class: "form-label small",
  for: "mount-private-key-passphrase"
}
const _hoisted_254 = ["onUpdate:modelValue"]
const _hoisted_255 = { class: "row g-2 mt-1" }
const _hoisted_256 = { class: "col-md-6" }
const _hoisted_257 = {
  class: "form-label small",
  for: "mount-user"
}
const _hoisted_258 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_259 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_260 = { class: "col-md-6" }
const _hoisted_261 = {
  class: "form-label small",
  for: "mount-pass"
}
const _hoisted_262 = ["onUpdate:modelValue", "placeholder", "disabled"]
const _hoisted_263 = {
  key: 0,
  class: "invalid-feedback d-block"
}
const _hoisted_264 = {
  key: 1,
  class: "form-text small"
}
const _hoisted_265 = { class: "mt-3 d-flex flex-wrap justify-content-end gap-2" }
const _hoisted_266 = ["onClick", "disabled"]
const _hoisted_267 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}
const _hoisted_268 = ["onClick", "disabled"]
const _hoisted_269 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, normalizeClass: _normalizeClass, vModelText: _vModelText, withDirectives: _withDirectives, withModifiers: _withModifiers, renderList: _renderList, Fragment: _Fragment, vModelSelect: _vModelSelect, vShow: _vShow, vModelDynamic: _vModelDynamic } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", { class: "ri-user-settings-line me-2" }, null, -1 /* CACHED */)),
              _createTextVNode(" " + _toDisplayString(t('profile_settings') || 'Profile & Settings'), 1 /* TEXT */)
            ]),
            (!forcePasswordChange)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "btn-close",
                  "data-bs-dismiss": "modal",
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_6))
              : _createCommentVNode("v-if", true)
          ]),
          _createElementVNode("div", _hoisted_7, [
            forcePasswordChange
              ? (_openBlock(), _createElementBlock("div", _hoisted_8, [
                  _cache[1] || (_cache[1] = _createElementVNode("i", { class: "ri-alert-line fs-5 me-2 mt-1" }, null, -1 /* CACHED */)),
                  _createElementVNode("div", null, [
                    _createElementVNode("strong", null, _toDisplayString(t('password_change_required') || 'Password change required'), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_9, _toDisplayString(t('password_change_required_desc') || 'A password change is required before continuing.'), 1 /* TEXT */),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm mt-2",
                      onClick: $event => ($emit('logout')),
                      "data-testid": "forced-logout"
                    }, _toDisplayString(t('password_change_logout', { name: details.username || '' })), 9 /* TEXT, PROPS */, _hoisted_10)
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            (!forcePasswordChange)
              ? (_openBlock(), _createElementBlock("ul", _hoisted_11, [
                  _createElementVNode("li", _hoisted_12, [
                    _createElementVNode("button", {
                      class: _normalizeClass(["nav-link", { active: activeTab === 'general' }]),
                      type: "button",
                      role: "tab",
                      id: "profile-tab-general",
                      "aria-selected": activeTab === 'general' ? 'true' : 'false',
                      "aria-controls": "profile-panel-general",
                      onClick: $event => (setTab('general'))
                    }, _toDisplayString(t('general') || 'General'), 11 /* TEXT, CLASS, PROPS */, _hoisted_13)
                  ]),
                  _createElementVNode("li", _hoisted_14, [
                    _createElementVNode("button", {
                      class: _normalizeClass(["nav-link", { active: activeTab === 'security' }]),
                      type: "button",
                      role: "tab",
                      id: "profile-tab-security",
                      "aria-selected": activeTab === 'security' ? 'true' : 'false',
                      "aria-controls": "profile-panel-security",
                      onClick: $event => (setTab('security'))
                    }, _toDisplayString(t('security') || 'Security'), 11 /* TEXT, CLASS, PROPS */, _hoisted_15)
                  ]),
                  canMount
                    ? (_openBlock(), _createElementBlock("li", _hoisted_16, [
                        _createElementVNode("button", {
                          class: _normalizeClass(["nav-link", { active: activeTab === 'mounts' }]),
                          type: "button",
                          role: "tab",
                          id: "profile-tab-mounts",
                          "aria-selected": activeTab === 'mounts' ? 'true' : 'false',
                          "aria-controls": "profile-panel-mounts",
                          onClick: $event => (setTab('mounts'))
                        }, _toDisplayString(t('mounts') || 'Mounts'), 11 /* TEXT, CLASS, PROPS */, _hoisted_17)
                      ]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true),
            _withDirectives(_createElementVNode("div", _hoisted_18, [
              loading
                ? (_openBlock(), _createElementBlock("div", _hoisted_19, [
                    _createElementVNode("div", {
                      class: "spinner-border",
                      role: "status",
                      "aria-label": t('loading') || 'Loading'
                    }, null, 8 /* PROPS */, _hoisted_20)
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_21, [
                    _createElementVNode("label", _hoisted_22, _toDisplayString(t('username') || 'Username'), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_23, [
                      _createElementVNode("input", {
                        id: "profile-username",
                        type: "text",
                        readonly: "",
                        class: "form-control-plaintext profile-readonly",
                        value: details.display_name || details.username
                      }, null, 8 /* PROPS */, _hoisted_24)
                    ]),
                    _createElementVNode("label", _hoisted_25, _toDisplayString(t('role') || 'Role'), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_26, [
                      _createElementVNode("input", {
                        id: "profile-role",
                        type: "text",
                        readonly: "",
                        class: "form-control-plaintext profile-readonly",
                        value: roleLabel(details.role)
                      }, null, 8 /* PROPS */, _hoisted_27)
                    ]),
                    _createElementVNode("label", _hoisted_28, _toDisplayString(t('home_dir') || 'Home Directory'), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_29, [
                      _createElementVNode("input", {
                        id: "profile-home-dir",
                        type: "text",
                        readonly: "",
                        class: "form-control-plaintext profile-readonly",
                        value: details.home_dir
                      }, null, 8 /* PROPS */, _hoisted_30)
                    ])
                  ])),
              (details.role)
                ? (_openBlock(), _createElementBlock("form", {
                    key: 2,
                    class: "mt-4 pt-3 border-top",
                    novalidate: "",
                    onSubmit: _withModifiers(saveEmail, ["prevent"])
                  }, [
                    _createElementVNode("h3", _hoisted_32, _toDisplayString(t('email_address')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_33, _toDisplayString(t('profile_email_desc')), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_34, [
                      _createElementVNode("label", _hoisted_35, _toDisplayString(t('email_address')), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_36, [
                        _createElementVNode("div", _hoisted_37, [
                          _withDirectives(_createElementVNode("input", {
                            id: "profile-email",
                            type: "email",
                            maxlength: "254",
                            autocomplete: "email",
                            class: _normalizeClass(["form-control", { 'is-invalid': emailMessage.type === 'error' }]),
                            "aria-invalid": emailMessage.type === 'error' ? 'true' : null,
                            "aria-describedby": "profile-email-hint profile-email-message",
                            "onUpdate:modelValue": $event => ((email) = $event),
                            onInput: $event => (emailMessage = {})
                          }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_38), [
                            [_vModelText, email]
                          ]),
                          _createElementVNode("button", {
                            type: "submit",
                            class: "btn btn-outline-primary",
                            disabled: emailSaving || email.trim() === (details.email || '')
                          }, _toDisplayString(t('save')), 9 /* TEXT, PROPS */, _hoisted_39)
                        ]),
                        _createElementVNode("div", {
                          id: "profile-email-message",
                          class: _normalizeClass(["small mt-1", emailMessage.type === 'error' ? 'text-danger' : 'text-success']),
                          role: "status"
                        }, _toDisplayString(emailMessage.text), 3 /* TEXT, CLASS */)
                      ])
                    ])
                  ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_31))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_40, [
                _createElementVNode("h3", _hoisted_41, _toDisplayString(t('language') || 'Language'), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_42, _toDisplayString(t(remoteSession ? 'language_desc_browser' : 'language_desc')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_43, [
                  _createElementVNode("label", _hoisted_44, _toDisplayString(t('language') || 'Language'), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_45, [
                    _withDirectives(_createElementVNode("select", {
                      id: "profile-language-select",
                      class: "form-select form-select-sm",
                      "onUpdate:modelValue": $event => ((selectedLocale) = $event),
                      onChange: updateLocale
                    }, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(availableLocales, (loc) => {
                        return (_openBlock(), _createElementBlock("option", {
                          key: loc.code,
                          value: loc.code
                        }, _toDisplayString(t(loc.labelKey) || loc.labelFallback), 9 /* TEXT, PROPS */, _hoisted_47))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_46), [
                      [_vModelSelect, selectedLocale]
                    ])
                  ])
                ])
              ]),
              _createElementVNode("div", _hoisted_48, [
                _createElementVNode("h3", _hoisted_49, _toDisplayString(t('file_extensions') || 'File Extensions'), 1 /* TEXT */),
                (details.allowed_extensions)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_50, [
                      _createElementVNode("span", _hoisted_51, _toDisplayString(t('allowed') || 'Allowed') + ":", 1 /* TEXT */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(details.allowed_extensions.split(','), (ext) => {
                        return (_openBlock(), _createElementBlock("span", {
                          key: ext,
                          class: "badge bg-success-subtle text-success-emphasis border border-success-subtle me-1"
                        }, _toDisplayString(ext.trim()), 1 /* TEXT */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]))
                  : _createCommentVNode("v-if", true),
                (details.blocked_extensions)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_52, [
                      _createElementVNode("span", _hoisted_53, _toDisplayString(t('blocked_user') || 'Blocked (User)') + ":", 1 /* TEXT */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(details.blocked_extensions.split(','), (ext) => {
                        return (_openBlock(), _createElementBlock("span", {
                          key: ext,
                          class: "badge bg-danger-subtle text-danger-emphasis border border-danger-subtle me-1"
                        }, _toDisplayString(ext.trim()), 1 /* TEXT */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]))
                  : _createCommentVNode("v-if", true),
                (details.system_blocklist && details.system_blocklist.length)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_54, [
                      _createElementVNode("span", _hoisted_55, _toDisplayString(t('blocked_system') || 'Blocked (System)') + ":", 1 /* TEXT */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(details.system_blocklist, (ext) => {
                        return (_openBlock(), _createElementBlock("span", {
                          key: ext,
                          class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1"
                        }, _toDisplayString(ext), 1 /* TEXT */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]))
                  : _createCommentVNode("v-if", true)
              ])
            ], 512 /* NEED_PATCH */), [
              [_vShow, activeTab === 'general']
            ]),
            _withDirectives(_createElementVNode("div", _hoisted_56, [
              (details.auth_source === 'external')
                ? (_openBlock(), _createElementBlock("p", _hoisted_57, _toDisplayString(t('external_auth_managed')), 1 /* TEXT */))
                : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                    _createElementVNode("h3", _hoisted_58, _toDisplayString(t('change_password') || 'Change Password'), 1 /* TEXT */),
                    (passwordMessage.text)
                      ? (_openBlock(), _createElementBlock("div", {
                          key: 0,
                          class: _normalizeClass(["alert", passwordMessage.type === 'success' ? 'alert-success' : 'alert-danger']),
                          role: "alert"
                        }, _toDisplayString(passwordMessage.text), 3 /* TEXT, CLASS */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("form", {
                      onSubmit: _withModifiers(updatePassword, ["prevent"])
                    }, [
                      _createElementVNode("input", {
                        type: "hidden",
                        name: "username",
                        autocomplete: "username",
                        value: details.username || ''
                      }, null, 8 /* PROPS */, _hoisted_60),
                      _createElementVNode("div", _hoisted_61, [
                        _createElementVNode("label", _hoisted_62, _toDisplayString(t('current_password') || 'Current Password'), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_63, [
                          _createElementVNode("div", _hoisted_64, [
                            _withDirectives(_createElementVNode("input", {
                              id: "profile-current-password",
                              type: showPassword.current ? 'text' : 'password',
                              class: "form-control",
                              "onUpdate:modelValue": $event => ((passwordForm.current) = $event),
                              placeholder: t('current_password_placeholder') || 'Enter current password',
                              autocomplete: "current-password"
                            }, null, 8 /* PROPS */, _hoisted_65), [
                              [_vModelDynamic, passwordForm.current]
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-outline-secondary",
                              onClick: $event => (showPassword.current = !showPassword.current),
                              "aria-label": showPassword.current ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password'),
                              "aria-pressed": showPassword.current ? 'true' : 'false'
                            }, [
                              _createElementVNode("i", {
                                class: _normalizeClass(showPassword.current ? 'ri-eye-off-line' : 'ri-eye-line'),
                                "aria-hidden": "true"
                              }, null, 2 /* CLASS */)
                            ], 8 /* PROPS */, _hoisted_66)
                          ])
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_67, [
                        _createElementVNode("label", _hoisted_68, _toDisplayString(t('new_password') || 'New Password'), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_69, [
                          _createElementVNode("div", _hoisted_70, [
                            _withDirectives(_createElementVNode("input", {
                              id: "profile-new-password",
                              type: showPassword.new ? 'text' : 'password',
                              class: _normalizeClass(["form-control", { 'is-invalid': passwordTouched && passwordInvalid }]),
                              "aria-invalid": passwordTouched && passwordInvalid ? 'true' : null,
                              "aria-describedby": "profile-password-error",
                              "onUpdate:modelValue": $event => ((passwordForm.new) = $event),
                              placeholder: t('password_min_hint') || 'Min 12 chars',
                              autocomplete: "new-password"
                            }, null, 10 /* CLASS, PROPS */, _hoisted_71), [
                              [_vModelDynamic, passwordForm.new]
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-outline-secondary",
                              onClick: $event => (showPassword.new = !showPassword.new),
                              "aria-label": showPassword.new ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password'),
                              "aria-pressed": showPassword.new ? 'true' : 'false'
                            }, [
                              _createElementVNode("i", {
                                class: _normalizeClass(showPassword.new ? 'ri-eye-off-line' : 'ri-eye-line'),
                                "aria-hidden": "true"
                              }, null, 2 /* CLASS */)
                            ], 8 /* PROPS */, _hoisted_72)
                          ]),
                          (passwordForm.new.length > 0 && !passwordUnchanged && passwordChecks.length && passwordChecks.nonWhitespace && passwordChecks.maxBytes)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_73, [
                                _createElementVNode("div", _hoisted_74, [
                                  _createElementVNode("div", {
                                    class: "progress profile-strength-bar flex-grow-1",
                                    role: "progressbar",
                                    "aria-valuenow": passwordStrength.score,
                                    "aria-valuemin": "0",
                                    "aria-valuemax": "4"
                                  }, [
                                    _createElementVNode("div", {
                                      class: _normalizeClass(["progress-bar", passwordStrength.widthClass + ' ' + passwordStrength.colorClass])
                                    }, null, 2 /* CLASS */)
                                  ], 8 /* PROPS */, _hoisted_75),
                                  _createElementVNode("span", {
                                    class: _normalizeClass(["small fw-semibold", passwordStrength.textClass])
                                  }, _toDisplayString(passwordStrength.label), 3 /* TEXT, CLASS */)
                                ])
                              ]))
                            : _createCommentVNode("v-if", true),
                          (passwordTouched && passwordInvalid)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_76, _toDisplayString(passwordInvalidMessage), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true),
                          (passwordForm.new.length > 0)
                            ? (_openBlock(), _createElementBlock("ul", _hoisted_77, [
                                _createElementVNode("li", {
                                  class: _normalizeClass(passwordChecks.length ? 'text-success' : 'text-muted')
                                }, _toDisplayString(t('password_rule_length') || 'At least 12 characters'), 3 /* TEXT, CLASS */),
                                _createElementVNode("li", {
                                  class: _normalizeClass(passwordChecks.nonWhitespace ? 'text-success' : 'text-muted')
                                }, _toDisplayString(t('admin_users_password_rule_non_whitespace')), 3 /* TEXT, CLASS */),
                                _createElementVNode("li", {
                                  class: _normalizeClass(passwordChecks.maxBytes ? 'text-success' : 'text-muted')
                                }, _toDisplayString(t('admin_users_password_rule_max')), 3 /* TEXT, CLASS */)
                              ]))
                            : _createCommentVNode("v-if", true)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_78, [
                        _createElementVNode("label", _hoisted_79, _toDisplayString(t('confirm_new_password') || 'Confirm New Password'), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_80, [
                          _createElementVNode("div", _hoisted_81, [
                            _withDirectives(_createElementVNode("input", {
                              id: "profile-confirm-password",
                              type: showPassword.confirm ? 'text' : 'password',
                              class: _normalizeClass(["form-control", { 'is-invalid': passwordTouched && passwordMismatch }]),
                              "aria-invalid": passwordTouched && passwordMismatch ? 'true' : null,
                              "aria-describedby": "profile-confirm-error",
                              "onUpdate:modelValue": $event => ((passwordForm.confirm) = $event),
                              placeholder: t('password_confirm_hint') || 'Re-enter new password',
                              autocomplete: "new-password"
                            }, null, 10 /* CLASS, PROPS */, _hoisted_82), [
                              [_vModelDynamic, passwordForm.confirm]
                            ]),
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-outline-secondary",
                              onClick: $event => (showPassword.confirm = !showPassword.confirm),
                              "aria-label": showPassword.confirm ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password'),
                              "aria-pressed": showPassword.confirm ? 'true' : 'false'
                            }, [
                              _createElementVNode("i", {
                                class: _normalizeClass(showPassword.confirm ? 'ri-eye-off-line' : 'ri-eye-line'),
                                "aria-hidden": "true"
                              }, null, 2 /* CLASS */)
                            ], 8 /* PROPS */, _hoisted_83)
                          ]),
                          (passwordTouched && passwordMismatch)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_84, _toDisplayString(t('password_mismatch') || 'Passwords do not match'), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_85, [
                        _createElementVNode("div", _hoisted_86, [
                          _createElementVNode("button", {
                            type: "submit",
                            class: "btn btn-primary btn-sm",
                            disabled: passwordSaving || passwordInvalid
                          }, [
                            passwordSaving
                              ? (_openBlock(), _createElementBlock("span", _hoisted_88))
                              : _createCommentVNode("v-if", true),
                            _createTextVNode(" " + _toDisplayString(passwordSaving ? (t('updating') || 'Updating...') : t('change_password')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_87)
                        ])
                      ])
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_59),
                    (!forcePasswordChange)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                          _createElementVNode("h3", _hoisted_89, _toDisplayString(t('two_factor_auth') || 'Two-Factor Authentication'), 1 /* TEXT */),
                          twoFaStepperVisible
                            ? (_openBlock(), _createElementBlock("div", _hoisted_90, [
                                _createElementVNode("div", {
                                  class: _normalizeClass(["profile-step", twoFaStepClass(1)]),
                                  role: "listitem"
                                }, [
                                  _cache[2] || (_cache[2] = _createElementVNode("span", { class: "profile-step-index" }, "1", -1 /* CACHED */)),
                                  _createElementVNode("span", _hoisted_91, _toDisplayString(t('twofa_step_scan') || 'Scan'), 1 /* TEXT */)
                                ], 2 /* CLASS */),
                                _createElementVNode("div", {
                                  class: _normalizeClass(["profile-step", twoFaStepClass(2)]),
                                  role: "listitem"
                                }, [
                                  _cache[3] || (_cache[3] = _createElementVNode("span", { class: "profile-step-index" }, "2", -1 /* CACHED */)),
                                  _createElementVNode("span", _hoisted_92, _toDisplayString(t('twofa_step_verify') || 'Verify'), 1 /* TEXT */)
                                ], 2 /* CLASS */),
                                _createElementVNode("div", {
                                  class: _normalizeClass(["profile-step", twoFaStepClass(3)]),
                                  role: "listitem"
                                }, [
                                  _cache[4] || (_cache[4] = _createElementVNode("span", { class: "profile-step-index" }, "3", -1 /* CACHED */)),
                                  _createElementVNode("span", _hoisted_93, _toDisplayString(t('twofa_step_recovery') || 'Recovery Codes'), 1 /* TEXT */)
                                ], 2 /* CLASS */)
                              ]))
                            : _createCommentVNode("v-if", true),
                          (twoFaMessage.text)
                            ? (_openBlock(), _createElementBlock("div", {
                                key: 1,
                                class: _normalizeClass(["alert", twoFaMessage.type === 'success' ? 'alert-success' : 'alert-danger']),
                                role: "alert"
                              }, _toDisplayString(twoFaMessage.text), 3 /* TEXT, CLASS */))
                            : _createCommentVNode("v-if", true),
                          (details['2fa_enabled'])
                            ? (_openBlock(), _createElementBlock("div", _hoisted_94, [
                                _createElementVNode("div", _hoisted_95, [
                                  _cache[6] || (_cache[6] = _createElementVNode("i", { class: "ri-shield-check-line fs-4 me-3" }, null, -1 /* CACHED */)),
                                  _createElementVNode("div", null, [
                                    _createElementVNode("strong", null, _toDisplayString(t('2fa_active') || '2FA is currently enabled.'), 1 /* TEXT */),
                                    _cache[5] || (_cache[5] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                    _createElementVNode("span", _hoisted_96, _toDisplayString(t('2fa_enabled_note') || 'Your account is secured with Time-based One-Time Password.'), 1 /* TEXT */),
                                    _createElementVNode("span", {
                                      class: _normalizeClass(["small d-block", details.recovery_codes_left < 3 ? 'fw-semibold' : 'text-muted']),
                                      "data-testid": "recovery-codes-left"
                                    }, _toDisplayString(t('recovery_codes_left', { count: details.recovery_codes_left || 0 })), 3 /* TEXT, CLASS */),
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "btn btn-outline-secondary btn-sm mt-1",
                                      onClick: renewRecoveryCodes,
                                      disabled: twoFaLoading,
                                      "data-testid": "recovery-codes-renew"
                                    }, _toDisplayString(t('recovery_codes_renew')), 9 /* TEXT, PROPS */, _hoisted_97)
                                  ]),
                                  _createElementVNode("button", {
                                    class: "btn btn-outline-danger btn-sm ms-auto",
                                    onClick: openDisable2fa,
                                    disabled: disable2faState.loading
                                  }, [
                                    (disable2faState.loading)
                                      ? (_openBlock(), _createElementBlock("span", _hoisted_99))
                                      : _createCommentVNode("v-if", true),
                                    _createTextVNode(" " + _toDisplayString(t('disable') || 'Disable'), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_98)
                                ]),
                                (disable2faState.open)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_100, [
                                      _createElementVNode("div", _hoisted_101, [
                                        _createElementVNode("h3", _hoisted_102, _toDisplayString(t('disable_2fa_title') || 'Disable two-factor authentication'), 1 /* TEXT */),
                                        _createElementVNode("p", _hoisted_103, _toDisplayString(t('disable_2fa_desc') || 'Re-authenticate with your password or a current authenticator code to continue.'), 1 /* TEXT */),
                                        _createElementVNode("form", {
                                          onSubmit: _withModifiers(submitDisable2fa, ["prevent"])
                                        }, [
                                          _createElementVNode("div", _hoisted_105, [
                                            _createElementVNode("div", _hoisted_106, [
                                              _createElementVNode("label", _hoisted_107, _toDisplayString(t('current_password') || 'Current Password'), 1 /* TEXT */),
                                              _withDirectives(_createElementVNode("input", {
                                                id: "disable-2fa-password",
                                                type: "password",
                                                class: "form-control form-control-sm",
                                                "onUpdate:modelValue": $event => ((disable2faState.password) = $event),
                                                autocomplete: "current-password"
                                              }, null, 8 /* PROPS */, _hoisted_108), [
                                                [_vModelText, disable2faState.password]
                                              ])
                                            ]),
                                            _createElementVNode("div", _hoisted_109, [
                                              _createElementVNode("label", _hoisted_110, _toDisplayString(t('authenticator_code') || 'Authenticator Code'), 1 /* TEXT */),
                                              _withDirectives(_createElementVNode("input", {
                                                id: "disable-2fa-code",
                                                type: "text",
                                                inputmode: "numeric",
                                                class: "form-control form-control-sm",
                                                "onUpdate:modelValue": $event => ((disable2faState.code) = $event),
                                                placeholder: t('authenticator_code_hint') || '123456',
                                                autocomplete: "one-time-code"
                                              }, null, 8 /* PROPS */, _hoisted_111), [
                                                [_vModelText, disable2faState.code]
                                              ])
                                            ])
                                          ]),
                                          _createElementVNode("div", _hoisted_112, [
                                            _createElementVNode("button", {
                                              type: "button",
                                              class: "btn btn-link btn-sm text-muted",
                                              onClick: closeDisable2fa,
                                              disabled: disable2faState.loading
                                            }, _toDisplayString(t('cancel') || 'Cancel'), 9 /* TEXT, PROPS */, _hoisted_113),
                                            _createElementVNode("button", {
                                              type: "submit",
                                              class: "btn btn-danger btn-sm",
                                              disabled: disable2faState.loading || !canSubmitDisable2fa
                                            }, [
                                              (disable2faState.loading)
                                                ? (_openBlock(), _createElementBlock("span", _hoisted_115))
                                                : _createCommentVNode("v-if", true),
                                              _createTextVNode(" " + _toDisplayString(t('disable_2fa_confirm') || 'Disable 2FA'), 1 /* TEXT */)
                                            ], 8 /* PROPS */, _hoisted_114)
                                          ])
                                        ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_104)
                                      ])
                                    ]))
                                  : _createCommentVNode("v-if", true)
                              ]))
                            : (_openBlock(), _createElementBlock("div", _hoisted_116, [
                                _createElementVNode("p", _hoisted_117, _toDisplayString(t('2fa_desc') || 'Protect your account by requiring a code from your mobile device when logging in.'), 1 /* TEXT */),
                                (!setup.step)
                                  ? (_openBlock(), _createElementBlock("p", _hoisted_118, _toDisplayString(t('twofa_enable_ends_sessions')), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true),
                                (!setup.step)
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 1,
                                      id: "enable-2fa",
                                      type: "button",
                                      class: "btn btn-primary btn-sm",
                                      onClick: start2faSetup,
                                      disabled: twoFaLoading
                                    }, [
                                      twoFaLoading
                                        ? (_openBlock(), _createElementBlock("span", _hoisted_120))
                                        : _createCommentVNode("v-if", true),
                                      _createTextVNode(" " + _toDisplayString(t('enable_2fa') || 'Enable 2FA'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_119))
                                  : _createCommentVNode("v-if", true),
                                (setup.step === 1)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_121, [
                                      _createElementVNode("div", _hoisted_122, [
                                        _createElementVNode("h3", _hoisted_123, _toDisplayString(t('scan_qr') || 'Scan QR Code'), 1 /* TEXT */),
                                        _createElementVNode("p", _hoisted_124, _toDisplayString(t('scan_qr_hint') || 'Use your authenticator app to scan the QR code, then enter the 6-digit code.'), 1 /* TEXT */),
                                        _createElementVNode("div", _hoisted_125, [
                                          _createElementVNode("img", {
                                            src: setup.qr,
                                            class: "qr-image",
                                            alt: t('scan_qr_alt') || 'Two-factor authentication QR code'
                                          }, null, 8 /* PROPS */, _hoisted_126)
                                        ]),
                                        (setup.uri && touchOnly)
                                          ? (_openBlock(), _createElementBlock("a", {
                                              key: 0,
                                              href: setup.uri,
                                              class: "btn btn-primary mb-3",
                                              "data-testid": "open-authenticator"
                                            }, _toDisplayString(t('open_authenticator')), 9 /* TEXT, PROPS */, _hoisted_127))
                                          : _createCommentVNode("v-if", true),
                                        _createElementVNode("div", _hoisted_128, [
                                          _createElementVNode("div", _hoisted_129, _toDisplayString(t('manual_entry_code') || 'Manual entry code'), 1 /* TEXT */),
                                          _createElementVNode("div", _hoisted_130, _toDisplayString(setup.secret), 1 /* TEXT */),
                                          _createElementVNode("button", {
                                            type: "button",
                                            class: "btn btn-outline-secondary btn-sm mt-2",
                                            onClick: copySecret,
                                            disabled: twoFaLoading
                                          }, _toDisplayString(t('copy_code') || 'Copy code'), 9 /* TEXT, PROPS */, _hoisted_131)
                                        ]),
                                        _createElementVNode("form", {
                                          class: "mb-3 qr-input-group text-start",
                                          onSubmit: _withModifiers(finish2faSetup, ["prevent"])
                                        }, [
                                          _createElementVNode("label", _hoisted_133, _toDisplayString(t('authenticator_code') || 'Authenticator Code'), 1 /* TEXT */),
                                          _createElementVNode("div", _hoisted_134, [
                                            _withDirectives(_createElementVNode("input", {
                                              id: "enable-2fa-code",
                                              "aria-invalid": twoFaMessage.type === 'error' ? 'true' : null,
                                              type: "text",
                                              class: "form-control",
                                              placeholder: t('authenticator_code_hint') || '123456',
                                              "onUpdate:modelValue": $event => ((setup.code) = $event),
                                              inputmode: "numeric",
                                              autocomplete: "one-time-code"
                                            }, null, 8 /* PROPS */, _hoisted_135), [
                                              [_vModelText, setup.code]
                                            ]),
                                            _createElementVNode("button", {
                                              type: "submit",
                                              class: "btn btn-success",
                                              disabled: twoFaLoading || !setup.code
                                            }, [
                                              twoFaLoading
                                                ? (_openBlock(), _createElementBlock("span", _hoisted_137))
                                                : _createCommentVNode("v-if", true),
                                              _createTextVNode(" " + _toDisplayString(t('verify') || 'Verify'), 1 /* TEXT */)
                                            ], 8 /* PROPS */, _hoisted_136)
                                          ])
                                        ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_132),
                                        _createElementVNode("button", {
                                          class: "btn btn-link btn-sm text-muted",
                                          onClick: cancel2faSetup,
                                          disabled: twoFaLoading
                                        }, _toDisplayString(t('cancel') || 'Cancel'), 9 /* TEXT, PROPS */, _hoisted_138)
                                      ])
                                    ]))
                                  : _createCommentVNode("v-if", true)
                              ])),
                          (setup.recoveryCodes.length)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_139, [
                                _createElementVNode("div", _hoisted_140, [
                                  _createElementVNode("h3", _hoisted_141, _toDisplayString(t('recovery_codes') || 'Recovery Codes'), 1 /* TEXT */),
                                  _createElementVNode("p", _hoisted_142, _toDisplayString(t('recovery_codes_desc') || 'Save these codes in a safe place. You can use them if you lose access to your device.'), 1 /* TEXT */),
                                  _createElementVNode("p", _hoisted_143, _toDisplayString(t('recovery_codes_once') || 'These codes will only be shown once.'), 1 /* TEXT */),
                                  _createElementVNode("div", _hoisted_144, [
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(setup.recoveryCodes, (code) => {
                                      return (_openBlock(), _createElementBlock("div", { key: code }, _toDisplayString(code), 1 /* TEXT */))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ]),
                                  _createElementVNode("div", _hoisted_145, [
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "btn btn-outline-secondary btn-sm",
                                      onClick: copyRecoveryCodes
                                    }, _toDisplayString(t('copy_recovery_codes') || 'Copy codes'), 9 /* TEXT, PROPS */, _hoisted_146),
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "btn btn-outline-secondary btn-sm",
                                      onClick: downloadRecoveryCodes
                                    }, _toDisplayString(t('download_recovery_codes') || 'Download codes'), 9 /* TEXT, PROPS */, _hoisted_147),
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "btn btn-primary btn-sm",
                                      onClick: completeRecoveryCodes
                                    }, _toDisplayString(t('done') || 'Done'), 9 /* TEXT, PROPS */, _hoisted_148)
                                  ])
                                ])
                              ]))
                            : _createCommentVNode("v-if", true)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */)),
              (!forcePasswordChange)
                ? (_openBlock(), _createElementBlock("section", _hoisted_149, [
                    _createElementVNode("h3", _hoisted_150, _toDisplayString(t('session_list_title')), 1 /* TEXT */),
                    _createElementVNode("p", _hoisted_151, _toDisplayString(t('session_list_desc')), 1 /* TEXT */),
                    (deviceSessionsMessage.text)
                      ? (_openBlock(), _createElementBlock("div", {
                          key: 0,
                          class: _normalizeClass(["alert", deviceSessionsMessage.type === 'success' ? 'alert-success' : 'alert-danger']),
                          role: "alert"
                        }, _toDisplayString(deviceSessionsMessage.text), 3 /* TEXT, CLASS */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("ul", _hoisted_152, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(deviceSessions, (item) => {
                        return (_openBlock(), _createElementBlock("li", {
                          key: item.id,
                          class: "list-group-item d-flex justify-content-between align-items-center gap-3"
                        }, [
                          _createElementVNode("div", null, [
                            _createElementVNode("strong", null, _toDisplayString(deviceSessionName(item)), 1 /* TEXT */),
                            (item.current)
                              ? (_openBlock(), _createElementBlock("span", _hoisted_153, _toDisplayString(t('session_current')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            _createElementVNode("div", _hoisted_154, _toDisplayString(t('session_last_seen')) + ": " + _toDisplayString(formatCredentialDate(item.last_seen_at)) + " · " + _toDisplayString(item.ip), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_155, [
                              _createTextVNode(_toDisplayString(t('session_since')) + ": " + _toDisplayString(formatCredentialDate(item.created_at)), 1 /* TEXT */),
                              (item.remembered)
                                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                    _createTextVNode(" · " + _toDisplayString(t('session_remembered')), 1 /* TEXT */)
                                  ], 64 /* STABLE_FRAGMENT */))
                                : _createCommentVNode("v-if", true)
                            ])
                          ]),
                          (!item.current)
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "btn btn-outline-danger btn-sm text-nowrap",
                                onClick: $event => (endDeviceSession(item)),
                                disabled: deviceSessionsLoading,
                                "aria-label": t('session_end') + ': ' + deviceSessionName(item)
                              }, _toDisplayString(t('session_end')), 9 /* TEXT, PROPS */, _hoisted_156))
                            : _createCommentVNode("v-if", true)
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    (deviceSessions.length > 1)
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          type: "button",
                          class: "btn btn-outline-danger btn-sm",
                          onClick: endOtherSessions,
                          disabled: deviceSessionsLoading,
                          "data-testid": "profile-end-sessions"
                        }, _toDisplayString(t('session_end_others')), 9 /* TEXT, PROPS */, _hoisted_157))
                      : _createCommentVNode("v-if", true)
                  ]))
                : _createCommentVNode("v-if", true),
              (details.webdav_enabled !== false && !forcePasswordChange)
                ? (_openBlock(), _createElementBlock(_Fragment, { key: 3 }, [
                    _createElementVNode("h3", _hoisted_158, _toDisplayString(t('webdav_credentials') || 'WebDAV App Passwords'), 1 /* TEXT */),
                    (details.auth_source === 'external')
                      ? (_openBlock(), _createElementBlock("p", _hoisted_159, _toDisplayString(t('external_webdav_lifetime')), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("p", _hoisted_160, _toDisplayString(t('webdav_credentials_desc') || 'Use a separate, revocable password for WebDAV clients. The secret is shown only once.'), 1 /* TEXT */),
                    (details.webdav_username)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_161, [
                          _createTextVNode(_toDisplayString(t('username')) + ": ", 1 /* TEXT */),
                          _createElementVNode("code", null, _toDisplayString(details.webdav_username), 1 /* TEXT */)
                        ]))
                      : _createCommentVNode("v-if", true),
                    (webDavMessage.text)
                      ? (_openBlock(), _createElementBlock("div", {
                          key: 2,
                          class: _normalizeClass(["alert", webDavMessage.type === 'success' ? 'alert-success' : 'alert-danger']),
                          role: "alert"
                        }, _toDisplayString(webDavMessage.text), 3 /* TEXT, CLASS */))
                      : _createCommentVNode("v-if", true),
                    webDavSecret
                      ? (_openBlock(), _createElementBlock("div", _hoisted_162, [
                          _createElementVNode("strong", _hoisted_163, _toDisplayString(t('webdav_secret_once') || 'Copy this password now. It will not be shown again.'), 1 /* TEXT */),
                          _createElementVNode("code", _hoisted_164, _toDisplayString(webDavSecret), 1 /* TEXT */),
                          _createElementVNode("button", {
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm d-block mt-2",
                            onClick: copyWebDavSecret
                          }, _toDisplayString(t('copy_password')), 9 /* TEXT, PROPS */, _hoisted_165)
                        ]))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_166, [
                      _createElementVNode("label", _hoisted_167, _toDisplayString(t('webdav_device_label') || 'Device name'), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        id: "profile-webdav-label",
                        name: "webdav_device_label",
                        type: "text",
                        class: "form-control",
                        maxlength: "64",
                        "onUpdate:modelValue": $event => ((webDavLabel) = $event),
                        "aria-label": t('webdav_device_label') || 'Device name',
                        placeholder: t('webdav_label_placeholder') || 'Device name'
                      }, null, 8 /* PROPS */, _hoisted_168), [
                        [_vModelText, webDavLabel]
                      ]),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-primary",
                        onClick: createWebDavCredential,
                        disabled: webDavLoading || !webDavLabel.trim()
                      }, [
                        webDavLoading
                          ? (_openBlock(), _createElementBlock("span", _hoisted_170))
                          : _createCommentVNode("v-if", true),
                        _createTextVNode(" " + _toDisplayString(t('webdav_create') || 'Create app password'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_169)
                    ]),
                    (webDavCredentials.length)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_171, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(webDavCredentials, (credential) => {
                            return (_openBlock(), _createElementBlock("div", {
                              key: credential.id,
                              class: "list-group-item d-flex justify-content-between align-items-center"
                            }, [
                              _createElementVNode("div", null, [
                                _createElementVNode("strong", null, _toDisplayString(credential.label), 1 /* TEXT */),
                                _createElementVNode("div", _hoisted_172, _toDisplayString(formatCredentialDate(credential.created_at)), 1 /* TEXT */),
                                (credential.expires_at)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_173, _toDisplayString(t('external_webdav_expires')) + ": " + _toDisplayString(formatCredentialDate(credential.expires_at)), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true)
                              ]),
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-outline-danger btn-sm",
                                onClick: $event => (deleteWebDavCredential(credential)),
                                disabled: webDavLoading
                              }, _toDisplayString(t('revoke') || 'Revoke'), 9 /* TEXT, PROPS */, _hoisted_174)
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ]))
                      : (!webDavLoading)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_175, _toDisplayString(t('webdav_empty') || 'No WebDAV app passwords.'), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */))
                : _createCommentVNode("v-if", true)
            ], 512 /* NEED_PATCH */), [
              [_vShow, activeTab === 'security']
            ]),
            _withDirectives(_createElementVNode("div", _hoisted_176, [
              _createElementVNode("h3", _hoisted_177, _toDisplayString(t('manage_mounts') || 'Manage Virtual Mounts'), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_178, _toDisplayString(t('mounts_desc') || 'Mount external directories as folders in your root view.'), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_179, [
                _cache[7] || (_cache[7] = _createElementVNode("i", {
                  class: "ri-shield-keyhole-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('mounts_permission_hint', 'Only the folders and servers that the administrator allows can be added.')), 1 /* TEXT */)
              ]),
              (mountMessage.text)
                ? (_openBlock(), _createElementBlock("div", {
                    key: 0,
                    class: _normalizeClass(["alert", mountMessage.type === 'success' ? 'alert-success' : 'alert-danger']),
                    role: "alert"
                  }, _toDisplayString(mountMessage.text), 3 /* TEXT, CLASS */))
                : _createCommentVNode("v-if", true),
              mountsLoading
                ? (_openBlock(), _createElementBlock("div", _hoisted_180, [
                    _createElementVNode("div", {
                      class: "spinner-border spinner-border-sm",
                      role: "status",
                      "aria-label": t('loading') || 'Loading'
                    }, null, 8 /* PROPS */, _hoisted_181)
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_182, [
                    (mounts.length === 0)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_183, _toDisplayString(t('no_mounts') || 'No mounts defined.'), 1 /* TEXT */))
                      : (_openBlock(), _createElementBlock("div", _hoisted_184, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(mounts, (mount) => {
                            return (_openBlock(), _createElementBlock("div", {
                              key: mount.id,
                              class: "list-group-item d-flex justify-content-between align-items-center"
                            }, [
                              _createElementVNode("div", _hoisted_185, [
                                _createElementVNode("div", _hoisted_186, [
                                  _createTextVNode(_toDisplayString(mount.name) + " ", 1 /* TEXT */),
                                  _createElementVNode("span", _hoisted_187, _toDisplayString(mountTypeLabel(mount.type)), 1 /* TEXT */)
                                ]),
                                _createElementVNode("div", _hoisted_188, _toDisplayString(mountSummary(mount)), 1 /* TEXT */)
                              ]),
                              _createElementVNode("div", _hoisted_189, [
                                _createElementVNode("button", {
                                  class: "btn btn-outline-secondary btn-sm",
                                  "aria-label": t('edit_mount') + ': ' + mount.name,
                                  onClick: $event => (startEditMount(mount)),
                                  disabled: mountSaving || mountsLoading
                                }, [...(_cache[8] || (_cache[8] = [
                                  _createElementVNode("i", { class: "ri-edit-line" }, null, -1 /* CACHED */)
                                ]))], 8 /* PROPS */, _hoisted_190),
                                _createElementVNode("button", {
                                  class: "btn btn-outline-danger btn-sm",
                                  "aria-label": t('remove') + ': ' + mount.name,
                                  onClick: $event => (removeMount(mount.id)),
                                  disabled: mountRemovingId === mount.id
                                }, [
                                  (mountRemovingId === mount.id)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_192))
                                    : (_openBlock(), _createElementBlock("i", _hoisted_193))
                                ], 8 /* PROPS */, _hoisted_191)
                              ])
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ])),
                    _createElementVNode("div", _hoisted_194, [
                      _createElementVNode("div", _hoisted_195, [
                        _createElementVNode("div", _hoisted_196, [
                          _createElementVNode("h3", _hoisted_197, _toDisplayString(mountMode === 'edit' ? (t('edit_mount') || 'Edit Mount') : (t('add_mount') || 'Add New Mount')), 1 /* TEXT */),
                          (mountMode === 'edit')
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "btn btn-link btn-sm text-muted",
                                onClick: cancelEditMount,
                                disabled: mountSaving
                              }, _toDisplayString(t('cancel_edit') || 'Cancel edit'), 9 /* TEXT, PROPS */, _hoisted_198))
                            : _createCommentVNode("v-if", true)
                        ]),
                        (mountTestResult.text)
                          ? (_openBlock(), _createElementBlock("div", {
                              key: 0,
                              class: _normalizeClass(["alert py-2", mountTestResult.type === 'success' ? 'alert-success' : 'alert-danger']),
                              role: "status",
                              "aria-live": "polite"
                            }, _toDisplayString(mountTestResult.text), 3 /* TEXT, CLASS */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_199, [
                          _createElementVNode("div", _hoisted_200, [
                            _createElementVNode("label", _hoisted_201, _toDisplayString(t('mount_name') || 'Name (Folder Name)'), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "mount-name",
                              type: "text",
                              class: _normalizeClass(["form-control form-control-sm", mountErrors.name ? 'is-invalid' : '']),
                              "onUpdate:modelValue": $event => ((mountForm.name) = $event),
                              placeholder: t('mount_name_placeholder') || 'e.g. Projects'
                            }, null, 10 /* CLASS, PROPS */, _hoisted_202), [
                              [_vModelText, mountForm.name]
                            ]),
                            (mountErrors.name)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_203, _toDisplayString(mountErrors.name), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_204, [
                            _createElementVNode("label", _hoisted_205, _toDisplayString(t('mount_type') || 'Type'), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("select", {
                              id: "mount-type",
                              class: "form-select form-select-sm",
                              "onUpdate:modelValue": $event => ((mountForm.type) = $event),
                              disabled: mountSaving
                            }, [
                              _createElementVNode("option", _hoisted_207, _toDisplayString(t('mount_type_local') || 'Local'), 1 /* TEXT */),
                              _createElementVNode("option", {
                                value: "ftp",
                                disabled: mountOptions.strict
                              }, _toDisplayString(t('mount_type_ftp') || 'FTP') + _toDisplayString(mountOptions.strict ? ' – ' + t('mount_ftp_disabled') : ''), 9 /* TEXT, PROPS */, _hoisted_208),
                              _createElementVNode("option", _hoisted_209, _toDisplayString(t('mount_type_ftps') || 'FTPS'), 1 /* TEXT */),
                              _createElementVNode("option", _hoisted_210, _toDisplayString(t('mount_type_sftp') || 'SFTP'), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_206), [
                              [_vModelSelect, mountForm.type]
                            ])
                          ]),
                          (mountForm.type === 'local')
                            ? (_openBlock(), _createElementBlock("div", _hoisted_211, [
                                _createElementVNode("label", _hoisted_212, _toDisplayString(t('mount_path') || 'Path (Local Server Path)'), 1 /* TEXT */),
                                _withDirectives(_createElementVNode("input", {
                                  id: "mount-path",
                                  type: "text",
                                  class: _normalizeClass(["form-control form-control-sm", mountErrors.path ? 'is-invalid' : '']),
                                  "onUpdate:modelValue": $event => ((mountForm.config.path) = $event),
                                  placeholder: t('mount_path_placeholder') || '/absolute/path/on/server'
                                }, null, 10 /* CLASS, PROPS */, _hoisted_213), [
                                  [_vModelText, mountForm.config.path]
                                ]),
                                (mountErrors.path)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_214, _toDisplayString(mountErrors.path), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true)
                              ]))
                            : _createCommentVNode("v-if", true)
                        ]),
                        allowedTargets
                          ? (_openBlock(), _createElementBlock("div", _hoisted_215, [
                              (allowedTargets.length)
                                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                    _createTextVNode(_toDisplayString(t('mount_allowed_targets')) + " ", 1 /* TEXT */),
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(allowedTargets, (target) => {
                                      return (_openBlock(), _createElementBlock("code", {
                                        key: target,
                                        class: "me-2"
                                      }, _toDisplayString(target), 1 /* TEXT */))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ], 64 /* STABLE_FRAGMENT */))
                                : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                                    _createTextVNode(_toDisplayString(t('mount_no_allowed_targets')), 1 /* TEXT */)
                                  ], 64 /* STABLE_FRAGMENT */))
                            ]))
                          : _createCommentVNode("v-if", true),
                        (mountForm.type !== 'local')
                          ? (_openBlock(), _createElementBlock("div", _hoisted_216, [
                              _createElementVNode("div", _hoisted_217, [
                                _createElementVNode("div", _hoisted_218, [
                                  _createElementVNode("label", _hoisted_219, _toDisplayString(t('mount_host') || 'Host'), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    id: "mount-host",
                                    type: "text",
                                    class: _normalizeClass(["form-control form-control-sm", mountErrors.host ? 'is-invalid' : '']),
                                    "onUpdate:modelValue": $event => ((mountForm.config.host) = $event),
                                    placeholder: t('mount_host_placeholder') || 'example.com'
                                  }, null, 10 /* CLASS, PROPS */, _hoisted_220), [
                                    [_vModelText, mountForm.config.host]
                                  ]),
                                  (mountErrors.host)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_221, _toDisplayString(mountErrors.host), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createElementVNode("div", _hoisted_222, [
                                  _createElementVNode("label", _hoisted_223, _toDisplayString(t('mount_port') || 'Port'), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    id: "mount-port",
                                    type: "number",
                                    class: "form-control form-control-sm",
                                    "onUpdate:modelValue": $event => ((mountForm.config.port) = $event),
                                    min: "1",
                                    max: "65535"
                                  }, null, 8 /* PROPS */, _hoisted_224), [
                                    [
                                      _vModelText,
                                      mountForm.config.port,
                                      void 0,
                                      { number: true }
                                    ]
                                  ])
                                ]),
                                _createElementVNode("div", _hoisted_225, [
                                  _createElementVNode("label", _hoisted_226, _toDisplayString(t('mount_root') || 'Root Path'), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    id: "mount-root",
                                    type: "text",
                                    class: "form-control form-control-sm",
                                    "onUpdate:modelValue": $event => ((mountForm.config.root) = $event),
                                    placeholder: t('mount_root_placeholder') || '/'
                                  }, null, 8 /* PROPS */, _hoisted_227), [
                                    [_vModelText, mountForm.config.root]
                                  ])
                                ])
                              ]),
                              (mountForm.type === 'sftp')
                                ? (_openBlock(), _createElementBlock("div", _hoisted_228, [
                                    _createElementVNode("div", _hoisted_229, [
                                      _createElementVNode("label", _hoisted_230, _toDisplayString(t('mount_host_key_fingerprint') || 'SFTP host-key fingerprint'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("input", {
                                        id: "mount-host-key-fingerprint",
                                        type: "text",
                                        required: mountOptions.strict,
                                        class: "form-control form-control-sm",
                                        "onUpdate:modelValue": $event => ((mountForm.config.host_key_fingerprint) = $event),
                                        placeholder: "SHA256:...",
                                        autocomplete: "off",
                                        spellcheck: "false"
                                      }, null, 8 /* PROPS */, _hoisted_231), [
                                        [_vModelText, mountForm.config.host_key_fingerprint]
                                      ]),
                                      (mountErrors.fingerprint)
                                        ? (_openBlock(), _createElementBlock("div", _hoisted_232, _toDisplayString(mountErrors.fingerprint), 1 /* TEXT */))
                                        : _createCommentVNode("v-if", true),
                                      _createElementVNode("div", _hoisted_233, _toDisplayString(t(mountOptions.strict ? 'mount_fingerprint_required' : 'mount_fingerprint_recommended')), 1 /* TEXT */)
                                    ])
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (mountForm.type === 'ftps')
                                ? (_openBlock(), _createElementBlock("div", _hoisted_234, [
                                    _createElementVNode("div", _hoisted_235, [
                                      _createElementVNode("label", _hoisted_236, _toDisplayString(t('mount_tls_spki_pin') || 'FTPS certificate SHA-256 pin (optional)'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("input", {
                                        id: "mount-tls-spki-pin",
                                        type: "text",
                                        class: "form-control form-control-sm",
                                        "onUpdate:modelValue": $event => ((mountForm.config.tls_spki_pin) = $event),
                                        placeholder: "AA:BB:...",
                                        autocomplete: "off",
                                        spellcheck: "false"
                                      }, null, 8 /* PROPS */, _hoisted_237), [
                                        [_vModelText, mountForm.config.tls_spki_pin]
                                      ]),
                                      _createElementVNode("div", _hoisted_238, _toDisplayString(t('mount_tls_spki_pin_hint') || 'The system CA store is always checked in strict mode.'), 1 /* TEXT */)
                                    ])
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (mountForm.type === 'sftp')
                                ? (_openBlock(), _createElementBlock("div", _hoisted_239, [
                                    _createElementVNode("div", _hoisted_240, [
                                      _createElementVNode("label", _hoisted_241, _toDisplayString(t('mount_auth_method') || 'Authentication'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("select", {
                                        id: "mount-auth-method",
                                        class: "form-select form-select-sm",
                                        "onUpdate:modelValue": $event => ((mountForm.config.auth_method) = $event)
                                      }, [
                                        _createElementVNode("option", _hoisted_243, _toDisplayString(t('mount_auth_password') || 'Password'), 1 /* TEXT */),
                                        _createElementVNode("option", _hoisted_244, _toDisplayString(t('mount_auth_private_key') || 'Public key'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_242), [
                                        [_vModelSelect, mountForm.config.auth_method]
                                      ])
                                    ])
                                  ]))
                                : _createCommentVNode("v-if", true),
                              (mountForm.type === 'sftp' && mountForm.config.auth_method === 'private_key')
                                ? (_openBlock(), _createElementBlock("div", _hoisted_245, [
                                    _createElementVNode("div", _hoisted_246, [
                                      _createElementVNode("label", _hoisted_247, _toDisplayString(t('mount_private_key') || 'Private key'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("textarea", {
                                        id: "mount-private-key",
                                        class: "form-control form-control-sm font-monospace",
                                        rows: "4",
                                        "onUpdate:modelValue": $event => ((mountForm.config.private_key) = $event),
                                        placeholder: mountForm.hasPrivateKey ? (t('mount_private_key_keep') || 'Leave blank to keep current key') : '-----BEGIN OPENSSH PRIVATE KEY-----'
                                      }, null, 8 /* PROPS */, _hoisted_248), [
                                        [_vModelText, mountForm.config.private_key]
                                      ])
                                    ]),
                                    _createElementVNode("div", _hoisted_249, [
                                      _createElementVNode("label", _hoisted_250, _toDisplayString(t('mount_public_key') || 'Public key'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("textarea", {
                                        id: "mount-public-key",
                                        class: "form-control form-control-sm font-monospace",
                                        rows: "4",
                                        "onUpdate:modelValue": $event => ((mountForm.config.public_key) = $event),
                                        placeholder: mountForm.hasPublicKey ? (t('mount_public_key_keep') || 'Leave blank to keep current key') : 'ssh-ed25519 AAAA...'
                                      }, null, 8 /* PROPS */, _hoisted_251), [
                                        [_vModelText, mountForm.config.public_key]
                                      ])
                                    ]),
                                    _createElementVNode("div", _hoisted_252, [
                                      _createElementVNode("label", _hoisted_253, _toDisplayString(t('mount_private_key_passphrase') || 'Private-key passphrase'), 1 /* TEXT */),
                                      _withDirectives(_createElementVNode("input", {
                                        id: "mount-private-key-passphrase",
                                        type: "password",
                                        class: "form-control form-control-sm",
                                        "onUpdate:modelValue": $event => ((mountForm.config.private_key_passphrase) = $event),
                                        autocomplete: "new-password"
                                      }, null, 8 /* PROPS */, _hoisted_254), [
                                        [_vModelText, mountForm.config.private_key_passphrase]
                                      ])
                                    ])
                                  ]))
                                : _createCommentVNode("v-if", true),
                              _createElementVNode("div", _hoisted_255, [
                                _createElementVNode("div", _hoisted_256, [
                                  _createElementVNode("label", _hoisted_257, _toDisplayString(t('mount_user') || 'Username'), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    id: "mount-user",
                                    type: "text",
                                    class: _normalizeClass(["form-control form-control-sm", mountErrors.user ? 'is-invalid' : '']),
                                    "onUpdate:modelValue": $event => ((mountForm.config.user) = $event),
                                    placeholder: t('mount_user_placeholder') || 'user'
                                  }, null, 10 /* CLASS, PROPS */, _hoisted_258), [
                                    [_vModelText, mountForm.config.user]
                                  ]),
                                  (mountErrors.user)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_259, _toDisplayString(mountErrors.user), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createElementVNode("div", _hoisted_260, [
                                  _createElementVNode("label", _hoisted_261, _toDisplayString(t('mount_pass') || 'Password'), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    id: "mount-pass",
                                    type: "password",
                                    class: _normalizeClass(["form-control form-control-sm", mountErrors.pass ? 'is-invalid' : '']),
                                    "onUpdate:modelValue": $event => ((mountForm.config.pass) = $event),
                                    placeholder: mountForm.hasStoredPass ? (t('mount_pass_keep') || 'Leave blank to keep current password') : (t('password_placeholder') || '••••••••'),
                                    autocomplete: "new-password",
                                    disabled: mountForm.type === 'sftp' && mountForm.config.auth_method === 'private_key'
                                  }, null, 10 /* CLASS, PROPS */, _hoisted_262), [
                                    [_vModelText, mountForm.config.pass]
                                  ]),
                                  (mountErrors.pass)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_263, _toDisplayString(mountErrors.pass), 1 /* TEXT */))
                                    : (mountForm.hasStoredPass)
                                      ? (_openBlock(), _createElementBlock("div", _hoisted_264, _toDisplayString(t('mount_pass_keep_hint') || 'Leave the password empty to keep the existing one.'), 1 /* TEXT */))
                                      : _createCommentVNode("v-if", true)
                                ])
                              ])
                            ]))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_265, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm",
                            onClick: testMount,
                            disabled: mountTesting || mountSaving || !canTestMount
                          }, [
                            mountTesting
                              ? (_openBlock(), _createElementBlock("span", _hoisted_267))
                              : _createCommentVNode("v-if", true),
                            _createTextVNode(" " + _toDisplayString(t('test_connection') || 'Test connection'), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_266),
                          _createElementVNode("button", {
                            type: "button",
                            class: "btn btn-primary btn-sm",
                            onClick: saveMount,
                            disabled: mountSaving || !canSubmitMount
                          }, [
                            mountSaving
                              ? (_openBlock(), _createElementBlock("span", _hoisted_269))
                              : _createCommentVNode("v-if", true),
                            _createTextVNode(" " + _toDisplayString(mountMode === 'edit' ? (t('mount_save') || 'Save Mount') : (t('mount_add') || 'Add Mount')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_268)
                        ])
                      ])
                    ])
                  ]))
            ], 512 /* NEED_PATCH */), [
              [_vShow, activeTab === 'mounts']
            ])
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    setup() {
        const { ref, reactive, computed, onMounted, watch, nextTick } = Vue;
        const details = ref({});
        const loading = ref(false);
        const activeTab = ref('general');
        const remoteSession = Boolean(window.remoteSession);
        const messages = [];
        /** Results of the security section. The next action clears them, so an old error never stands next to a new result. */
        const notices = {
            create() {
                messages.push(reactive({ type: '', text: '' }));
                return messages.at(-1);
            },
            clear() {
                for (const message of messages) Object.assign(message, { type: '', text: '' });
            }
        };

        const availableLocales = computed(() => i18n.availableLocaleOptions || []);
        const selectedLocale = ref(i18n.locale || (typeof i18n.preferredLocale === 'function' ? i18n.preferredLocale() : 'en'));

        const email = ref('');
        const emailSaving = ref(false);
        const emailMessage = ref({});
        const forcePasswordChange = ref(!!window.forcePasswordChange);
        const showPassword = reactive({ current: false, new: false, confirm: false });
        const profileTabKey = 'extplorer_profile_tab';
        let modalInstance = null;
        let modalEl = null;
        let lastActiveElement = null;

        const canMount = computed(() => {
            const perms = window.userPermissions || [];
            return perms.includes('*') || perms.includes('mount_external');
        });

        const validTabs = computed(() => (canMount.value ? ['general', 'security', 'mounts'] : ['general', 'security']));
        const normalizeTab = (tab) => (validTabs.value.includes(tab) ? tab : 'general');
        const readStoredTab = () => {
            try {
                const stored = localStorage.getItem(profileTabKey);
                if (stored) {
                    return normalizeTab(stored);
                }
            } catch (e) {
                // Ignore storage failures
            }
            return 'general';
        };
        const persistTab = (tab) => {
            try {
                localStorage.setItem(profileTabKey, tab);
            } catch (e) {
                // Ignore storage failures
            }
        };

        const loadDetails = async () => {
            loading.value = true;
            try {
                details.value = await Api.get('profile/details');
                email.value = details.value.email || '';
                emailMessage.value = {};
            } catch (e) {
                console.error(e);
            } finally {
                loading.value = false;
            }
        };

        const saveEmail = async () => {
            emailSaving.value = true;
            try {
                const saved = await Api.put('profile/email', { email: email.value.trim() });
                details.value.email = email.value = saved.email;
                emailMessage.value = { type: 'success', text: t(saved.email ? 'profile_email_saved' : 'profile_email_removed') };
            } catch (error) {
                emailMessage.value = { type: 'error', text: error.message };
            } finally {
                emailSaving.value = false;
                await nextTick();
                document.getElementById('profile-email')?.focus();
            }
        };

        /** Until a required new password was set, the server answered everything else with an error. */
        const reloadAccount = async () => {
            await loadDetails();
            await loadCredentials();
            if (typeof store !== 'undefined') store.reload();
        };

        const setTab = async (tab, options = {}) => {
            const { persist = true } = options;
            const nextTab = normalizeTab(tab);
            activeTab.value = nextTab;
            notices.clear();
            if (persist && !forcePasswordChange.value) {
                persistTab(nextTab);
            }
            if (nextTab === 'mounts') {
                resetMountMessages();
                await loadMounts();
            } else if (nextTab === 'security' && !forcePasswordChange.value) {
                await loadCredentials();
            }
        };

        const copyText = (text) => AppDialogs.copyText(text);

        const updateLocale = async () => {
            const nextLocale = selectedLocale.value || 'en';
            try {
                await i18n.setLocale(nextLocale);
            } catch (e) {
                Swal.fire(i18n.t('error'), i18n.t('language_not_stored', { reason: e.message }), 'error');
                return;
            } finally {
                selectedLocale.value = i18n.locale;
            }
            Swal.fire({
                icon: 'success',
                title: t('language_updated') || 'Language updated',
                timer: 1200,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        };

        watch(() => i18n.locale, (val) => {
            if (val && selectedLocale.value !== val) {
                selectedLocale.value = val;
            }
        });

        watch(canMount, (allowed) => {
            if (!allowed && activeTab.value === 'mounts') {
                setTab('general', { persist: false });
            }
        });

        const { mountOptions, allowedTargets, mounts, mountsLoading, mountSaving, mountTesting, mountRemovingId, mountMode, editingMountId, mountMessage, mountTestResult, mountErrors, mountForm, clearMountErrors, resetMountMessages, resetMountForm, setMountMessage, loadMounts, validateMountForm, canSubmitMount, canTestMount, startEditMount, cancelEditMount, saveMount, testMount, removeMount, mountSummary, mountTypeLabel } = useProfileMounts(t);
        const { webDavCredentials, webDavLabel, webDavSecret, webDavLoading, webDavMessage, loadWebDavCredentials, createWebDavCredential, deleteWebDavCredential, copyWebDavSecret, formatCredentialDate } = useProfileWebDav(t, copyText, notices);
        const { deviceSessions, deviceSessionsLoading, deviceSessionsMessage, loadDeviceSessions, deviceSessionName, endDeviceSession, endOtherSessions } = useProfileSessions(t, notices);
        /** Changing the password or the second step also ends other sessions and app passwords. */
        const loadCredentials = () => Promise.all([loadDeviceSessions(), details.value.webdav_enabled !== false ? loadWebDavCredentials() : null]);
        const { passwordForm, passwordSaving, passwordMessage, twoFaMessage, twoFaLoading, setup, disable2faState, passwordChecks, passwordStrength, passwordTouched, passwordMismatch, passwordUnchanged, passwordInvalidMessage, passwordInvalid, twoFaStepperVisible, twoFaStepClass, canSubmitDisable2fa, setTwoFaMessage, setPasswordMessage, updatePassword, start2faSetup, renewRecoveryCodes, cancel2faSetup, finish2faSetup, openDisable2fa, closeDisable2fa, submitDisable2fa, copySecret, copyRecoveryCodes, downloadRecoveryCodes, completeRecoveryCodes } = useProfileSecurity(t, details, forcePasswordChange, loadCredentials, copyText, reloadAccount, notices, () => {
            modalInstance?.hide();
            AppDialogs.showToast(t('password_updated'));
        });

        const open = async (tab = null) => {
            lastActiveElement = document.activeElement;
            await loadDetails();
            if (forcePasswordChange.value) {
                await setTab('security', { persist: false });
            } else if (tab) {
                await setTab(tab);
            } else {
                await setTab(readStoredTab(), { persist: false });
            }
            if (!modalInstance) {
                modalInstance = new bootstrap.Modal(modalEl, {
                    // While a new password is required, the listener below keeps the dialog open.
                    backdrop: 'static',
                });
            }
            modalInstance.show();
            await nextTick();
            const panelId = activeTab.value === 'general' ? 'profile-panel-general' : activeTab.value === 'security' ? 'profile-panel-security' : 'profile-panel-mounts';
            const panel = document.getElementById(panelId);
            panel?.focus();
        };

        /** Recovery codes and app passwords are shown only once. */
        const askBeforeClosing = async () => {
            const codes = setup.recoveryCodes.length > 0;
            const { isConfirmed } = await Swal.fire({
                icon: 'warning', title: t(codes ? 'recovery_codes_close_title' : 'webdav_secret_close_title'), text: t(codes ? 'recovery_codes_close_text' : 'secret_close_text'),
                showCancelButton: true, focusCancel: true, confirmButtonText: t('secret_close_confirm'), cancelButtonText: t('cancel')
            });
            if (!isConfirmed) return;
            completeRecoveryCodes();
            webDavSecret.value = '';
            modalInstance.hide();
        };

        onMounted(() => {
            modalEl = document.getElementById('userProfileModal');
            if (!modalEl) return;

            modalEl.addEventListener('hide.bs.modal', (event) => {
                if (forcePasswordChange.value) {
                    event.preventDefault();
                } else if (setup.recoveryCodes.length || webDavSecret.value) {
                    event.preventDefault();
                    askBeforeClosing();
                }
            });

            modalEl.addEventListener('hidden.bs.modal', () => {
                const fallback = document.querySelector('[data-testid="user-menu"]')
                    || document.querySelector('[data-testid="admin-user-menu"]')
                    || document.querySelector('.navbar-brand');
                if (lastActiveElement && document.contains(lastActiveElement) && lastActiveElement.getClientRects().length > 0 && typeof lastActiveElement.focus === 'function') {
                    lastActiveElement.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        const roleLabel = (name) => ({ admin: t('role_name_admin'), user: t('role_name_user') }[name] || name);
        return {
            roleLabel,
            activeTab,
            availableLocales,
            selectedLocale,
            updateLocale,
            details,
            remoteSession, email, emailSaving, emailMessage, saveEmail,
            loading,
            passwordForm,
            showPassword,
            passwordSaving,
            passwordMessage,
            passwordChecks,
            passwordStrength,
            passwordTouched, passwordUnchanged,
            passwordMismatch,
            passwordInvalid,
            passwordInvalidMessage,
            setup,
            twoFaLoading,
            twoFaMessage,
            twoFaStepperVisible,
            twoFaStepClass,
            disable2faState,
            deviceSessions, deviceSessionsLoading, deviceSessionsMessage, deviceSessionName, endDeviceSession, endOtherSessions,
            webDavCredentials,
            webDavLabel,
            webDavSecret,
            webDavLoading,
            webDavMessage,
            canSubmitDisable2fa,
            canMount,
            mounts,
            mountsLoading,
            mountForm,
            mountMode,
            mountSaving,
            mountTesting,
            mountRemovingId,
            mountMessage,
            mountTestResult,
            mountErrors,
            canSubmitMount,
            canTestMount,
            setTab,
            mountOptions, allowedTargets,
            loadMounts,
            saveMount,
            testMount,
            removeMount,
            startEditMount,
            cancelEditMount,
            updatePassword,
            touchOnly: window.matchMedia('(hover: none) and (pointer: coarse)').matches, start2faSetup, renewRecoveryCodes,
            cancel2faSetup,
            finish2faSetup,
            openDisable2fa,
            closeDisable2fa,
            submitDisable2fa,
            createWebDavCredential,
            deleteWebDavCredential,
            copyWebDavSecret,
            formatCredentialDate,
            copySecret,
            copyRecoveryCodes,
            downloadRecoveryCodes,
            completeRecoveryCodes,
            mountSummary,
            mountTypeLabel,
            open,
            forcePasswordChange,
            t,
        };
    },
};

function t(key, params = {}) {
    return i18n.t(key, params);
}
