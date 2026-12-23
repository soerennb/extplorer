const appTemplateRender = ((Vue) => {
const _Vue = Vue
const { createVNode: _createVNode, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = ["onClick"]
const _hoisted_2 = {
  class: "visually-hidden",
  role: "status",
  "data-testid": "announcement"
}
const _hoisted_3 = ["aria-label"]
const _hoisted_4 = { class: "container-fluid" }
const _hoisted_5 = ["aria-label"]
const _hoisted_6 = ["href", "aria-label"]
const _hoisted_7 = ["src"]
const _hoisted_8 = ["onClick", "aria-expanded", "title", "aria-label"]
const _hoisted_9 = { class: "mobile-current-path-text" }
const _hoisted_10 = {
  key: 0,
  class: "ri-arrow-down-s-line ms-1",
  "aria-hidden": "true"
}
const _hoisted_11 = {
  class: "d-flex align-items-center text-white me-3 desktop-path",
  "data-testid": "current-path"
}
const _hoisted_12 = { class: "me-2 text-white-50" }
const _hoisted_13 = ["aria-label"]
const _hoisted_14 = { class: "breadcrumb mb-0" }
const _hoisted_15 = { class: "breadcrumb-item" }
const _hoisted_16 = ["onClick", "aria-label", "title"]
const _hoisted_17 = ["aria-current", "aria-label", "title", "onClick"]
const _hoisted_18 = {
  key: 0,
  class: "me-3 navbar-search"
}
const _hoisted_19 = { class: "input-group input-group-sm" }
const _hoisted_20 = ["placeholder", "aria-label", "onUpdate:modelValue", "onInput", "onKeyup", "onKeydown"]
const _hoisted_21 = ["onClick", "aria-label", "title"]
const _hoisted_22 = ["onClick", "aria-label"]
const _hoisted_23 = { class: "d-flex align-items-center gap-2 navbar-nav-tools" }
const _hoisted_24 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_25 = { class: "d-none d-xl-inline" }
const _hoisted_26 = ["onClick", "aria-label", "title"]
const _hoisted_27 = ["onClick", "aria-label", "title"]
const _hoisted_28 = ["onClick", "aria-label", "title"]
const _hoisted_29 = ["aria-label"]
const _hoisted_30 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_31 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_32 = { class: "dropdown" }
const _hoisted_33 = ["aria-label"]
const _hoisted_34 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_35 = ["href", "onClick"]
const _hoisted_36 = { key: 0 }
const _hoisted_37 = ["href"]
const _hoisted_38 = ["onClick"]
const _hoisted_39 = { key: 1 }
const _hoisted_40 = ["onClick"]
const _hoisted_41 = ["onClick"]
const _hoisted_42 = { class: "flex-grow-1" }
const _hoisted_43 = { class: "dropdown-header" }
const _hoisted_44 = ["aria-pressed", "onClick"]
const _hoisted_45 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_46 = ["aria-pressed", "onClick"]
const _hoisted_47 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_48 = ["aria-pressed", "onClick"]
const _hoisted_49 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_50 = { key: 2 }
const _hoisted_51 = ["onClick"]
const _hoisted_52 = ["onClick"]
const _hoisted_53 = {
  id: "mobileBreadcrumbPanel",
  class: "mobile-breadcrumb-panel d-lg-none border-bottom bg-body px-3 py-2"
}
const _hoisted_54 = ["aria-label"]
const _hoisted_55 = { class: "breadcrumb mb-0 flex-wrap" }
const _hoisted_56 = { class: "breadcrumb-item" }
const _hoisted_57 = ["onClick"]
const _hoisted_58 = ["aria-current", "onClick"]
const _hoisted_59 = ["onMousedown"]
const _hoisted_60 = ["aria-label"]
const _hoisted_61 = { class: "command-palette-search input-group input-group-lg" }
const _hoisted_62 = ["onUpdate:modelValue", "placeholder", "aria-label", "aria-expanded", "aria-activedescendant", "onKeydown"]
const _hoisted_63 = ["onClick", "aria-label"]
const _hoisted_64 = {
  id: "commandPaletteList",
  class: "command-palette-list py-1",
  role: "listbox"
}
const _hoisted_65 = ["id", "aria-selected", "disabled", "onMouseenter", "onClick"]
const _hoisted_66 = { class: "command-palette-icon" }
const _hoisted_67 = { class: "flex-grow-1" }
const _hoisted_68 = { class: "d-block fw-semibold" }
const _hoisted_69 = {
  key: 0,
  class: "d-block small text-muted"
}
const _hoisted_70 = {
  key: 0,
  class: "command-palette-shortcut"
}
const _hoisted_71 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_72 = {
  key: 0,
  class: "command-palette-footnote small text-muted border-top px-3 py-2"
}
const _hoisted_73 = {
  key: 0,
  class: "btn-group d-none d-sm-inline-flex app-toolbar-new"
}
const _hoisted_74 = ["onClick", "disabled", "title"]
const _hoisted_75 = { class: "d-none d-md-inline" }
const _hoisted_76 = ["disabled", "aria-label", "title"]
const _hoisted_77 = {
  key: 1,
  class: "dropdown-menu shadow"
}
const _hoisted_78 = ["onClick"]
const _hoisted_79 = ["onClick"]
const _hoisted_80 = ["onClick", "disabled", "title"]
const _hoisted_81 = ["onClick", "aria-pressed", "title"]
const _hoisted_82 = { class: "d-none d-md-inline" }
const _hoisted_83 = ["onClick", "aria-label", "title"]
const _hoisted_84 = { class: "d-none d-md-inline" }
const _hoisted_85 = ["onClick", "disabled", "title"]
const _hoisted_86 = { class: "d-none d-md-inline" }
const _hoisted_87 = {
  key: 0,
  class: "badge bg-success"
}
const _hoisted_88 = { class: "dropdown" }
const _hoisted_89 = ["aria-label", "title"]
const _hoisted_90 = { class: "d-none d-xl-inline" }
const _hoisted_91 = { class: "dropdown-menu shadow" }
const _hoisted_92 = ["aria-current", "onClick"]
const _hoisted_93 = { class: "flex-grow-1" }
const _hoisted_94 = {
  key: 1,
  class: "visually-hidden"
}
const _hoisted_95 = ["onClick", "aria-pressed", "title"]
const _hoisted_96 = { class: "d-none d-xl-inline" }
const _hoisted_97 = { class: "dropdown app-toolbar-overflow d-none d-sm-inline-flex" }
const _hoisted_98 = ["aria-label"]
const _hoisted_99 = { class: "d-none" }
const _hoisted_100 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_101 = {
  key: 0,
  class: "d-sm-none"
}
const _hoisted_102 = ["onClick", "disabled"]
const _hoisted_103 = {
  key: 1,
  class: "d-sm-none"
}
const _hoisted_104 = ["onClick", "disabled"]
const _hoisted_105 = { class: "dropdown-header" }
const _hoisted_106 = ["disabled", "onClick"]
const _hoisted_107 = { key: 2 }
const _hoisted_108 = ["disabled", "onClick"]
const _hoisted_109 = { class: "flex-grow-1" }
const _hoisted_110 = { key: 3 }
const _hoisted_111 = ["disabled", "onClick"]
const _hoisted_112 = { key: 4 }
const _hoisted_113 = ["disabled", "onClick"]
const _hoisted_114 = ["disabled", "onClick"]
const _hoisted_115 = { key: 5 }
const _hoisted_116 = { class: "dropdown-header" }
const _hoisted_117 = { key: 6 }
const _hoisted_118 = ["disabled", "onClick"]
const _hoisted_119 = { key: 7 }
const _hoisted_120 = ["disabled", "onClick"]
const _hoisted_121 = { class: "dropdown-header" }
const _hoisted_122 = ["disabled", "onClick"]
const _hoisted_123 = ["disabled", "onClick"]
const _hoisted_124 = { class: "dropdown-header" }
const _hoisted_125 = ["aria-pressed", "onClick"]
const _hoisted_126 = { class: "flex-grow-1" }
const _hoisted_127 = {
  key: 0,
  class: "ri-check-line ms-2",
  "aria-hidden": "true"
}
const _hoisted_128 = ["onClick", "aria-label"]
const _hoisted_129 = { class: "d-flex align-items-center text-danger-emphasis fw-bold me-auto" }
const _hoisted_130 = ["onClick", "aria-pressed", "title"]
const _hoisted_131 = { class: "d-none d-md-inline" }
const _hoisted_132 = ["onClick", "aria-label", "title"]
const _hoisted_133 = { class: "d-none d-md-inline" }
const _hoisted_134 = ["onClick", "disabled"]
const _hoisted_135 = ["aria-label"]
const _hoisted_136 = { class: "upload-tray-text" }
const _hoisted_137 = ["aria-label", "aria-valuenow"]
const _hoisted_138 = {
  key: 1,
  class: "upload-tray-text text-danger-emphasis me-auto",
  role: "alert"
}
const _hoisted_139 = ["onClick"]
const _hoisted_140 = ["onClick"]
const _hoisted_141 = ["onClick", "onContextmenu", "onDragover", "onDragleave", "onDrop"]
const _hoisted_142 = { class: "drag-operation-indicator-icon" }
const _hoisted_143 = ["aria-label"]
const _hoisted_144 = { class: "offcanvas-header d-lg-none" }
const _hoisted_145 = { class: "h5 offcanvas-title" }
const _hoisted_146 = ["aria-label"]
const _hoisted_147 = { class: "offcanvas-body d-flex flex-column p-0" }
const _hoisted_148 = {
  key: 0,
  class: "mb-4 px-2 d-grid"
}
const _hoisted_149 = ["onClick"]
const _hoisted_150 = { class: "mb-4" }
const _hoisted_151 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_152 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_153 = ["onClick", "aria-label", "title"]
const _hoisted_154 = {
  key: 0,
  class: "small text-muted px-2"
}
const _hoisted_155 = ["onClick"]
const _hoisted_156 = { class: "text-truncate" }
const _hoisted_157 = ["onClick", "aria-label", "title"]
const _hoisted_158 = {
  key: 1,
  class: "mb-4"
}
const _hoisted_159 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_160 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_161 = ["onClick", "aria-label", "title"]
const _hoisted_162 = ["onClick"]
const _hoisted_163 = { class: "text-truncate" }
const _hoisted_164 = ["onClick", "aria-label", "title"]
const _hoisted_165 = { class: "h6 small fw-bold text-uppercase text-muted mb-2 px-2" }
const _hoisted_166 = ["aria-label"]
const _hoisted_167 = { class: "sidebar-places px-2 d-grid gap-1" }
const _hoisted_168 = ["onClick"]
const _hoisted_169 = ["aria-current", "onClick"]
const _hoisted_170 = ["onClick"]
const _hoisted_171 = ["onClick", "onContextmenu"]
const _hoisted_172 = {
  class: "visually-hidden",
  tabindex: "-1"
}
const _hoisted_173 = {
  key: 0,
  class: "mobile-search-panel d-lg-none border-bottom bg-body p-2",
  role: "search"
}
const _hoisted_174 = { class: "d-flex align-items-center gap-2" }
const _hoisted_175 = { class: "input-group input-group-sm flex-grow-1" }
const _hoisted_176 = ["placeholder", "aria-label", "onUpdate:modelValue", "onInput", "onKeyup"]
const _hoisted_177 = ["onClick", "aria-label", "title"]
const _hoisted_178 = ["onClick", "aria-label"]
const _hoisted_179 = ["onClick", "aria-label", "title"]
const _hoisted_180 = {
  key: 1,
  class: "d-flex flex-wrap align-items-center gap-2 px-3 pt-2 small text-muted"
}
const _hoisted_181 = { role: "status" }
const _hoisted_182 = ["aria-label"]
const _hoisted_183 = ["aria-pressed", "onClick"]
const _hoisted_184 = ["aria-pressed", "onClick"]
const _hoisted_185 = ["onClick"]
const _hoisted_186 = {
  key: 2,
  class: "alert alert-warning small py-2 mx-3 mt-2 mb-0",
  role: "status",
  "data-testid": "search-skipped"
}
const _hoisted_187 = {
  key: 3,
  class: "position-absolute top-50 start-50 translate-middle"
}
const _hoisted_188 = ["aria-label"]
const _hoisted_189 = {
  key: 4,
  class: "alert alert-danger m-3 d-flex flex-wrap align-items-center gap-2",
  role: "alert"
}
const _hoisted_190 = { class: "me-auto" }
const _hoisted_191 = ["onClick"]
const _hoisted_192 = ["onClick"]
const _hoisted_193 = { key: 5 }
const _hoisted_194 = {
  key: 0,
  class: "alert alert-warning mx-3 mt-3 mb-0 d-flex flex-wrap align-items-center gap-2",
  role: "alert",
  "data-testid": "stale-list"
}
const _hoisted_195 = { class: "me-auto" }
const _hoisted_196 = ["onClick"]
const _hoisted_197 = ["onClick"]
const _hoisted_198 = {
  key: 2,
  class: "small text-muted px-3 pt-3 mb-0",
  "data-testid": "root-hint"
}
const _hoisted_199 = {
  key: 3,
  class: "d-flex flex-column align-items-center justify-content-center w-100 text-muted py-5 my-5 empty-state"
}
const _hoisted_200 = { class: "bg-body-secondary rounded-circle d-flex align-items-center justify-content-center mb-4 empty-state-icon" }
const _hoisted_201 = { class: "h4 fw-normal mb-3" }
const _hoisted_202 = { class: "mb-5 text-center px-4 empty-state-text" }
const _hoisted_203 = ["onClick"]
const _hoisted_204 = {
  key: 1,
  class: "d-flex flex-wrap justify-content-center gap-2"
}
const _hoisted_205 = ["onClick"]
const _hoisted_206 = ["onClick"]
const _hoisted_207 = {
  key: 2,
  class: "small text-muted mt-3 mb-0 needs-mouse"
}
const _hoisted_208 = { key: 4 }
const _hoisted_209 = ["aria-label"]
const _hoisted_210 = {
  key: 0,
  class: "list-view-header-table",
  role: "rowgroup"
}
const _hoisted_211 = {
  class: "list-view-header text-muted border-bottom px-3 py-2 small fw-bold user-select-none w-100",
  role: "row"
}
const _hoisted_212 = ["aria-sort"]
const _hoisted_213 = ["onClick"]
const _hoisted_214 = ["aria-sort"]
const _hoisted_215 = ["onClick"]
const _hoisted_216 = ["aria-sort"]
const _hoisted_217 = ["onClick"]
const _hoisted_218 = {
  class: "file-items",
  role: "rowgroup"
}
const _hoisted_219 = {
  class: "file-icon position-relative",
  "aria-hidden": "true"
}
const _hoisted_220 = ["src", "onError"]
const _hoisted_221 = {
  key: 2,
  class: "file-select-mark",
  "aria-hidden": "true"
}
const _hoisted_222 = ["title"]
const _hoisted_223 = {
  key: 0,
  class: "visually-hidden"
}
const _hoisted_224 = { class: "file-name-text" }
const _hoisted_225 = {
  key: 1,
  class: "visually-hidden"
}
const _hoisted_226 = ["title"]
const _hoisted_227 = { class: "shared-pill-label" }
const _hoisted_228 = {
  key: 3,
  class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle ms-1 mount-badge"
}
const _hoisted_229 = ["onClick", "aria-label", "title"]
const _hoisted_230 = {
  key: 5,
  class: "file-meta-line d-md-none tabular-nums"
}
const _hoisted_231 = ["title", "onClick", "onDblclick"]
const _hoisted_232 = {
  key: 7,
  class: "trash-item-meta small text-muted"
}
const _hoisted_233 = { class: "fw-semibold" }
const _hoisted_234 = ["title"]
const _hoisted_235 = ["title"]
const _hoisted_236 = ["onClick", "aria-label", "title"]
const _hoisted_237 = { class: "trash-restore-label" }
const _hoisted_238 = {
  class: "file-meta-col size-col tabular-nums",
  role: "gridcell"
}
const _hoisted_239 = ["title"]
const _hoisted_240 = {
  key: 1,
  class: "grid-file-meta small text-muted tabular-nums",
  role: "gridcell"
}
const _hoisted_241 = ["onClick"]
const _hoisted_242 = ["role", "aria-modal", "onKeydown", "onClick"]
const _hoisted_243 = { class: "d-flex align-items-center justify-content-between gap-2 mb-3" }
const _hoisted_244 = {
  id: "detailsPaneTitle",
  class: "h6 mb-0"
}
const _hoisted_245 = ["onClick", "aria-label"]
const _hoisted_246 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_247 = { key: 1 }
const _hoisted_248 = { class: "details-preview rounded d-flex align-items-center justify-content-center mb-3 overflow-hidden" }
const _hoisted_249 = ["src", "alt"]
const _hoisted_250 = { class: "d-flex align-items-start justify-content-between gap-2 mb-3" }
const _hoisted_251 = { class: "min-w-0" }
const _hoisted_252 = { class: "fw-semibold text-break" }
const _hoisted_253 = { class: "small text-muted text-break" }
const _hoisted_254 = ["onClick", "aria-label", "title"]
const _hoisted_255 = { class: "row small mb-3" }
const _hoisted_256 = { class: "col-5" }
const _hoisted_257 = ["title"]
const _hoisted_258 = { class: "col-5" }
const _hoisted_259 = { class: "col-7" }
const _hoisted_260 = { class: "col-5" }
const _hoisted_261 = { class: "col-7" }
const _hoisted_262 = { class: "col-5" }
const _hoisted_263 = ["title"]
const _hoisted_264 = { class: "col-5" }
const _hoisted_265 = { class: "col-7" }
const _hoisted_266 = { class: "details-section-label" }
const _hoisted_267 = ["aria-label"]
const _hoisted_268 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_269 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_270 = { class: "d-grid gap-2" }
const _hoisted_271 = ["onClick"]
const _hoisted_272 = ["onClick", "disabled"]
const _hoisted_273 = ["onClick"]
const _hoisted_274 = { class: "app-footer" }
const _hoisted_275 = ["aria-label"]
const _hoisted_276 = {
  class: "selection-dock-count",
  "aria-live": "polite"
}
const _hoisted_277 = ["onClick"]
const _hoisted_278 = ["onClick", "aria-label", "title"]
const _hoisted_279 = { class: "selection-dock-clear-label" }
const _hoisted_280 = { class: "selection-dock-actions" }
const _hoisted_281 = ["onClick", "aria-label"]
const _hoisted_282 = { class: "selection-dock-label" }
const _hoisted_283 = ["onClick", "aria-label"]
const _hoisted_284 = { class: "selection-dock-label" }
const _hoisted_285 = ["onClick", "aria-label"]
const _hoisted_286 = { class: "selection-dock-label" }
const _hoisted_287 = ["onClick", "aria-label"]
const _hoisted_288 = { class: "selection-dock-label" }
const _hoisted_289 = ["onClick", "aria-label", "title"]
const _hoisted_290 = { class: "selection-dock-label" }
const _hoisted_291 = ["onClick", "aria-label", "title"]
const _hoisted_292 = { class: "selection-dock-label" }
const _hoisted_293 = ["onClick", "aria-label", "title"]
const _hoisted_294 = { class: "selection-dock-label" }
const _hoisted_295 = ["onClick", "aria-label", "title"]
const _hoisted_296 = { class: "selection-dock-label" }
const _hoisted_297 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_298 = { class: "selection-dock-label" }
const _hoisted_299 = ["aria-label"]
const _hoisted_300 = { class: "selection-dock-count" }
const _hoisted_301 = ["onClick", "aria-label", "title"]
const _hoisted_302 = ["disabled", "onClick"]
const _hoisted_303 = {
  key: 2,
  class: "undo-bar",
  role: "status",
  "data-testid": "progress-bar"
}
const _hoisted_304 = { class: "undo-bar-text" }
const _hoisted_305 = ["aria-label", "onMouseenter", "onMouseleave", "onFocusin", "onFocusout"]
const _hoisted_306 = { class: "undo-bar-text" }
const _hoisted_307 = ["onClick", "title"]
const _hoisted_308 = ["onClick", "aria-label"]
const _hoisted_309 = { class: "bg-body-tertiary border-top px-3 py-2 small text-muted d-flex flex-wrap align-items-center gap-2 app-statusbar" }
const _hoisted_310 = { class: "d-flex align-items-center me-auto app-statusbar-summary" }
const _hoisted_311 = {
  key: 0,
  class: "ms-2 connection-label"
}
const _hoisted_312 = {
  key: 0,
  class: "d-flex align-items-center gap-2 mx-auto order-2 order-md-1 app-statusbar-pagination"
}
const _hoisted_313 = ["aria-label"]
const _hoisted_314 = { class: "pagination mb-0 flex-wrap gap-1" }
const _hoisted_315 = ["disabled", "onClick", "aria-label"]
const _hoisted_316 = { class: "d-none d-sm-inline ms-1" }
const _hoisted_317 = {
  key: 0,
  class: "page-link"
}
const _hoisted_318 = ["aria-current", "onClick"]
const _hoisted_319 = ["disabled", "onClick", "aria-label"]
const _hoisted_320 = { class: "d-none d-sm-inline me-1" }
const _hoisted_321 = { class: "text-muted small d-none d-md-inline" }
const _hoisted_322 = { class: "d-flex align-items-center gap-2 ms-auto order-1 order-md-2 app-statusbar-pagesize" }
const _hoisted_323 = {
  for: "pageSizeSelect",
  class: "small text-muted mb-0"
}
const _hoisted_324 = ["aria-label", "value", "onChange"]
const _hoisted_325 = {
  class: "modal fade",
  id: "editorModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "editorModalTitle"
}
const _hoisted_326 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_327 = { class: "modal-content h-100" }
const _hoisted_328 = { class: "modal-header py-2" }
const _hoisted_329 = {
  class: "h5 modal-title fs-6",
  id: "editorModalTitle"
}
const _hoisted_330 = { class: "text-truncate" }
const _hoisted_331 = {
  key: 1,
  class: "badge text-bg-warning ms-2"
}
const _hoisted_332 = {
  key: 2,
  class: "badge text-bg-success ms-2",
  "data-testid": "editor-saved"
}
const _hoisted_333 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_334 = ["aria-pressed", "onClick", "disabled", "aria-label", "title"]
const _hoisted_335 = ["aria-label"]
const _hoisted_336 = { class: "modal-body p-0 overflow-hidden position-relative" }
const _hoisted_337 = {
  key: 0,
  class: "d-flex position-absolute top-50 start-50 translate-middle align-items-center gap-2 bg-body px-3 py-2 rounded shadow-sm z-3",
  role: "status"
}
const _hoisted_338 = { class: "small text-muted" }
const _hoisted_339 = {
  class: "visually-hidden",
  role: "status",
  "aria-live": "polite"
}
const _hoisted_340 = {
  key: 0,
  class: "modal-footer py-2"
}
const _hoisted_341 = {
  id: "editorKeyboardHint",
  class: "small text-muted me-auto editor-hint"
}
const _hoisted_342 = ["disabled", "onClick"]
const _hoisted_343 = {
  class: "modal fade",
  id: "diffModal",
  tabindex: "-1",
  "aria-labelledby": "diffModalTitle"
}
const _hoisted_344 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_345 = { class: "modal-content h-100" }
const _hoisted_346 = { class: "modal-header py-2" }
const _hoisted_347 = {
  class: "h5 modal-title fs-6",
  id: "diffModalTitle"
}
const _hoisted_348 = ["aria-label"]
const _hoisted_349 = { class: "modal-body overflow-auto" }
const _hoisted_350 = {
  class: "row small fw-semibold text-break mb-2",
  "data-testid": "diff-names"
}
const _hoisted_351 = { class: "col-6" }
const _hoisted_352 = { class: "col-6" }
const _hoisted_353 = {
  key: 0,
  class: "text-muted text-center py-4 mb-0"
}
const _hoisted_354 = {
  key: 1,
  class: "text-muted text-center py-4 mb-0"
}
const _hoisted_355 = {
  class: "modal fade",
  id: "previewModal",
  tabindex: "-1",
  "aria-labelledby": "previewModalTitle"
}
const _hoisted_356 = { class: "modal-dialog modal-xl modal-dialog-centered" }
const _hoisted_357 = { class: "modal-content bg-dark border-0 shadow-lg" }
const _hoisted_358 = { class: "modal-header border-0 py-2" }
const _hoisted_359 = {
  class: "h6 modal-title text-white",
  id: "previewModalTitle"
}
const _hoisted_360 = {
  key: 0,
  class: "small text-white-50 ms-3 text-nowrap",
  "aria-hidden": "true"
}
const _hoisted_361 = {
  class: "visually-hidden",
  role: "status"
}
const _hoisted_362 = ["href", "aria-label", "title"]
const _hoisted_363 = ["aria-label"]
const _hoisted_364 = {
  key: 0,
  class: "preview-failed text-white p-5",
  role: "alert",
  "data-testid": "preview-failed"
}
const _hoisted_365 = { class: "mb-3" }
const _hoisted_366 = ["href"]
const _hoisted_367 = ["src", "alt", "onError"]
const _hoisted_368 = ["src", "onError"]
const _hoisted_369 = {
  key: 3,
  class: "preview-audio py-5 w-100"
}
const _hoisted_370 = ["src", "onError"]
const _hoisted_371 = ["src", "title"]
const _hoisted_372 = ["onClick", "aria-disabled", "aria-label"]
const _hoisted_373 = ["onClick", "aria-disabled", "aria-label"]
const _hoisted_374 = {
  class: "modal fade",
  id: "propModal",
  tabindex: "-1",
  "aria-labelledby": "propModalTitle"
}
const _hoisted_375 = { class: "modal-dialog modal-dialog-scrollable" }
const _hoisted_376 = { class: "modal-content" }
const _hoisted_377 = { class: "modal-header py-2" }
const _hoisted_378 = {
  class: "h5 modal-title fs-6",
  id: "propModalTitle"
}
const _hoisted_379 = ["aria-label"]
const _hoisted_380 = {
  key: 0,
  class: "modal-body"
}
const _hoisted_381 = { class: "text-center mb-3" }
const _hoisted_382 = { class: "h6 mt-2" }
const _hoisted_383 = { "aria-labelledby": "propertiesMetadataHeading" }
const _hoisted_384 = {
  id: "propertiesMetadataHeading",
  class: "text-uppercase text-muted small fw-bold mb-2"
}
const _hoisted_385 = { class: "table table-sm small mb-0" }
const _hoisted_386 = {
  key: 0,
  class: "text-muted"
}
const _hoisted_387 = ["onClick"]
const _hoisted_388 = ["title"]
const _hoisted_389 = ["title"]
const _hoisted_390 = {
  key: 0,
  class: "border border-warning-subtle rounded bg-warning-subtle p-3 mt-3"
}
const _hoisted_391 = { class: "d-flex align-items-center gap-2 fw-semibold" }
const _hoisted_392 = {
  id: "propertiesOwnershipHelp",
  class: "small text-warning-emphasis mt-2 mb-3"
}
const _hoisted_393 = { class: "row g-2" }
const _hoisted_394 = { class: "col-sm-6" }
const _hoisted_395 = {
  class: "form-label small",
  for: "propOwner"
}
const _hoisted_396 = ["onUpdate:modelValue"]
const _hoisted_397 = { class: "col-sm-6" }
const _hoisted_398 = {
  class: "form-label small",
  for: "propGroup"
}
const _hoisted_399 = ["onUpdate:modelValue"]
const _hoisted_400 = { class: "form-check small mt-3" }
const _hoisted_401 = ["onUpdate:modelValue"]
const _hoisted_402 = {
  class: "form-check-label",
  for: "propRecursive"
}
const _hoisted_403 = {
  key: 0,
  class: "alert alert-warning small py-2 mt-2 mb-0"
}
const _hoisted_404 = { class: "d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3" }
const _hoisted_405 = { class: "small text-muted" }
const _hoisted_406 = ["onClick"]
const _hoisted_407 = {
  class: "modal fade",
  id: "webdavModal",
  tabindex: "-1",
  "aria-labelledby": "webdavModalTitle"
}
const _hoisted_408 = { class: "modal-dialog modal-lg modal-dialog-centered" }
const _hoisted_409 = { class: "modal-content" }
const _hoisted_410 = { class: "modal-header py-2" }
const _hoisted_411 = {
  class: "h5 modal-title fs-6",
  id: "webdavModalTitle"
}
const _hoisted_412 = ["aria-label"]
const _hoisted_413 = { class: "modal-body" }
const _hoisted_414 = { class: "small text-muted" }
const _hoisted_415 = { class: "mb-3" }
const _hoisted_416 = {
  class: "form-label small fw-bold",
  for: "webdav_url_input"
}
const _hoisted_417 = { class: "input-group input-group-sm" }
const _hoisted_418 = ["value"]
const _hoisted_419 = ["onClick"]
const _hoisted_420 = { class: "row g-3 mb-3" }
const _hoisted_421 = { class: "col-md-4" }
const _hoisted_422 = { class: "border rounded p-3 h-100" }
const _hoisted_423 = { class: "fw-bold small mb-2" }
const _hoisted_424 = { class: "small text-muted" }
const _hoisted_425 = { class: "col-md-4" }
const _hoisted_426 = { class: "border rounded p-3 h-100" }
const _hoisted_427 = { class: "fw-bold small mb-2" }
const _hoisted_428 = { class: "small text-muted" }
const _hoisted_429 = { class: "col-md-4" }
const _hoisted_430 = { class: "border rounded p-3 h-100" }
const _hoisted_431 = { class: "fw-bold small mb-2" }
const _hoisted_432 = { class: "small text-muted" }
const _hoisted_433 = { class: "alert alert-info py-2 small mb-2" }
const _hoisted_434 = { class: "alert alert-warning py-2 small mb-2" }
const _hoisted_435 = { class: "alert alert-light border py-2 small mb-0" }
const _hoisted_436 = ["onClick"]
const _hoisted_437 = ["onKeydown"]
const _hoisted_438 = { class: "mobile-actions-header" }
const _hoisted_439 = {
  class: "h6 mb-0 text-break",
  id: "mobileActionsTitle"
}
const _hoisted_440 = {
  key: 0,
  class: "d-block small fw-normal text-muted"
}
const _hoisted_441 = ["onClick", "aria-label"]
const _hoisted_442 = { class: "mobile-actions-body" }
const _hoisted_443 = { class: "mobile-actions-grid mobile-actions-quick" }
const _hoisted_444 = ["onClick"]
const _hoisted_445 = ["onClick"]
const _hoisted_446 = ["onClick"]
const _hoisted_447 = ["onClick"]
const _hoisted_448 = ["onClick"]
const _hoisted_449 = ["onClick"]
const _hoisted_450 = ["onClick"]
const _hoisted_451 = ["onClick"]
const _hoisted_452 = {
  key: 0,
  class: "mobile-actions-color"
}
const _hoisted_453 = { class: "details-section-label" }
const _hoisted_454 = ["aria-label"]
const _hoisted_455 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_456 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_457 = {
  key: 1,
  class: "small text-muted mt-2 mb-0"
}
const _hoisted_458 = {
  key: 2,
  class: "mobile-actions-group"
}
const _hoisted_459 = { class: "mobile-actions-grid" }
const _hoisted_460 = ["onClick"]
const _hoisted_461 = ["onClick"]
const _hoisted_462 = ["onClick"]
const _hoisted_463 = ["onClick"]
const _hoisted_464 = {
  key: 3,
  class: "mobile-actions-group"
}
const _hoisted_465 = { class: "mobile-actions-grid" }
const _hoisted_466 = ["onClick"]
const _hoisted_467 = ["onClick"]
const _hoisted_468 = ["open"]
const _hoisted_469 = { class: "mobile-actions-grid" }
const _hoisted_470 = ["aria-pressed", "onClick"]
const _hoisted_471 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_472 = ["aria-pressed", "onClick"]
const _hoisted_473 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_474 = ["aria-pressed", "onClick"]
const _hoisted_475 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_476 = ["aria-label", "onContextmenu"]
const _hoisted_477 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_478 = ["onClick"]
const _hoisted_479 = ["onClick"]
const _hoisted_480 = ["onClick"]
const _hoisted_481 = ["onClick"]
const _hoisted_482 = { class: "flex-grow-1 ms-1" }
const _hoisted_483 = { class: "ms-3" }
const _hoisted_484 = ["onClick"]
const _hoisted_485 = { class: "flex-grow-1 ms-1" }
const _hoisted_486 = { class: "ms-3" }
const _hoisted_487 = ["onClick"]
const _hoisted_488 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_489 = ["onClick"]
const _hoisted_490 = ["onClick"]
const _hoisted_491 = ["onClick"]
const _hoisted_492 = ["onClick"]
const _hoisted_493 = { class: "flex-grow-1 ms-1" }
const _hoisted_494 = ["onClick"]
const _hoisted_495 = ["onClick"]
const _hoisted_496 = ["onClick"]
const _hoisted_497 = { class: "flex-grow-1 ms-1" }
const _hoisted_498 = { class: "ms-3" }
const _hoisted_499 = ["onClick"]
const _hoisted_500 = { class: "flex-grow-1 ms-1" }
const _hoisted_501 = { class: "ms-3" }
const _hoisted_502 = ["onClick"]
const _hoisted_503 = { class: "flex-grow-1 ms-1" }
const _hoisted_504 = { class: "ms-3" }
const _hoisted_505 = ["onClick"]
const _hoisted_506 = { class: "flex-grow-1 ms-1" }
const _hoisted_507 = ["onClick"]
const _hoisted_508 = ["onClick"]
const _hoisted_509 = ["onClick"]
const _hoisted_510 = ["onClick"]
const _hoisted_511 = ["onClick"]
const _hoisted_512 = ["onClick"]
const _hoisted_513 = { class: "dropdown-header" }
const _hoisted_514 = ["aria-label"]
const _hoisted_515 = ["aria-checked", "aria-label", "title", "onClick"]
const _hoisted_516 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_517 = ["onClick"]
const _hoisted_518 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_519 = ["onClick"]
const _hoisted_520 = ["onClick"]
const _hoisted_521 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, withModifiers: _withModifiers, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, renderList: _renderList, Fragment: _Fragment, normalizeClass: _normalizeClass, vModelText: _vModelText, withKeys: _withKeys, withDirectives: _withDirectives, createTextVNode: _createTextVNode, vShow: _vShow, resolveComponent: _resolveComponent, createVNode: _createVNode, isMemoSame: _isMemoSame, withMemo: _withMemo, vModelCheckbox: _vModelCheckbox, resolveDynamicComponent: _resolveDynamicComponent, createBlock: _createBlock } = _Vue

    const _component_file_tree = _resolveComponent("file-tree")

    return (_openBlock(), _createElementBlock(_Fragment, null, [
      _createElementVNode("a", {
        href: "#contentArea",
        class: "skip-link",
        onClick: _withModifiers(focusList, ["prevent"])
      }, _toDisplayString(t('skip_to_files')), 9 /* TEXT, PROPS */, _hoisted_1),
      _createElementVNode("div", _hoisted_2, _toDisplayString(announcement), 1 /* TEXT */),
      _createCommentVNode(" Navbar "),
      _createElementVNode("nav", {
        class: "navbar navbar-expand-lg navbar-dark app-navbar",
        "aria-label": t('primary_navigation') || 'File navigation'
      }, [
        _createElementVNode("div", _hoisted_4, [
          _createCommentVNode(" Mobile Sidebar Toggle "),
          _createElementVNode("button", {
            class: "btn btn-outline-light btn-sm d-lg-none me-2",
            type: "button",
            "data-bs-toggle": "offcanvas",
            "data-bs-target": "#sidebarOffcanvas",
            "aria-label": t('menu') || 'Menu'
          }, [...(_cache[2] || (_cache[2] = [
            _createElementVNode("i", {
              class: "ri-menu-line",
              "aria-hidden": "true"
            }, null, -1 /* CACHED */)
          ]))], 8 /* PROPS */, _hoisted_5),
          _createElementVNode("a", {
            class: "navbar-brand d-flex align-items-center",
            href: routeBaseUrl,
            "aria-label": t('app_name') || 'eXtplorer 3'
          }, [
            _createElementVNode("img", {
              src: baseUrl + 'logo-animated-dark.svg',
              alt: "eXtplorer 3",
              class: "navbar-logo",
              width: "136",
              height: "34"
            }, null, 8 /* PROPS */, _hoisted_7)
          ], 8 /* PROPS */, _hoisted_6),
          _createElementVNode("button", {
            type: "button",
            class: "btn btn-link text-white text-decoration-none d-lg-none mobile-current-path me-auto",
            onClick: toggleMobileBreadcrumb,
            "aria-expanded": mobileBreadcrumbOpen ? 'true' : 'false',
            "aria-controls": "mobileBreadcrumbPanel",
            title: store.isTrashMode ? (t('trash') || 'Recycle Bin') : (store.cwd || '/'),
            "aria-label": (t('path') || 'Path') + ' ' + (store.isTrashMode ? (t('trash') || 'Recycle Bin') : (store.cwd || '/'))
          }, [
            _createElementVNode("span", _hoisted_9, _toDisplayString(breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder')), 1 /* TEXT */),
            (!store.isTrashMode)
              ? (_openBlock(), _createElementBlock("i", _hoisted_10))
              : _createCommentVNode("v-if", true)
          ], 8 /* PROPS */, _hoisted_8),
          _createElementVNode("div", _hoisted_11, [
            _createElementVNode("span", _hoisted_12, _toDisplayString(t('path')), 1 /* TEXT */),
            _createElementVNode("nav", {
              "aria-label": t('path'),
              class: "path-breadcrumb"
            }, [
              _createElementVNode("ol", _hoisted_14, [
                _createElementVNode("li", _hoisted_15, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "link-light text-decoration-none breadcrumb-btn",
                    onClick: $event => (goToPath('')),
                    "aria-label": t('root_folder'),
                    title: t('root_folder')
                  }, [...(_cache[3] || (_cache[3] = [
                    _createElementVNode("i", {
                      class: "ri-hard-drive-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_16)
                ]),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(pathCrumbs, (crumb, idx) => {
                  return (_openBlock(), _createElementBlock("li", {
                    key: crumb.path,
                    class: _normalizeClass(["breadcrumb-item", {active: idx === pathCrumbs.length - 1}])
                  }, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "link-light text-decoration-none breadcrumb-btn",
                      "aria-current": idx === pathCrumbs.length - 1 ? 'location' : null,
                      "aria-label": crumb.hidden ? displayPath(crumb.path) : null,
                      title: crumb.hidden ? displayPath(crumb.path) : crumb.name,
                      onClick: $event => (goToPath(crumb.path))
                    }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_17)
                  ], 2 /* CLASS */))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ], 8 /* PROPS */, _hoisted_13)
          ]),
          (!store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
                _createElementVNode("div", _hoisted_19, [
                  _withDirectives(_createElementVNode("input", {
                    id: "navbarSearchInput",
                    type: "text",
                    class: "form-control bg-body-tertiary text-body border-secondary-subtle",
                    placeholder: t('search_placeholder') || 'Search files...',
                    "aria-label": t('search_files') || 'Search files',
                    "onUpdate:modelValue": $event => ((store.searchQuery) = $event),
                    onInput: onSearchInput,
                    onKeyup: _withKeys(runSearch, ["enter"]),
                    onKeydown: _withKeys(_withModifiers(clearSearch, ["prevent"]), ["esc"])
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_20), [
                    [_vModelText, store.searchQuery]
                  ]),
                  (store.searchQuery)
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        class: "btn btn-outline-secondary",
                        type: "button",
                        onClick: clearSearch,
                        "aria-label": t('clear_search') || 'Clear search',
                        title: t('clear_search') || 'Clear search'
                      }, [...(_cache[4] || (_cache[4] = [
                        _createElementVNode("i", {
                          class: "ri-close-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)
                      ]))], 8 /* PROPS */, _hoisted_21))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    class: "btn btn-outline-secondary",
                    type: "button",
                    onClick: runSearch,
                    "aria-label": t('search_files') || 'Search files'
                  }, [...(_cache[5] || (_cache[5] = [
                    _createElementVNode("i", {
                      class: "ri-search-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_22)
                ])
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_23, [
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm btn-icon-label d-none d-sm-inline-flex",
              onClick: goUp,
              disabled: store.isLoading || (!store.cwd && !store.isTrashMode),
              "aria-label": store.isTrashMode ? trashReturnLabel : t('up'),
              title: store.isTrashMode ? trashReturnLabel : t('up'),
              "data-testid": "go-up"
            }, [
              _createElementVNode("i", {
                class: _normalizeClass(store.isTrashMode ? 'ri-arrow-left-s-line' : 'ri-arrow-up-line'),
                "aria-hidden": "true"
              }, null, 2 /* CLASS */),
              _createElementVNode("span", _hoisted_25, _toDisplayString(store.isTrashMode ? trashReturnLabel : t('up')), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_24),
            (!store.isTrashMode)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 0,
                  class: "btn btn-outline-light btn-sm d-inline-flex d-lg-none align-items-center",
                  type: "button",
                  onClick: openMobileSearch,
                  "aria-label": t('search_files') || 'Search files',
                  title: t('search_files') || 'Search files'
                }, [...(_cache[6] || (_cache[6] = [
                  _createElementVNode("i", {
                    class: "ri-search-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_26))
              : _createCommentVNode("v-if", true),
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center",
              onClick: reload,
              "aria-label": t('refresh') || 'Refresh',
              title: t('refresh') || 'Refresh'
            }, [...(_cache[7] || (_cache[7] = [
              _createElementVNode("i", {
                class: "ri-refresh-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_27),
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center",
              onClick: openCommandPalette,
              "aria-label": t('command_palette'),
              title: commandPaletteTooltip
            }, [...(_cache[8] || (_cache[8] = [
              _createElementVNode("i", {
                class: "ri-command-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_28),
            _createElementVNode("div", {
              class: "btn-group btn-group-sm d-none d-sm-flex",
              role: "group",
              "aria-label": t('view_mode') || 'View mode'
            }, [
              _createElementVNode("button", {
                class: _normalizeClass(["btn btn-outline-light", {active: store.viewMode === 'grid'}]),
                onClick: $event => (setViewMode('grid')),
                "aria-label": t('grid_view') || 'Grid view',
                "aria-pressed": store.viewMode === 'grid'
              }, [...(_cache[9] || (_cache[9] = [
                _createElementVNode("i", {
                  class: "ri-grid-fill",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_30),
              _createElementVNode("button", {
                class: _normalizeClass(["btn btn-outline-light", {active: store.viewMode === 'list'}]),
                onClick: $event => (setViewMode('list')),
                "aria-label": t('list_view') || 'List view',
                "aria-pressed": store.viewMode === 'list'
              }, [...(_cache[10] || (_cache[10] = [
                _createElementVNode("i", {
                  class: "ri-list-check",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_31)
            ], 8 /* PROPS */, _hoisted_29),
            _createElementVNode("div", _hoisted_32, [
              _createElementVNode("button", {
                class: "btn btn-outline-light btn-sm ms-2 dropdown-toggle",
                type: "button",
                "data-bs-toggle": "dropdown",
                "aria-label": t('user_menu') || 'User menu',
                "data-testid": "user-menu"
              }, [...(_cache[11] || (_cache[11] = [
                _createElementVNode("i", {
                  class: "ri-user-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_33),
              _createElementVNode("ul", _hoisted_34, [
                _createElementVNode("li", null, [
                  _createElementVNode("a", {
                    class: "dropdown-item",
                    href: routeBaseUrl + '?open=profile',
                    onClick: _withModifiers(openProfile, ["prevent"])
                  }, [
                    _cache[12] || (_cache[12] = _createElementVNode("i", { class: "ri-user-settings-line me-2" }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('profile_settings') || 'Profile & Settings'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_35)
                ]),
                isAdmin
                  ? (_openBlock(), _createElementBlock("li", _hoisted_36, [
                      _createElementVNode("a", {
                        class: "dropdown-item",
                        href: routeBaseUrl + 'admin'
                      }, [
                        _cache[13] || (_cache[13] = _createElementVNode("i", { class: "ri-settings-3-line me-2" }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('admin_console') || 'Admin Console'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_37)
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item",
                    onClick: openSharedLinks,
                    "data-testid": "open-shared-links"
                  }, [
                    _cache[14] || (_cache[14] = _createElementVNode("i", {
                      class: "ri-links-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('shared_links') || 'Shared links'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_38)
                ]),
                webdavEnabled
                  ? (_openBlock(), _createElementBlock("li", _hoisted_39, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item",
                        onClick: showWebDav,
                        "data-testid": "open-webdav"
                      }, [
                        _cache[15] || (_cache[15] = _createElementVNode("i", {
                          class: "ri-link me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('webdav_connect')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_40)
                    ]))
                  : _createCommentVNode("v-if", true),
                _cache[23] || (_cache[23] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item d-flex align-items-center",
                    onClick: openHelp
                  }, [
                    _cache[16] || (_cache[16] = _createElementVNode("i", {
                      class: "ri-question-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_42, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */),
                    _cache[17] || (_cache[17] = _createElementVNode("kbd", { class: "ms-3" }, "?", -1 /* CACHED */))
                  ], 8 /* PROPS */, _hoisted_41)
                ]),
                _cache[24] || (_cache[24] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("div", _hoisted_43, _toDisplayString(t('appearance') || 'Appearance'), 1 /* TEXT */)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'light'}]),
                    "aria-pressed": theme === 'light' ? 'true' : 'false',
                    onClick: $event => (setTheme('light'))
                  }, [
                    _cache[18] || (_cache[18] = _createElementVNode("i", {
                      class: "ri-sun-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_light')), 1 /* TEXT */),
                    (theme === 'light')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_45))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_44)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'dark'}]),
                    "aria-pressed": theme === 'dark' ? 'true' : 'false',
                    onClick: $event => (setTheme('dark'))
                  }, [
                    _cache[19] || (_cache[19] = _createElementVNode("i", {
                      class: "ri-moon-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_dark')), 1 /* TEXT */),
                    (theme === 'dark')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_47))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_46)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'auto'}]),
                    "aria-pressed": theme === 'auto' ? 'true' : 'false',
                    onClick: $event => (setTheme('auto'))
                  }, [
                    _cache[20] || (_cache[20] = _createElementVNode("i", {
                      class: "ri-computer-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_auto')), 1 /* TEXT */),
                    (theme === 'auto')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_49))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_48)
                ]),
                _cache[25] || (_cache[25] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                externalLogoutEnabled
                  ? (_openBlock(), _createElementBlock("li", _hoisted_50, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item",
                        onClick: $event => (logout(true)),
                        "data-testid": "provider-logout"
                      }, [
                        _cache[21] || (_cache[21] = _createElementVNode("i", {
                          class: "ri-logout-box-r-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('external_logout_title')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_51)
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item text-danger",
                    onClick: logout,
                    "data-testid": "logout"
                  }, [
                    _cache[22] || (_cache[22] = _createElementVNode("i", {
                      class: "ri-logout-box-r-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('logout') || 'Logout'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_52)
                ])
              ])
            ])
          ])
        ])
      ], 8 /* PROPS */, _hoisted_3),
      _withDirectives(_createElementVNode("div", _hoisted_53, [
        _createElementVNode("nav", { "aria-label": t('path') || 'Path' }, [
          _createElementVNode("ol", _hoisted_55, [
            _createElementVNode("li", _hoisted_56, [
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-link btn-sm p-0 text-decoration-none",
                onClick: $event => {goToPath(''); mobileBreadcrumbOpen = false}
              }, [
                _cache[26] || (_cache[26] = _createElementVNode("i", {
                  class: "ri-hard-drive-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(t('root_folder') || 'Root folder'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_57)
            ]),
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(breadcrumbs, (crumb, idx) => {
              return (_openBlock(), _createElementBlock("li", {
                key: crumb.path,
                class: _normalizeClass(["breadcrumb-item", {active: idx === breadcrumbs.length - 1}])
              }, [
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link btn-sm p-0 text-decoration-none",
                  "aria-current": idx === breadcrumbs.length - 1 ? 'location' : null,
                  onClick: $event => {goToPath(crumb.path); mobileBreadcrumbOpen = false}
                }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_58)
              ], 2 /* CLASS */))
            }), 128 /* KEYED_FRAGMENT */))
          ])
        ], 8 /* PROPS */, _hoisted_54)
      ], 512 /* NEED_PATCH */), [
        [_vShow, mobileBreadcrumbOpen && !store.isTrashMode]
      ]),
      commandPaletteOpen
        ? (_openBlock(), _createElementBlock("div", {
            key: 0,
            class: "command-palette-backdrop",
            onMousedown: _withModifiers($event => (closeCommandPalette()), ["self"])
          }, [
            _createElementVNode("section", {
              class: "command-palette",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t('command_palette')
            }, [
              _createElementVNode("div", _hoisted_61, [
                _cache[28] || (_cache[28] = _createElementVNode("span", { class: "input-group-text bg-transparent border-0" }, [
                  _createElementVNode("i", {
                    class: "ri-search-line",
                    "aria-hidden": "true"
                  })
                ], -1 /* CACHED */)),
                _withDirectives(_createElementVNode("input", {
                  ref: "commandPaletteInput",
                  id: "commandPaletteSearch",
                  name: "command_palette_search",
                  type: "text",
                  class: "form-control border-0 shadow-none",
                  "onUpdate:modelValue": $event => ((commandPaletteQuery) = $event),
                  autocomplete: "off",
                  placeholder: t('command_palette_placeholder'),
                  "aria-label": t('command_palette'),
                  role: "combobox",
                  "aria-autocomplete": "list",
                  "aria-controls": "commandPaletteList",
                  "aria-expanded": filteredCommandActions.length ? 'true' : 'false',
                  "aria-activedescendant": commandPaletteActiveId,
                  onKeydown: [
                    _withKeys(_withModifiers($event => (moveCommandSelection(1)), ["prevent"]), ["down"]),
                    _withKeys(_withModifiers($event => (moveCommandSelection(-1)), ["prevent"]), ["up"]),
                    _withKeys(_withModifiers(runSelectedCommand, ["prevent"]), ["enter"]),
                    _withKeys(_withModifiers($event => (closeCommandPalette()), ["prevent"]), ["esc"])
                  ]
                }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_62), [
                  [_vModelText, commandPaletteQuery]
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link text-secondary text-decoration-none",
                  onClick: $event => (closeCommandPalette()),
                  "aria-label": t('close') || 'Close'
                }, [...(_cache[27] || (_cache[27] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_63)
              ]),
              _createElementVNode("div", _hoisted_64, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filteredCommandActions, (command, index) => {
                  return (_openBlock(), _createElementBlock("button", {
                    key: command.id,
                    id: 'command-option-' + command.id,
                    type: "button",
                    role: "option",
                    class: _normalizeClass(["command-palette-item", { active: index === commandPaletteSelectedIndex }]),
                    "aria-selected": index === commandPaletteSelectedIndex ? 'true' : 'false',
                    disabled: !command.enabled,
                    onMouseenter: $event => (commandPaletteSelectedIndex = index),
                    onClick: $event => (runCommand(command))
                  }, [
                    _createElementVNode("span", _hoisted_66, [
                      _createElementVNode("i", {
                        class: _normalizeClass(command.icon),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */)
                    ]),
                    _createElementVNode("span", _hoisted_67, [
                      _createElementVNode("span", _hoisted_68, _toDisplayString(command.label), 1 /* TEXT */),
                      (!command.enabled && command.reason)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_69, _toDisplayString(command.reason), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (command.shortcut)
                      ? (_openBlock(), _createElementBlock("kbd", _hoisted_70, _toDisplayString(command.shortcut), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_65))
                }), 128 /* KEYED_FRAGMENT */)),
                (filteredCommandActions.length === 0)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_71, _toDisplayString(t('command_no_results')), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ]),
              (commandPaletteHiddenUnavailable > 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_72, _toDisplayString(t('command_unavailable_hidden', { count: commandPaletteHiddenUnavailable }) || (commandPaletteHiddenUnavailable + ' unavailable commands hidden — type to search all')), 1 /* TEXT */))
                : _createCommentVNode("v-if", true)
            ], 8 /* PROPS */, _hoisted_60)
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_59))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Toolbar "),
      _createElementVNode("div", {
        class: _normalizeClass(["bg-body-tertiary border-bottom p-2 d-flex gap-1 gap-md-2 align-items-center flex-wrap app-toolbar", { 'is-selecting': store.selectionMode }])
      }, [
        (!store.isTrashMode)
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
              (permitted('new-folder'))
                ? (_openBlock(), _createElementBlock("div", _hoisted_73, [
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      onClick: $event => (run('new-folder')),
                      disabled: !can('new-folder'),
                      title: store.cwd ? t('new_folder') : t('new_folder_select_target'),
                      "data-testid": "create-folder"
                    }, [
                      _cache[29] || (_cache[29] = _createElementVNode("i", {
                        class: "ri-folder-add-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createElementVNode("span", _hoisted_75, _toDisplayString(t('new_folder')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_74),
                    (permitted('new-file'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          class: "btn btn-outline-secondary btn-sm dropdown-toggle dropdown-toggle-split",
                          "data-bs-toggle": "dropdown",
                          disabled: !can('new-file'),
                          "aria-label": t('new_menu'),
                          title: t('new_menu'),
                          "data-testid": "toolbar-new"
                        }, null, 8 /* PROPS */, _hoisted_76))
                      : _createCommentVNode("v-if", true),
                    (permitted('new-file'))
                      ? (_openBlock(), _createElementBlock("ul", _hoisted_77, [
                          _createElementVNode("li", null, [
                            _createElementVNode("button", {
                              type: "button",
                              class: "dropdown-item",
                              onClick: $event => (run('new-folder'))
                            }, [
                              _cache[30] || (_cache[30] = _createElementVNode("i", {
                                class: "ri-folder-add-line me-2",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_78)
                          ]),
                          _createElementVNode("li", null, [
                            _createElementVNode("button", {
                              type: "button",
                              class: "dropdown-item",
                              onClick: $event => (run('new-file')),
                              "data-testid": "toolbar-new-file"
                            }, [
                              _cache[31] || (_cache[31] = _createElementVNode("i", {
                                class: "ri-file-add-line me-2",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_text_file')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_79)
                          ])
                        ]))
                      : _createCommentVNode("v-if", true)
                  ]))
                : _createCommentVNode("v-if", true),
              (permitted('upload'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 1,
                    class: "btn btn-primary btn-sm btn-icon-label app-toolbar-primary",
                    onClick: $event => (run('upload')),
                    disabled: !can('upload'),
                    title: canUploadHere ? t('upload') : t('upload_select_target_folder'),
                    "data-testid": "upload"
                  }, [
                    _cache[32] || (_cache[32] = _createElementVNode("i", {
                      class: "ri-upload-cloud-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('upload')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_80))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["btn btn-outline-secondary btn-sm btn-icon-label selection-mode-toggle", { active: store.selectionMode }]),
                onClick: $event => (store.toggleSelectionMode()),
                "aria-pressed": store.selectionMode ? 'true' : 'false',
                title: store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select'),
                "data-testid": "selection-mode-toggle"
              }, [
                _createElementVNode("i", {
                  class: _normalizeClass(store.selectionMode ? 'ri-checkbox-multiple-fill' : 'ri-checkbox-multiple-line'),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */),
                _createElementVNode("span", _hoisted_82, _toDisplayString(store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_81),
              (store.selectionMode)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 2,
                    type: "button",
                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                    onClick: selectPage,
                    "aria-label": t('select_all'),
                    title: t('select_all'),
                    "data-testid": "select-page"
                  }, [
                    _cache[33] || (_cache[33] = _createElementVNode("i", {
                      class: "ri-check-double-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_84, _toDisplayString(t('select_all')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_83))
                : _createCommentVNode("v-if", true),
              _cache[54] || (_cache[54] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              (permitted('paste'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 3,
                    class: "btn btn-outline-success btn-sm btn-icon-label d-none d-sm-inline-flex",
                    onClick: $event => (run('paste')),
                    disabled: !can('paste'),
                    title: t('paste')
                  }, [
                    _cache[34] || (_cache[34] = _createElementVNode("i", {
                      class: "ri-clipboard-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_86, _toDisplayString(t('paste')), 1 /* TEXT */),
                    (store.clipboard.items.length > 0)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_87, _toDisplayString(store.clipboard.items.length), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_85))
                : _createCommentVNode("v-if", true),
              _cache[55] || (_cache[55] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_88, [
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-label": t('sort_by'),
                  title: t('sort_by'),
                  "data-testid": "toolbar-sort"
                }, [
                  _createElementVNode("i", {
                    class: _normalizeClass(store.sortDesc ? 'ri-sort-desc' : 'ri-sort-asc'),
                    "aria-hidden": "true"
                  }, null, 2 /* CLASS */),
                  _createElementVNode("span", _hoisted_90, _toDisplayString(t('sort_by')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_89),
                _createElementVNode("ul", _hoisted_91, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(sortOptions, (option) => {
                    return (_openBlock(), _createElementBlock("li", { key: option.key }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item d-flex align-items-center",
                        "aria-current": store.sortBy === option.key ? 'true' : null,
                        onClick: $event => (setSort(option.key))
                      }, [
                        _createElementVNode("span", _hoisted_93, _toDisplayString(t(option.label)), 1 /* TEXT */),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("i", {
                              key: 0,
                              class: _normalizeClass(["ms-3", store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill']),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */))
                          : _createCommentVNode("v-if", true),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_94, _toDisplayString(t(store.sortDesc ? 'sort_descending' : 'sort_ascending')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_92)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _createElementVNode("button", {
                class: _normalizeClass(["btn btn-outline-secondary btn-sm btn-icon-label", {active: detailsPaneOpen}]),
                onClick: toggleDetailsPane,
                "aria-pressed": detailsPaneOpen,
                title: t('details_pane')
              }, [
                _cache[35] || (_cache[35] = _createElementVNode("i", {
                  class: "ri-layout-right-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _cache[36] || (_cache[36] = _createTextVNode(" ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_96, _toDisplayString(t('details')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_95),
              _createCommentVNode(" Overflow Menu "),
              _createElementVNode("div", _hoisted_97, [
                _createElementVNode("button", {
                  class: "btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle",
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "data-testid": "toolbar-more-actions",
                  "aria-label": t('more_actions') || 'More actions'
                }, [
                  _cache[37] || (_cache[37] = _createElementVNode("i", {
                    class: "ri-more-2-fill",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_99, _toDisplayString(t('more_actions')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_98),
                _createElementVNode("ul", _hoisted_100, [
                  (permitted('new-folder'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_101, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('new-folder')),
                          disabled: !can('new-folder')
                        }, [
                          _cache[38] || (_cache[38] = _createElementVNode("i", {
                            class: "ri-folder-add-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('new_folder')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_102)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('paste'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_103, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('paste')),
                          disabled: !can('paste')
                        }, [
                          _cache[39] || (_cache[39] = _createElementVNode("i", {
                            class: "ri-clipboard-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('paste')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_104)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_105, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('download'),
                      onClick: $event => (run('download'))
                    }, [
                      _cache[40] || (_cache[40] = _createElementVNode("i", {
                        class: "ri-download-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('download')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_106)
                  ]),
                  (permitted('rename'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_107, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item d-flex align-items-center",
                          disabled: !can('rename'),
                          onClick: $event => (run('rename')),
                          "data-testid": "toolbar-rename"
                        }, [
                          _cache[41] || (_cache[41] = _createElementVNode("i", {
                            class: "ri-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_109, _toDisplayString(t('rename')), 1 /* TEXT */),
                          _cache[42] || (_cache[42] = _createElementVNode("kbd", { class: "d-none d-sm-inline" }, "F2", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_108)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('share'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_110, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('share'),
                          onClick: $event => (run('share'))
                        }, [
                          _cache[43] || (_cache[43] = _createElementVNode("i", {
                            class: "ri-share-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('share')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_111)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('perms'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_112, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('perms'),
                          onClick: $event => (run('perms'))
                        }, [
                          _cache[44] || (_cache[44] = _createElementVNode("i", {
                            class: "ri-lock-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('perms')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_113)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('properties'),
                      onClick: $event => (run('properties'))
                    }, [
                      _cache[45] || (_cache[45] = _createElementVNode("i", {
                        class: "ri-information-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_114)
                  ]),
                  _cache[50] || (_cache[50] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  (permitted('archive') || permitted('extract'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_115, [
                        _createElementVNode("div", _hoisted_116, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('archive'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_117, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('archive'),
                          onClick: $event => (run('archive'))
                        }, [
                          _cache[46] || (_cache[46] = _createElementVNode("i", {
                            class: "ri-file-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('archive')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_118)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('extract'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_119, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('extract'),
                          onClick: $event => (run('extract'))
                        }, [
                          _cache[47] || (_cache[47] = _createElementVNode("i", {
                            class: "ri-folder-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('extract')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_120)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _cache[51] || (_cache[51] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_121, _toDisplayString(t('section_versions')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('diff'),
                      onClick: $event => (run('diff'))
                    }, [
                      _cache[48] || (_cache[48] = _createElementVNode("i", {
                        class: "ri-git-merge-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_122)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('history'),
                      onClick: $event => (run('history'))
                    }, [
                      _cache[49] || (_cache[49] = _createElementVNode("i", {
                        class: "ri-history-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('version_history')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_123)
                  ]),
                  _cache[52] || (_cache[52] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_124, _toDisplayString(t('section_view') || 'View'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item d-flex align-items-center",
                      "aria-pressed": store.showHidden ? 'true' : 'false',
                      onClick: $event => (store.toggleHidden())
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(["me-2", store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line']),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createElementVNode("span", _hoisted_126, _toDisplayString(t('show_hidden')), 1 /* TEXT */),
                      (store.showHidden)
                        ? (_openBlock(), _createElementBlock("i", _hoisted_127))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_125)
                  ])
                ])
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-outline-secondary btn-sm btn-icon-label d-sm-none",
                onClick: openMobileActions,
                "data-testid": "toolbar-more-actions-mobile",
                "aria-label": t('more_actions') || 'More actions'
              }, [...(_cache[53] || (_cache[53] = [
                _createElementVNode("i", {
                  class: "ri-more-2-fill",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_128)
            ], 64 /* STABLE_FRAGMENT */))
          : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
              _createElementVNode("div", _hoisted_129, [
                _cache[56] || (_cache[56] = _createElementVNode("i", {
                  class: "ri-delete-bin-line me-2",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('trash') || 'Recycle Bin'), 1 /* TEXT */)
              ]),
              (permitted('restore'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    type: "button",
                    class: _normalizeClass(["btn btn-outline-secondary btn-sm btn-icon-label selection-mode-toggle", { active: store.selectionMode }]),
                    onClick: $event => (store.toggleSelectionMode()),
                    "aria-pressed": store.selectionMode ? 'true' : 'false',
                    title: store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select'),
                    "data-testid": "trash-selection-mode"
                  }, [
                    _createElementVNode("i", {
                      class: _normalizeClass(store.selectionMode ? 'ri-checkbox-multiple-fill' : 'ri-checkbox-multiple-line'),
                      "aria-hidden": "true"
                    }, null, 2 /* CLASS */),
                    _createElementVNode("span", _hoisted_131, _toDisplayString(store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_130))
                : _createCommentVNode("v-if", true),
              (store.selectionMode)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 1,
                    type: "button",
                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                    onClick: selectPage,
                    "aria-label": t('select_all'),
                    title: t('select_all'),
                    "data-testid": "trash-select-page"
                  }, [
                    _cache[57] || (_cache[57] = _createElementVNode("i", {
                      class: "ri-check-double-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_133, _toDisplayString(t('select_all')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_132))
                : _createCommentVNode("v-if", true),
              (permitted('delete'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 2,
                    class: "btn btn-outline-danger btn-sm btn-icon-label",
                    onClick: emptyTrash,
                    disabled: store.trashItems.length === 0,
                    "data-testid": "empty-trash"
                  }, [
                    _cache[58] || (_cache[58] = _createElementVNode("i", {
                      class: "ri-delete-bin-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('empty_trash') || 'Empty Trash'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_134))
                : _createCommentVNode("v-if", true)
            ], 64 /* STABLE_FRAGMENT */))
      ], 2 /* CLASS */),
      _createCommentVNode(" Upload queue while its dialog is closed "),
      ((store.uploadQueue.active || store.uploadQueue.failed > 0) && !store.uploadQueue.dialogOpen)
        ? (_openBlock(), _createElementBlock("div", {
            key: 1,
            class: "upload-tray",
            role: "region",
            "aria-label": t('upload_files'),
            "data-testid": "upload-tray"
          }, [
            (store.uploadQueue.active)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("span", _hoisted_136, [
                    _createTextVNode(_toDisplayString(t('upload_tray_progress', { current: Math.min(store.uploadQueue.done + store.uploadQueue.failed + 1, store.uploadQueue.total), total: store.uploadQueue.total })) + " ", 1 /* TEXT */),
                    _createElementVNode("strong", null, _toDisplayString(store.uploadQueue.name), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", {
                    class: "progress progress-compact flex-grow-1",
                    role: "progressbar",
                    "aria-label": t('upload_total_progress'),
                    "aria-valuemin": "0",
                    "aria-valuemax": "100",
                    "aria-valuenow": store.uploadQueue.progress
                  }, [
                    _createElementVNode("div", {
                      class: _normalizeClass(["progress-bar", 'progress-w-' + Math.round(store.uploadQueue.progress / 5) * 5])
                    }, null, 2 /* CLASS */)
                  ], 8 /* PROPS */, _hoisted_137)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock("span", _hoisted_138, [
                  _cache[59] || (_cache[59] = _createElementVNode("i", {
                    class: "ri-error-warning-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('upload_summary', { done: store.uploadQueue.done, failed: store.uploadQueue.failed })), 1 /* TEXT */)
                ])),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: uploadFile
            }, _toDisplayString(t('details')), 9 /* TEXT, PROPS */, _hoisted_139),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: cancelUpload
            }, _toDisplayString(store.uploadQueue.active ? t('cancel') : t('close')), 9 /* TEXT, PROPS */, _hoisted_140)
          ], 8 /* PROPS */, _hoisted_135))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Main "),
      _createElementVNode("div", {
        class: _normalizeClass(["main-container", {'drag-over': store.isDraggingOver}]),
        onClick: clickEmpty,
        onContextmenu: _withModifiers($event => (hideContextMenu()), ["prevent"]),
        onDragover: _withModifiers($event => (onDragOver($event, null)), ["prevent"]),
        onDragleave: $event => (onDragLeave(null)),
        onDrop: _withModifiers($event => (onDrop($event, null)), ["prevent"])
      }, [
        dropTarget
          ? (_openBlock(), _createElementBlock("div", {
              key: 0,
              class: _normalizeClass(["drag-operation-indicator", { 'drag-operation-indicator-copy': dragIndicatorMode === 'copy' }])
            }, [
              _createElementVNode("span", _hoisted_142, [
                _createElementVNode("i", {
                  class: _normalizeClass(dragIndicatorMode === 'copy' ? 'ri-file-copy-line' : dragIndicatorMode ? 'ri-folder-transfer-line' : 'ri-upload-cloud-2-line'),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */)
              ]),
              _createElementVNode("span", null, _toDisplayString(t(dragIndicatorMode === 'copy' ? 'drop_copy_to' : dragIndicatorMode ? 'drop_move_to' : 'drop_upload_to', { name: dropTarget })), 1 /* TEXT */)
            ], 2 /* CLASS */))
          : _createCommentVNode("v-if", true),
        _createCommentVNode(" Sidebar "),
        _createElementVNode("nav", {
          class: "sidebar offcanvas-lg offcanvas-start p-2",
          id: "sidebarOffcanvas",
          tabindex: "-1",
          "aria-label": t('menu') || 'Menu'
        }, [
          _createElementVNode("div", _hoisted_144, [
            _createElementVNode("h2", _hoisted_145, _toDisplayString(t('menu') || 'Menu'), 1 /* TEXT */),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "offcanvas",
              "data-bs-target": "#sidebarOffcanvas",
              "aria-label": t('close') || 'Close'
            }, null, 8 /* PROPS */, _hoisted_146)
          ]),
          _createElementVNode("div", _hoisted_147, [
            transferAvailable
              ? (_openBlock(), _createElementBlock("div", _hoisted_148, [
                  _createElementVNode("button", {
                    class: "btn btn-primary btn-sm",
                    type: "button",
                    onClick: openTransfer
                  }, [
                    _cache[60] || (_cache[60] = _createElementVNode("i", {
                      class: "ri-send-plane-fill me-1",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('send_files')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_149)
                ]))
              : _createCommentVNode("v-if", true),
            _createCommentVNode(" Bookmarks "),
            _createElementVNode("div", _hoisted_150, [
              _createElementVNode("div", _hoisted_151, [
                _createElementVNode("h2", _hoisted_152, _toDisplayString(t('bookmarks')), 1 /* TEXT */),
                _createElementVNode("button", {
                  class: "btn btn-link btn-sm p-0 text-decoration-none",
                  onClick: $event => (toggleBookmark(currentFolderBookmark)),
                  "aria-label": t('bookmark_current_folder'),
                  title: t('bookmark_current_folder')
                }, [
                  _createElementVNode("i", {
                    class: _normalizeClass(store.isBookmarked(currentFolderBookmark) ? 'ri-star-fill' : 'ri-star-line'),
                    "aria-hidden": "true"
                  }, null, 2 /* CLASS */)
                ], 8 /* PROPS */, _hoisted_153)
              ]),
              (store.bookmarks.length === 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_154, _toDisplayString(t('bookmarks_empty')), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(store.bookmarks, (bookmark) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: bookmark.path,
                  class: "d-flex align-items-center py-1 px-2 rounded small file-item"
                }, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-link btn-sm p-0 text-start flex-grow-1 d-flex align-items-center text-decoration-none text-body min-w-0",
                    onClick: $event => (open(bookmark))
                  }, [
                    _createElementVNode("i", {
                      class: _normalizeClass([getIcon(bookmark), "me-2"])
                    }, null, 2 /* CLASS */),
                    _createElementVNode("span", _hoisted_156, _toDisplayString(displayName(bookmark)), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_155),
                  _createElementVNode("button", {
                    class: "btn btn-link btn-sm p-0 text-muted bookmark-item-action",
                    onClick: _withModifiers($event => (store.removeBookmark(bookmark.path)), ["stop"]),
                    "aria-label": t('remove_bookmark') + ': ' + displayName(bookmark),
                    title: t('remove_bookmark')
                  }, [...(_cache[61] || (_cache[61] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_157)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createCommentVNode(" Recent Files "),
            (store.recentFiles.length > 0)
              ? (_openBlock(), _createElementBlock("div", _hoisted_158, [
                  _createElementVNode("div", _hoisted_159, [
                    _createElementVNode("h2", _hoisted_160, _toDisplayString(t('recent_files')), 1 /* TEXT */),
                    _createElementVNode("button", {
                      class: "btn btn-link btn-sm p-0 text-decoration-none",
                      onClick: $event => (store.clearRecent()),
                      "aria-label": t('clear_recent') || 'Clear recent files',
                      title: t('clear_recent') || 'Clear recent files'
                    }, [...(_cache[62] || (_cache[62] = [
                      _createElementVNode("i", {
                        class: "ri-delete-bin-7-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_161)
                  ]),
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(store.recentFiles, (file) => {
                    return (_openBlock(), _createElementBlock("div", {
                      key: file.path,
                      class: "d-flex align-items-center py-1 px-2 rounded small file-item"
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-link btn-sm p-0 text-start flex-grow-1 d-flex align-items-center text-decoration-none text-body min-w-0",
                        onClick: $event => (open(file))
                      }, [
                        _createElementVNode("i", {
                          class: _normalizeClass([getIcon(file), "me-2"])
                        }, null, 2 /* CLASS */),
                        _createElementVNode("span", _hoisted_163, _toDisplayString(displayName(file)), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_162),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-link btn-sm p-0 text-muted bookmark-item-action",
                        onClick: _withModifiers($event => (store.removeRecent(file.path)), ["stop"]),
                        "aria-label": t('remove_recent') + ': ' + displayName(file),
                        title: t('remove_recent')
                      }, [...(_cache[63] || (_cache[63] = [
                        _createElementVNode("i", {
                          class: "ri-close-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)
                      ]))], 8 /* PROPS */, _hoisted_164)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("h2", _hoisted_165, _toDisplayString(t('explorer') || 'Explorer'), 1 /* TEXT */),
            _createElementVNode("div", {
              role: "tree",
              class: "pb-3",
              "aria-label": t('folders')
            }, [
              _createVNode(_component_file_tree, {
                path: "",
                name: t('root_folder_short'),
                root: true,
                onClick: $event => (store.isMobile ? closeOffcanvas() : null)
              }, null, 8 /* PROPS */, ["name", "root", "onClick"])
            ], 8 /* PROPS */, _hoisted_166),
            _createElementVNode("div", _hoisted_167, [
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openSharedLinks,
                "data-testid": "shared-links-toggle"
              }, [
                _cache[64] || (_cache[64] = _createElementVNode("i", {
                  class: "ri-links-line me-2 nav-chip nav-chip--teal",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('shared_links') || 'Shared links'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_168),
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                "aria-current": store.isTrashMode ? 'true' : null,
                onClick: toggleTrash,
                "data-testid": "trash-toggle",
                "data-bs-dismiss": "offcanvas",
                "data-bs-target": "#sidebarOffcanvas"
              }, [
                _cache[65] || (_cache[65] = _createElementVNode("i", {
                  class: "ri-delete-bin-line me-2 nav-chip nav-chip--red",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('trash') || 'Recycle Bin'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_169),
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openHelp
              }, [
                _cache[66] || (_cache[66] = _createElementVNode("i", {
                  class: "ri-question-line me-2 nav-chip nav-chip--purple",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_170)
            ])
          ])
        ], 8 /* PROPS */, _hoisted_143),
        _createCommentVNode(" Content "),
        _createElementVNode("main", {
          id: "contentArea",
          class: _normalizeClass(["content-area position-relative", {'has-selection-dock': store.selectedItems.length > 0, 'has-paste-dock': pasteDockVisible}]),
          onClick: _withModifiers(clickEmpty, ["stop"]),
          onContextmenu: _withModifiers(showFolderMenu, ["prevent","stop"])
        }, [
          _createElementVNode("h1", _hoisted_172, _toDisplayString(breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder')), 1 /* TEXT */),
          (mobileSearchOpen && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_173, [
                _createElementVNode("div", _hoisted_174, [
                  _createElementVNode("div", _hoisted_175, [
                    _withDirectives(_createElementVNode("input", {
                      id: "mobileSearchInput",
                      type: "text",
                      class: "form-control",
                      placeholder: t('search_placeholder') || 'Search files...',
                      "aria-label": t('search_files') || 'Search files',
                      "onUpdate:modelValue": $event => ((store.searchQuery) = $event),
                      onInput: onSearchInput,
                      onKeyup: _withKeys(runSearch, ["enter"])
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_176), [
                      [_vModelText, store.searchQuery]
                    ]),
                    (store.searchQuery)
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          class: "btn btn-outline-secondary",
                          type: "button",
                          onClick: clearSearch,
                          "aria-label": t('clear_search') || 'Clear search',
                          title: t('clear_search') || 'Clear search'
                        }, [...(_cache[67] || (_cache[67] = [
                          _createElementVNode("i", {
                            class: "ri-close-circle-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_177))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary",
                      type: "button",
                      onClick: runSearch,
                      "aria-label": t('search_files') || 'Search files'
                    }, [...(_cache[68] || (_cache[68] = [
                      _createElementVNode("i", {
                        class: "ri-search-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_178)
                  ]),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-outline-secondary btn-sm",
                    onClick: closeMobileSearch,
                    "aria-label": t('close') || 'Close',
                    title: t('close') || 'Close'
                  }, [...(_cache[69] || (_cache[69] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_179)
                ])
              ]))
            : _createCommentVNode("v-if", true),
          (store.activeQuery && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_180, [
                _cache[70] || (_cache[70] = _createElementVNode("i", {
                  class: "ri-search-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_181, _toDisplayString(t('search_results_count', { query: store.activeQuery, count: store.isLoading ? '…' : store.pagination.total })), 1 /* TEXT */),
                (store.cwd)
                  ? (_openBlock(), _createElementBlock("div", {
                      key: 0,
                      class: "btn-group btn-group-sm search-scope",
                      role: "group",
                      "aria-label": t('search_scope')
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: _normalizeClass(["btn btn-outline-secondary", { active: store.searchScope === 'all' }]),
                        "aria-pressed": store.searchScope === 'all' ? 'true' : 'false',
                        onClick: $event => (store.setSearchScope('all'))
                      }, _toDisplayString(t('search_scope_all')), 11 /* TEXT, CLASS, PROPS */, _hoisted_183),
                      _createElementVNode("button", {
                        type: "button",
                        class: _normalizeClass(["btn btn-outline-secondary", { active: store.searchScope === 'folder' }]),
                        "aria-pressed": store.searchScope === 'folder' ? 'true' : 'false',
                        onClick: $event => (store.setSearchScope('folder'))
                      }, _toDisplayString(t('search_scope_folder', { name: breadcrumbs[breadcrumbs.length - 1]?.name })), 11 /* TEXT, CLASS, PROPS */, _hoisted_184)
                    ], 8 /* PROPS */, _hoisted_182))
                  : _createCommentVNode("v-if", true),
                (filteredFiles.length)
                  ? (_openBlock(), _createElementBlock("button", {
                      key: 1,
                      type: "button",
                      class: "btn btn-link btn-sm p-0",
                      onClick: clearSearch
                    }, _toDisplayString(t('clear_search') || 'Clear search'), 9 /* TEXT, PROPS */, _hoisted_185))
                  : _createCommentVNode("v-if", true)
              ]))
            : _createCommentVNode("v-if", true),
          (store.activeQuery && !store.isLoading && store.searchSkipped.length)
            ? (_openBlock(), _createElementBlock("p", _hoisted_186, [
                _cache[71] || (_cache[71] = _createElementVNode("i", {
                  class: "ri-error-warning-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(t('search_skipped', { places: store.searchSkipped.map(displayPath).join(', ') })), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          (store.isLoading || (searchPending && filteredFiles.length === 0))
            ? (_openBlock(), _createElementBlock("div", _hoisted_187, [
                _createElementVNode("div", {
                  class: "spinner-border text-primary",
                  role: "status",
                  "aria-label": t('loading')
                }, null, 8 /* PROPS */, _hoisted_188)
              ]))
            : (store.error)
              ? (_openBlock(), _createElementBlock("div", _hoisted_189, [
                  _cache[74] || (_cache[74] = _createElementVNode("i", {
                    class: "ri-error-warning-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_190, _toDisplayString(store.error), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-danger btn-sm btn-icon-label",
                    onClick: reload
                  }, [
                    _cache[72] || (_cache[72] = _createElementVNode("i", {
                      class: "ri-refresh-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('try_again')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_191),
                  (store.cwd)
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "btn btn-outline-danger btn-sm btn-icon-label",
                        onClick: $event => (goToPath(''))
                      }, [
                        _cache[73] || (_cache[73] = _createElementVNode("i", {
                          class: "ri-home-4-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(t('open_root_folder')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_192))
                    : _createCommentVNode("v-if", true)
                ]))
              : (_openBlock(), _createElementBlock("div", _hoisted_193, [
                  (store.staleReason)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_194, [
                        _cache[75] || (_cache[75] = _createElementVNode("i", {
                          class: "ri-error-warning-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_195, _toDisplayString(store.staleReason) + " " + _toDisplayString(t('list_may_be_outdated')), 1 /* TEXT */),
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-outline-secondary btn-sm",
                          onClick: reload
                        }, _toDisplayString(t('try_again')), 9 /* TEXT, PROPS */, _hoisted_196)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (store.isTrashMode || (store.cwd && !store.activeQuery))
                    ? (_openBlock(), _createElementBlock("div", {
                        key: 1,
                        class: _normalizeClass(["mobile-up-row", store.isTrashMode ? 'd-flex' : 'd-flex d-sm-none'])
                      }, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-sm btn-icon-label mobile-up-btn",
                          onClick: _withModifiers(goUp, ["stop"]),
                          "data-testid": "mobile-up"
                        }, [
                          _cache[76] || (_cache[76] = _createElementVNode("i", {
                            class: "ri-arrow-left-s-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(store.isTrashMode ? trashReturnLabel : t('up')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_197)
                      ], 2 /* CLASS */))
                    : _createCommentVNode("v-if", true),
                  (!store.cwd && !store.isTrashMode && !store.activeQuery && (permitted('upload') || permitted('new-folder')))
                    ? (_openBlock(), _createElementBlock("p", _hoisted_198, [
                        _cache[77] || (_cache[77] = _createElementVNode("i", {
                          class: "ri-information-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('root_actions_hint')), 1 /* TEXT */)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (filteredFiles.length === 0)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_199, [
                        _createCommentVNode(" Icon with background circle "),
                        _createElementVNode("div", _hoisted_200, [
                          _createElementVNode("i", {
                            class: _normalizeClass([emptyStateIcon, "empty-state-icon-glyph"])
                          }, null, 2 /* CLASS */)
                        ]),
                        _createCommentVNode(" Title "),
                        _createElementVNode("h2", _hoisted_201, _toDisplayString(emptyStateTitle), 1 /* TEXT */),
                        _createCommentVNode(" Subtitle/Description "),
                        _createElementVNode("p", _hoisted_202, _toDisplayString(emptyStateDescription), 1 /* TEXT */),
                        _createCommentVNode(" CTA for Search (Clear) or first-run / empty folder actions "),
                        (store.searchQuery)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "btn btn-outline-primary btn-sm px-3",
                              onClick: clearSearch
                            }, [
                              _cache[78] || (_cache[78] = _createElementVNode("i", { class: "ri-close-circle-line me-1" }, null, -1 /* CACHED */)),
                              _createTextVNode(" " + _toDisplayString(t('clear_search') || 'Clear search'), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_203))
                          : (!store.isTrashMode)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_204, [
                                (can('upload'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 0,
                                      type: "button",
                                      class: "btn btn-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('upload')),
                                      "data-testid": "empty-upload"
                                    }, [
                                      _cache[79] || (_cache[79] = _createElementVNode("i", {
                                        class: "ri-upload-cloud-2-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('upload_files') || 'Upload files'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_205))
                                  : _createCommentVNode("v-if", true),
                                (can('new-folder'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 1,
                                      type: "button",
                                      class: "btn btn-outline-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('new-folder')),
                                      "data-testid": "empty-create-folder"
                                    }, [
                                      _cache[80] || (_cache[80] = _createElementVNode("i", {
                                        class: "ri-folder-add-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('new_folder') || 'New folder'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_206))
                                  : _createCommentVNode("v-if", true)
                              ]))
                            : _createCommentVNode("v-if", true),
                        (!store.searchQuery && can('upload'))
                          ? (_openBlock(), _createElementBlock("p", _hoisted_207, _toDisplayString(t('empty_dir_hint', 'You can also drag files here to upload them.')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]))
                    : (_openBlock(), _createElementBlock("div", _hoisted_208, [
                        _createElementVNode("div", {
                          class: _normalizeClass([[containerClass, { 'is-selecting': store.selectionMode }], "position-relative"]),
                          role: "grid",
                          "aria-multiselectable": "true",
                          "aria-label": t('files_list_label')
                        }, [
                          _createCommentVNode(" Header for List View "),
                          (store.viewMode === 'list')
                            ? (_openBlock(), _createElementBlock("div", _hoisted_210, [
                                _createElementVNode("div", _hoisted_211, [
                                  _cache[81] || (_cache[81] = _createElementVNode("div", {
                                    class: "list-view-header-spacer",
                                    "aria-hidden": "true"
                                  }, null, -1 /* CACHED */)),
                                  _createElementVNode("div", {
                                    class: "list-view-name-col",
                                    role: "columnheader",
                                    "aria-sort": store.sortBy === 'name' ? (store.sortDesc ? 'descending' : 'ascending') : null
                                  }, [
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "list-sort-btn",
                                      onClick: $event => (setSort('name'))
                                    }, [
                                      _createTextVNode(_toDisplayString(t('name')) + " ", 1 /* TEXT */),
                                      (store.sortBy === 'name')
                                        ? (_openBlock(), _createElementBlock("i", {
                                            key: 0,
                                            class: _normalizeClass(store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'),
                                            "aria-hidden": "true"
                                          }, null, 2 /* CLASS */))
                                        : _createCommentVNode("v-if", true)
                                    ], 8 /* PROPS */, _hoisted_213)
                                  ], 8 /* PROPS */, _hoisted_212),
                                  _createElementVNode("div", {
                                    class: "file-meta-col size-col",
                                    role: "columnheader",
                                    "aria-sort": store.sortBy === 'size' ? (store.sortDesc ? 'descending' : 'ascending') : null
                                  }, [
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "list-sort-btn",
                                      onClick: $event => (setSort('size'))
                                    }, [
                                      _createTextVNode(_toDisplayString(t('size')) + " ", 1 /* TEXT */),
                                      (store.sortBy === 'size')
                                        ? (_openBlock(), _createElementBlock("i", {
                                            key: 0,
                                            class: _normalizeClass(store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'),
                                            "aria-hidden": "true"
                                          }, null, 2 /* CLASS */))
                                        : _createCommentVNode("v-if", true)
                                    ], 8 /* PROPS */, _hoisted_215)
                                  ], 8 /* PROPS */, _hoisted_214),
                                  _createElementVNode("div", {
                                    class: "file-meta-col date-col",
                                    role: "columnheader",
                                    "aria-sort": store.sortBy === 'mtime' ? (store.sortDesc ? 'descending' : 'ascending') : null
                                  }, [
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "list-sort-btn",
                                      onClick: $event => (setSort('mtime'))
                                    }, [
                                      _createTextVNode(_toDisplayString(t('date')) + " ", 1 /* TEXT */),
                                      (store.sortBy === 'mtime')
                                        ? (_openBlock(), _createElementBlock("i", {
                                            key: 0,
                                            class: _normalizeClass(store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'),
                                            "aria-hidden": "true"
                                          }, null, 2 /* CLASS */))
                                        : _createCommentVNode("v-if", true)
                                    ], 8 /* PROPS */, _hoisted_217)
                                  ], 8 /* PROPS */, _hoisted_216)
                                ])
                              ]))
                            : _createCommentVNode("v-if", true),
                          _createCommentVNode(" File Loop "),
                          _createElementVNode("div", _hoisted_218, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filteredFiles, (file, index, ___, _cached) => {
                              const _memo = (rowState(file, index))
                              if (_cached && _cached.el && _cached.key === (file.path || file.originalPath || file.name) && _isMemoSame(_cached, _memo)) return _cached
                              const _item = (_openBlock(), _createElementBlock("div", {
                                key: file.path || file.originalPath || file.name,
                                class: _normalizeClass(["file-item", {'selected': isSelected(file), 'is-cut': isCut(file), 'drag-over': file.isDragOver}]),
                                role: "row",
                                "data-testid": "file-item",
                                tabindex: isTabStop(file, index) ? 0 : -1,
                                "aria-selected": isSelected(file) ? 'true' : 'false',
                                "data-file-name": file.name,
                                "data-file-path": file.path || file.originalPath,
                                draggable: "true",
                                onDragstart: $event => (onDragStart($event, file)),
                                onDragend: onDragEnd,
                                onDragover: _withModifiers($event => (file.type === 'dir' ? onDragOver($event, file) : null), ["prevent"]),
                                onDragleave: $event => (file.type === 'dir' ? onDragLeave(file) : null),
                                onDrop: _withModifiers($event => (file.type === 'dir' ? onDrop($event, file) : null), ["prevent"]),
                                onClick: _withModifiers($event => (handleItemClick($event, file)), ["stop"]),
                                onTouchstartPassive: $event => (handleTouchStart($event, file)),
                                onTouchmovePassive: handleTouchMove,
                                onTouchend: handleTouchEnd,
                                onTouchcancel: cancelPress,
                                onDblclick: _withModifiers($event => (handleItemDoubleClick(file)), ["stop"]),
                                onContextmenu: _withModifiers($event => (showContextMenu($event, file)), ["prevent","stop"]),
                                onFocus: $event => (keepFocused(file)),
                                onKeydown: $event => (handleItemKey($event, file))
                              }, [
                                _createElementVNode("div", _hoisted_219, [
                                  (store.viewMode === 'grid' && isImage(file))
                                    ? (_openBlock(), _createElementBlock("img", {
                                        key: 0,
                                        src: getThumbUrl(file),
                                        alt: "",
                                        class: "rounded shadow-sm thumb-grid",
                                        width: "96",
                                        height: "96",
                                        loading: "lazy",
                                        decoding: "async",
                                        draggable: "false",
                                        onError: $event => (file.thumbFailed = true)
                                      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_220))
                                    : (_openBlock(), _createElementBlock("i", {
                                        key: 1,
                                        class: _normalizeClass(getIcon(file)),
                                        "aria-hidden": "true"
                                      }, null, 2 /* CLASS */)),
                                  (store.selectionMode)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_221, [
                                        _createElementVNode("i", {
                                          class: _normalizeClass(isSelected(file) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-blank-circle-line')
                                        }, null, 2 /* CLASS */)
                                      ]))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createElementVNode("div", {
                                  class: "file-name",
                                  role: "gridcell",
                                  title: displayName(file)
                                }, [
                                  (file.type === 'dir')
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_223, _toDisplayString(t('folder_type')) + ": ", 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  _createElementVNode("span", _hoisted_224, _toDisplayString(displayName(file)), 1 /* TEXT */),
                                  (isCut(file))
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_225, ", " + _toDisplayString(t('entry_is_cut')), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.is_shared)
                                    ? (_openBlock(), _createElementBlock("span", {
                                        key: 2,
                                        class: "shared-pill",
                                        title: t('share_status_shared') || 'Shared'
                                      }, [
                                        _cache[82] || (_cache[82] = _createElementVNode("i", {
                                          class: "ri-share-forward-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_227, _toDisplayString(t('shared_badge_label') || 'Shared'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_226))
                                    : _createCommentVNode("v-if", true),
                                  (file.is_mount && file.is_external)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_228, _toDisplayString(t('mount') || 'Mount'), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.type === 'dir' && !store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 4,
                                        type: "button",
                                        tabindex: "-1",
                                        class: "folder-open-btn d-md-none",
                                        onClick: _withModifiers($event => (open(file)), ["stop"]),
                                        "aria-label": (t('open') || 'Open') + ': ' + displayName(file),
                                        title: t('open') || 'Open'
                                      }, [...(_cache[83] || (_cache[83] = [
                                        _createElementVNode("i", {
                                          class: "ri-arrow-right-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)
                                      ]))], 8 /* PROPS */, _hoisted_229))
                                    : _createCommentVNode("v-if", true),
                                  (store.viewMode === 'list' && !store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_230, _toDisplayString(mobileMetaLine(file)), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (store.activeQuery && file.path)
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 6,
                                        type: "button",
                                        tabindex: "-1",
                                        class: "file-result-path text-muted text-truncate",
                                        title: t('show_in_folder') + ': ' + displayPath(file.path),
                                        onClick: _withModifiers($event => (showInFolder(file)), ["stop"]),
                                        onDblclick: _withModifiers(() => {}, ["stop"]),
                                        "data-testid": "show-in-folder"
                                      }, _toDisplayString(resultFolder(file)), 41 /* TEXT, PROPS, NEED_HYDRATION */, _hoisted_231))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_232, [
                                        _createElementVNode("div", _hoisted_233, _toDisplayString(trashExpiryLabel(file)), 1 /* TEXT */),
                                        _createElementVNode("div", {
                                          class: "text-truncate",
                                          title: displayPath(file.originalPath || file.name)
                                        }, _toDisplayString(displayPath(file.originalPath || file.name)), 9 /* TEXT, PROPS */, _hoisted_234),
                                        (file.deletedAt && store.viewMode === 'grid')
                                          ? (_openBlock(), _createElementBlock("div", {
                                              key: 0,
                                              title: formatDateExact(file.deletedAt)
                                            }, _toDisplayString(formatDate(file.deletedAt)), 9 /* TEXT, PROPS */, _hoisted_235))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode && !store.selectionMode && permitted('restore'))
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 8,
                                        type: "button",
                                        class: "btn btn-link btn-sm p-0 text-success trash-restore-btn",
                                        onClick: _withModifiers($event => (restoreTrashItem(file)), ["stop"]),
                                        "aria-label": (t('restore') || 'Restore') + ': ' + displayName(file),
                                        title: t('restore') || 'Restore'
                                      }, [
                                        _cache[84] || (_cache[84] = _createElementVNode("i", {
                                          class: "ri-restart-line me-1",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_237, _toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_236))
                                    : _createCommentVNode("v-if", true)
                                ], 8 /* PROPS */, _hoisted_222),
                                _createCommentVNode(" List View Meta "),
                                (store.viewMode === 'list')
                                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                      _createElementVNode("div", _hoisted_238, _toDisplayString(file.type === 'dir' ? '' : formatSize(file.size)), 1 /* TEXT */),
                                      _createElementVNode("div", {
                                        class: "file-meta-col date-col tabular-nums",
                                        role: "gridcell",
                                        title: formatDateExact(file.mtime)
                                      }, _toDisplayString(formatDate(file.mtime)), 9 /* TEXT, PROPS */, _hoisted_239)
                                    ], 64 /* STABLE_FRAGMENT */))
                                  : _createCommentVNode("v-if", true),
                                (store.viewMode === 'grid' && !store.isTrashMode && file.type !== 'dir' && file.size != null)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_240, _toDisplayString(formatSize(file.size)), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true)
                              ], 42 /* CLASS, PROPS, NEED_HYDRATION */, ["tabindex", "aria-selected", "data-file-name", "data-file-path", "onDragstart", "onDragend", "onDragover", "onDragleave", "onDrop", "onClick", "onTouchstartPassive", "onTouchmovePassive", "onTouchend", "onTouchcancel", "onDblclick", "onContextmenu", "onFocus", "onKeydown"]))
                              _item.memo = _memo
                              return _item
                            }, _cache, 0), 128 /* KEYED_FRAGMENT */))
                          ])
                        ], 10 /* CLASS, PROPS */, _hoisted_209)
                      ]))
                ]))
        ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_171),
        (detailsPaneOpen && store.isMobile)
          ? (_openBlock(), _createElementBlock("div", {
              key: 1,
              class: "details-backdrop d-lg-none",
              onClick: closeDetailsPane
            }, null, 8 /* PROPS */, _hoisted_241))
          : _createCommentVNode("v-if", true),
        detailsPaneOpen
          ? (_openBlock(), _createElementBlock("aside", {
              key: 2,
              ref: "detailsPane",
              class: "details-pane p-3",
              "aria-labelledby": "detailsPaneTitle",
              role: store.isMobile ? 'dialog' : null,
              "aria-modal": store.isMobile ? 'true' : null,
              onKeydown: _withKeys(trapSheetFocus, ["tab"]),
              onClick: _withModifiers(() => {}, ["stop"])
            }, [
              _createElementVNode("div", _hoisted_243, [
                _createElementVNode("h2", _hoisted_244, _toDisplayString(t('details')), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeDetailsPane,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_245)
              ]),
              (!detailsItem)
                ? (_openBlock(), _createElementBlock("div", _hoisted_246, [
                    _cache[85] || (_cache[85] = _createElementVNode("i", {
                      class: "ri-information-line d-block fs-2 mb-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t(touchOnly ? 'touch_select_hint' : 'details_empty')), 1 /* TEXT */)
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_247, [
                    _createElementVNode("div", _hoisted_248, [
                      (!detailsItem.isBulk && isImage(detailsItem))
                        ? (_openBlock(), _createElementBlock("img", {
                            key: 0,
                            src: getThumbUrl(detailsItem),
                            class: "w-100 h-100 object-fit-cover",
                            alt: detailsItem.name
                          }, null, 8 /* PROPS */, _hoisted_249))
                        : (_openBlock(), _createElementBlock("i", {
                            key: 1,
                            class: _normalizeClass([getIcon(detailsItem), "details-preview-icon"]),
                            "aria-hidden": "true"
                          }, null, 2 /* CLASS */))
                    ]),
                    _createElementVNode("div", _hoisted_250, [
                      _createElementVNode("div", _hoisted_251, [
                        _createElementVNode("div", _hoisted_252, _toDisplayString(displayName(detailsItem)), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_253, _toDisplayString(displayPath(detailsItem.path)), 1 /* TEXT */)
                      ]),
                      (!detailsItem.isBulk)
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            class: "btn btn-outline-secondary btn-sm",
                            onClick: $event => (toggleBookmark(detailsItem)),
                            "aria-label": store.isBookmarked(detailsItem) ? t('remove_bookmark') : t('add_bookmark'),
                            title: store.isBookmarked(detailsItem) ? t('remove_bookmark') : t('add_bookmark')
                          }, [
                            _createElementVNode("i", {
                              class: _normalizeClass(store.isBookmarked(detailsItem) ? 'ri-star-fill' : 'ri-star-line'),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */)
                          ], 8 /* PROPS */, _hoisted_254))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _createElementVNode("dl", _hoisted_255, [
                      _createElementVNode("dt", _hoisted_256, _toDisplayString(t('type')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-7 text-truncate",
                        title: detailsItem.mime || ''
                      }, _toDisplayString(detailsTypeLabel), 9 /* TEXT, PROPS */, _hoisted_257),
                      (detailsItem.type !== 'dir' && detailsItem.type !== 'multiple')
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                            _createElementVNode("dt", _hoisted_258, _toDisplayString(t('size')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_259, _toDisplayString(detailsItem.type === 'dir' ? '—' : formatSize(detailsItem.size)), 1 /* TEXT */)
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("dt", _hoisted_260, _toDisplayString(t('date')), 1 /* TEXT */),
                      _createElementVNode("dd", _hoisted_261, _toDisplayString(formatDateExact(detailsItem.mtime)), 1 /* TEXT */),
                      _createElementVNode("dt", _hoisted_262, _toDisplayString(t('perms')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-7",
                        title: detailsItem.perms || ''
                      }, _toDisplayString(detailsPermissionsLabel), 9 /* TEXT, PROPS */, _hoisted_263),
                      (!detailsItem.isBulk)
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                            _createElementVNode("dt", _hoisted_264, _toDisplayString(t('share_state')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_265, [
                              _createElementVNode("span", {
                                class: _normalizeClass(["badge", detailsItem.is_shared ? 'text-bg-primary' : 'text-bg-secondary'])
                              }, _toDisplayString(detailsShareLabel), 3 /* TEXT, CLASS */)
                            ])
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (!detailsItem.isBulk && detailsItem.type === 'dir' && detailsItem.path && !store.isTrashMode)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                          _createElementVNode("div", _hoisted_266, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
                          _createElementVNode("div", {
                            class: "folder-color-picker mb-3",
                            role: "group",
                            "aria-label": t('folder_color') || 'Folder colour'
                          }, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folderColorOptions, (c) => {
                              return (_openBlock(), _createElementBlock("button", {
                                key: c.key || 'default',
                                type: "button",
                                class: _normalizeClass(["folder-swatch", c.key ? 'folder-c-' + c.key : 'folder-c-default']),
                                "aria-pressed": folderColorOf(detailsItem) === c.key ? 'true' : 'false',
                                "aria-label": c.label,
                                title: c.label,
                                onClick: _withModifiers($event => (setFolderColor(detailsItem, c.key)), ["stop"])
                              }, [
                                (folderColorOf(detailsItem) === c.key)
                                  ? (_openBlock(), _createElementBlock("i", _hoisted_269))
                                  : _createCommentVNode("v-if", true)
                              ], 10 /* CLASS, PROPS */, _hoisted_268))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_267)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_270, [
                      (can('edit'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            class: "btn btn-primary btn-sm",
                            onClick: $event => (run('edit')),
                            "data-testid": "details-edit"
                          }, [
                            _cache[86] || (_cache[86] = _createElementVNode("i", {
                              class: "ri-file-edit-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_271))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("button", {
                        class: "btn btn-outline-primary btn-sm",
                        onClick: $event => (run('properties')),
                        disabled: !can('properties')
                      }, [
                        _cache[87] || (_cache[87] = _createElementVNode("i", {
                          class: "ri-information-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_272),
                      (can('share'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 1,
                            class: "btn btn-outline-primary btn-sm",
                            onClick: $event => (run('share'))
                          }, [
                            _cache[88] || (_cache[88] = _createElementVNode("i", {
                              class: "ri-share-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_273))
                        : _createCommentVNode("v-if", true)
                    ])
                  ]))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_242))
          : _createCommentVNode("v-if", true)
      ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_141),
      _createCommentVNode(" Footer: selection dock floats above the status bar, so selecting never shifts the file list "),
      _createElementVNode("div", _hoisted_274, [
        _createCommentVNode(" The open details cover a small screen and offer their own actions. "),
        (store.selectedItems.length > 0 && !(detailsPaneOpen && store.isMobile))
          ? (_openBlock(), _createElementBlock("div", {
              key: 0,
              class: "selection-dock",
              role: "region",
              "aria-label": t('selection_bar_label'),
              "data-testid": "selection-dock"
            }, [
              _createElementVNode("div", _hoisted_276, [
                _cache[89] || (_cache[89] = _createElementVNode("i", {
                  class: "ri-checkbox-multiple-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('selected_count', {count: store.selectedItems.length})), 1 /* TEXT */)
              ]),
              pageSelected
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    type: "button",
                    class: "btn btn-link btn-sm p-0 text-nowrap",
                    onClick: selectAllPages,
                    "data-testid": "select-all-pages"
                  }, _toDisplayString(t('select_all_pages', { count: store.pagination.total })), 9 /* TEXT, PROPS */, _hoisted_277))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-link btn-sm selection-dock-clear",
                onClick: clearSelection,
                "aria-label": t('clear_selection'),
                title: t('clear_selection')
              }, [
                _cache[90] || (_cache[90] = _createElementVNode("i", {
                  class: "ri-close-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_279, _toDisplayString(t('clear_selection_short') || 'Clear'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_278),
              _cache[100] || (_cache[100] = _createElementVNode("div", {
                class: "selection-dock-divider",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_280, [
                (store.isTrashMode)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                      (can('restore'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "btn btn-success btn-sm btn-icon-label",
                            onClick: $event => (run('restore')),
                            "data-testid": "selection-restore",
                            "aria-label": t('restore')
                          }, [
                            _cache[91] || (_cache[91] = _createElementVNode("i", {
                              class: "ri-restart-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_282, _toDisplayString(t('restore')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_281))
                        : _createCommentVNode("v-if", true),
                      (can('delete-permanent'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 1,
                            type: "button",
                            class: "btn btn-outline-danger btn-sm btn-icon-label",
                            onClick: $event => (run('delete-permanent')),
                            "aria-label": t('delete_perm'),
                            "data-testid": "selection-delete-permanent"
                          }, [
                            _cache[92] || (_cache[92] = _createElementVNode("i", {
                              class: "ri-delete-bin-2-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_284, _toDisplayString(t('delete_perm')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_283))
                        : _createCommentVNode("v-if", true)
                    ], 64 /* STABLE_FRAGMENT */))
                  : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                      (can('download'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "btn btn-primary btn-sm btn-icon-label",
                            onClick: $event => (run('download')),
                            "aria-label": t('download'),
                            "data-testid": "selection-download"
                          }, [
                            _cache[93] || (_cache[93] = _createElementVNode("i", {
                              class: "ri-download-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_286, _toDisplayString(t('download')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_285))
                        : _createCommentVNode("v-if", true),
                      (can('edit'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 1,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label selection-dock-edit",
                            onClick: $event => (run('edit')),
                            "aria-label": t('edit'),
                            "data-testid": "selection-edit"
                          }, [
                            _cache[94] || (_cache[94] = _createElementVNode("i", {
                              class: "ri-file-edit-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_288, _toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_287))
                        : _createCommentVNode("v-if", true),
                      (can('share'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 2,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label",
                            onClick: $event => (run('share')),
                            "aria-label": t('share'),
                            title: t('share'),
                            "data-testid": "selection-share"
                          }, [
                            _cache[95] || (_cache[95] = _createElementVNode("i", {
                              class: "ri-share-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_290, _toDisplayString(t('share')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_289))
                        : _createCommentVNode("v-if", true),
                      (can('rename'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 3,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label selection-dock-rename",
                            onClick: $event => (run('rename')),
                            "aria-label": t('rename'),
                            title: t('rename'),
                            "data-testid": "selection-rename"
                          }, [
                            _cache[96] || (_cache[96] = _createElementVNode("i", {
                              class: "ri-edit-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_292, _toDisplayString(t('rename')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_291))
                        : _createCommentVNode("v-if", true),
                      (can('copy'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 4,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label",
                            onClick: $event => (run('copy')),
                            "aria-label": t('copy'),
                            title: t('copy'),
                            "data-testid": "selection-copy"
                          }, [
                            _cache[97] || (_cache[97] = _createElementVNode("i", {
                              class: "ri-file-copy-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_294, _toDisplayString(t('copy')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_293))
                        : _createCommentVNode("v-if", true),
                      (can('cut'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 5,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label",
                            onClick: $event => (run('cut')),
                            "aria-label": t('cut'),
                            title: t('cut')
                          }, [
                            _cache[98] || (_cache[98] = _createElementVNode("i", {
                              class: "ri-scissors-cut-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_296, _toDisplayString(t('cut')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_295))
                        : _createCommentVNode("v-if", true),
                      (permitted('delete'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 6,
                            type: "button",
                            class: "btn btn-outline-danger btn-sm btn-icon-label",
                            onClick: $event => (run('delete')),
                            disabled: !can('delete'),
                            "aria-label": t('delete'),
                            title: t('delete'),
                            "data-testid": "selection-delete"
                          }, [
                            _cache[99] || (_cache[99] = _createElementVNode("i", {
                              class: "ri-delete-bin-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_298, _toDisplayString(t('delete')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_297))
                        : _createCommentVNode("v-if", true)
                    ], 64 /* STABLE_FRAGMENT */))
              ])
            ], 8 /* PROPS */, _hoisted_275))
          : pasteDockVisible
            ? (_openBlock(), _createElementBlock("div", {
                key: 1,
                class: "selection-dock paste-dock",
                role: "region",
                "aria-label": t('clipboard'),
                "data-testid": "paste-dock"
              }, [
                _createElementVNode("div", _hoisted_300, [
                  _createElementVNode("span", null, _toDisplayString(store.clipboard.items.length === 1 ? t('clipboard_count_one') : t('clipboard_count', { count: store.clipboard.items.length })), 1 /* TEXT */)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link btn-sm selection-dock-clear",
                  onClick: clearClipboard,
                  "aria-label": t('clipboard_clear'),
                  title: t('clipboard_clear')
                }, [...(_cache[101] || (_cache[101] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_301),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm btn-icon-label",
                  disabled: !can('paste'),
                  onClick: $event => (run('paste')),
                  "data-testid": "paste-here"
                }, [
                  _cache[102] || (_cache[102] = _createElementVNode("i", {
                    class: "ri-clipboard-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", null, _toDisplayString(t('paste_here')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_302)
              ], 8 /* PROPS */, _hoisted_299))
            : _createCommentVNode("v-if", true),
        (store.progress)
          ? (_openBlock(), _createElementBlock("div", _hoisted_303, [
              _cache[103] || (_cache[103] = _createElementVNode("span", {
                class: "spinner-border spinner-border-sm",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_304, _toDisplayString(store.progress), 1 /* TEXT */)
            ]))
          : _createCommentVNode("v-if", true),
        _createCommentVNode(" Offer to take the last change back. Screen readers hear the message through the announcement. "),
        (store.undoOffer?.visible && !store.progress)
          ? (_openBlock(), _createElementBlock("div", {
              key: 3,
              class: "undo-bar",
              role: "region",
              "aria-label": t('undo'),
              "data-testid": "undo-bar",
              onMouseenter: $event => (holdUndo(true)),
              onMouseleave: $event => (holdUndo(false)),
              onFocusin: $event => (holdUndo(true)),
              onFocusout: $event => (holdUndo(false))
            }, [
              _cache[104] || (_cache[104] = _createElementVNode("i", {
                class: "ri-checkbox-circle-line text-success-emphasis",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_306, _toDisplayString(store.undoOffer.message), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                onClick: undoLast,
                title: shortcutModifier + '+Z',
                "data-testid": "undo"
              }, _toDisplayString(t('undo')), 9 /* TEXT, PROPS */, _hoisted_307),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                onClick: dismissUndo,
                "aria-label": t('close')
              }, null, 8 /* PROPS */, _hoisted_308)
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_305))
          : _createCommentVNode("v-if", true),
        _createCommentVNode(" Status Bar "),
        _createElementVNode("div", _hoisted_309, [
          _createElementVNode("div", _hoisted_310, [
            _createElementVNode("span", null, _toDisplayString(itemsCountLabel), 1 /* TEXT */),
            (connectionMode !== 'local')
              ? (_openBlock(), _createElementBlock("span", _hoisted_311, "(" + _toDisplayString(connectionMode.toUpperCase()) + ")", 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ]),
          (!store.isTrashMode && !store.activeQuery && store.pagination.total > store.pagination.pageSize)
            ? (_openBlock(), _createElementBlock("div", _hoisted_312, [
                _createElementVNode("nav", { "aria-label": t('file_list_pagination') || 'File list pagination' }, [
                  _createElementVNode("ul", _hoisted_314, [
                    _createElementVNode("li", {
                      class: _normalizeClass(["page-item", {disabled: store.pagination.page <= 1}])
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "page-link d-flex align-items-center",
                        disabled: store.pagination.page <= 1,
                        onClick: $event => (changePage(-1)),
                        "aria-label": t('previous_page') || 'Previous page'
                      }, [
                        _cache[105] || (_cache[105] = _createElementVNode("i", { class: "ri-arrow-left-s-line" }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_316, _toDisplayString(t('prev')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_315)
                    ], 2 /* CLASS */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(paginationPages, (p) => {
                      return (_openBlock(), _createElementBlock("li", {
                        key: p.key,
                        class: _normalizeClass(["page-item", {active: p.type === 'page' && p.number === store.pagination.page, disabled: p.type === 'ellipsis'}])
                      }, [
                        (p.type === 'ellipsis')
                          ? (_openBlock(), _createElementBlock("span", _hoisted_317, "…"))
                          : (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "page-link",
                              "aria-current": p.number === store.pagination.page ? 'page' : null,
                              onClick: $event => (goToPage(p.number))
                            }, _toDisplayString(p.number), 9 /* TEXT, PROPS */, _hoisted_318))
                      ], 2 /* CLASS */))
                    }), 128 /* KEYED_FRAGMENT */)),
                    _createElementVNode("li", {
                      class: _normalizeClass(["page-item", {disabled: store.pagination.page >= totalPages}])
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "page-link d-flex align-items-center",
                        disabled: store.pagination.page >= totalPages,
                        onClick: $event => (changePage(1)),
                        "aria-label": t('next_page') || 'Next page'
                      }, [
                        _createElementVNode("span", _hoisted_320, _toDisplayString(t('next')), 1 /* TEXT */),
                        _cache[106] || (_cache[106] = _createElementVNode("i", { class: "ri-arrow-right-s-line" }, null, -1 /* CACHED */))
                      ], 8 /* PROPS */, _hoisted_319)
                    ], 2 /* CLASS */)
                  ])
                ], 8 /* PROPS */, _hoisted_313),
                _createElementVNode("span", _hoisted_321, _toDisplayString(t('page_info', {current: store.pagination.page, total: totalPages})), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_322, [
            _createElementVNode("label", _hoisted_323, _toDisplayString(t('rows_per_page') || 'Rows per page'), 1 /* TEXT */),
            _createElementVNode("select", {
              id: "pageSizeSelect",
              class: "form-select form-select-sm w-auto",
              "aria-label": t('rows_per_page') || 'Rows per page',
              value: store.pagination.pageSize,
              onChange: $event => (setPageSize($event))
            }, [...(_cache[107] || (_cache[107] = [
              _createElementVNode("option", { value: "25" }, "25", -1 /* CACHED */),
              _createElementVNode("option", { value: "50" }, "50", -1 /* CACHED */),
              _createElementVNode("option", { value: "100" }, "100", -1 /* CACHED */),
              _createElementVNode("option", { value: "200" }, "200", -1 /* CACHED */)
            ]))], 40 /* PROPS, NEED_HYDRATION */, _hoisted_324)
          ])
        ])
      ]),
      _createCommentVNode(" Modals "),
      _createCommentVNode(" Editor Modal "),
      _createElementVNode("div", _hoisted_325, [
        _createElementVNode("div", _hoisted_326, [
          _createElementVNode("div", _hoisted_327, [
            _createElementVNode("div", _hoisted_328, [
              _createElementVNode("h2", _hoisted_329, [
                editorFile
                  ? (_openBlock(), _createElementBlock("i", {
                      key: 0,
                      class: _normalizeClass(getIcon(editorFile)),
                      "aria-hidden": "true"
                    }, null, 2 /* CLASS */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("span", _hoisted_330, _toDisplayString(t(editorReadOnly ? 'viewing' : 'editing', {name: editorFile?.name})), 1 /* TEXT */),
                _cache[108] || (_cache[108] = _createTextVNode(" ", -1 /* CACHED */)),
                editorDirty
                  ? (_openBlock(), _createElementBlock("span", _hoisted_331, _toDisplayString(t('unsaved_changes') || 'Unsaved changes'), 1 /* TEXT */))
                  : editorSaveStatus
                    ? (_openBlock(), _createElementBlock("span", _hoisted_332, _toDisplayString(editorSaveStatus), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-sm btn-outline-secondary btn-icon-label ms-auto me-2",
                onClick: findInEditor,
                disabled: editorLoading,
                "aria-label": t('editor_search'),
                title: t('editor_search') + ' (' + shortcutModifier + '+F)',
                "data-testid": "editor-find"
              }, [...(_cache[109] || (_cache[109] = [
                _createElementVNode("i", {
                  class: "ri-search-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_333),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["btn btn-sm btn-outline-secondary btn-icon-label", {active: editorWrap}]),
                "aria-pressed": editorWrap,
                onClick: toggleEditorWrap,
                disabled: editorLoading,
                "aria-label": t('editor_wrap'),
                title: t('editor_wrap'),
                "data-testid": "editor-wrap"
              }, [...(_cache[110] || (_cache[110] = [
                _createElementVNode("i", {
                  class: "ri-text-wrap",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_334),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close ms-2",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_335)
            ]),
            _createElementVNode("div", _hoisted_336, [
              editorLoading
                ? (_openBlock(), _createElementBlock("div", _hoisted_337, [
                    _cache[111] || (_cache[111] = _createElementVNode("span", {
                      class: "spinner-border spinner-border-sm",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_338, _toDisplayString(t('editor_loading') || 'Loading editor…'), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true),
              _cache[112] || (_cache[112] = _createElementVNode("div", {
                id: "aceEditor",
                class: "h-100 w-100"
              }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_339, _toDisplayString(editorSaveStatus), 1 /* TEXT */)
            ]),
            (!editorReadOnly)
              ? (_openBlock(), _createElementBlock("div", _hoisted_340, [
                  _createElementVNode("span", _hoisted_341, _toDisplayString(t('editor_keyboard_hint', { modifier: shortcutModifier })), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    disabled: editorLoading || !editorDirty,
                    onClick: saveFile
                  }, _toDisplayString(t('save')), 9 /* TEXT, PROPS */, _hoisted_342)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      _createCommentVNode(" Diff Modal "),
      _createElementVNode("div", _hoisted_343, [
        _createElementVNode("div", _hoisted_344, [
          _createElementVNode("div", _hoisted_345, [
            _createElementVNode("div", _hoisted_346, [
              _createElementVNode("h2", _hoisted_347, _toDisplayString(diffNames.title), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_348)
            ]),
            _createElementVNode("div", _hoisted_349, [
              _createElementVNode("div", _hoisted_350, [
                _createElementVNode("div", _hoisted_351, [
                  _cache[113] || (_cache[113] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.left), 1 /* TEXT */)
                ]),
                _createElementVNode("div", _hoisted_352, [
                  _cache[114] || (_cache[114] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.right), 1 /* TEXT */)
                ])
              ]),
              (diffNames.identical)
                ? (_openBlock(), _createElementBlock("p", _hoisted_353, _toDisplayString(t('diff_identical')), 1 /* TEXT */))
                : (diffNames.newlineOnly)
                  ? (_openBlock(), _createElementBlock("p", _hoisted_354, _toDisplayString(t('diff_newline_only')), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true),
              _cache[115] || (_cache[115] = _createElementVNode("div", { id: "diffViewer" }, null, -1 /* CACHED */))
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Preview Modal "),
      _createElementVNode("div", _hoisted_355, [
        _createElementVNode("div", _hoisted_356, [
          _createElementVNode("div", _hoisted_357, [
            _createElementVNode("div", _hoisted_358, [
              _createElementVNode("h2", _hoisted_359, _toDisplayString(previewState.filename), 1 /* TEXT */),
              (previewState.position)
                ? (_openBlock(), _createElementBlock("span", _hoisted_360, _toDisplayString(previewState.position), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _createElementVNode("span", _hoisted_361, _toDisplayString(previewState.filename ? [previewState.filename, previewState.position].filter(Boolean).join(', ') : ''), 1 /* TEXT */),
              (previewState.download)
                ? (_openBlock(), _createElementBlock("a", {
                    key: 1,
                    href: previewState.download,
                    download: "",
                    class: "btn btn-sm btn-outline-light btn-icon-label ms-auto",
                    "data-testid": "preview-download",
                    "aria-label": t('download'),
                    title: t('download')
                  }, [...(_cache[116] || (_cache[116] = [
                    _createElementVNode("i", {
                      class: "ri-download-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_362))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close btn-close-white ms-2",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_363)
            ]),
            _createElementVNode("div", {
              class: _normalizeClass(["modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body", { 'preview-stage': previewState.list.length > 1 }])
            }, [
              _createCommentVNode(" Image "),
              (previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_364, [
                    _cache[117] || (_cache[117] = _createElementVNode("i", {
                      class: "ri-image-line fs-1 d-block mb-3",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("p", _hoisted_365, _toDisplayString(t('preview_failed')), 1 /* TEXT */),
                    (previewState.download)
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          href: previewState.download,
                          download: "",
                          class: "btn btn-outline-light"
                        }, _toDisplayString(t('download')), 9 /* TEXT, PROPS */, _hoisted_366))
                      : _createCommentVNode("v-if", true)
                  ]))
                : (previewState.type === 'image')
                  ? (_openBlock(), _createElementBlock("img", {
                      key: 1,
                      src: previewState.src,
                      class: "img-fluid rounded max-h-90vh",
                      alt: previewState.filename,
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_367))
                  : _createCommentVNode("v-if", true),
              _createCommentVNode(" Video "),
              (previewState.type === 'video' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("video", {
                    key: 2,
                    src: previewState.src,
                    controls: "",
                    autoplay: "",
                    class: "w-100 max-h-90vh",
                    onError: previewError
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_368))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Audio "),
              (previewState.type === 'audio' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_369, [
                    _cache[118] || (_cache[118] = _createElementVNode("i", { class: "ri-music-2-line fs-1 text-white-50 d-block mb-3" }, null, -1 /* CACHED */)),
                    _createElementVNode("audio", {
                      src: previewState.src,
                      controls: "",
                      autoplay: "",
                      class: "w-100",
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_370)
                  ]))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" PDF "),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("iframe", {
                    key: 4,
                    src: previewState.src,
                    title: previewState.filename,
                    class: "w-100 preview-pdf-frame"
                  }, null, 8 /* PROPS */, _hoisted_371))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Controls "),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 5,
                    class: "btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle",
                    onClick: _withModifiers(prevPreview, ["stop"]),
                    "aria-disabled": previewState.index <= 0,
                    "aria-label": t('prev') || 'Previous'
                  }, [...(_cache[119] || (_cache[119] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-left-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_372))
                : _createCommentVNode("v-if", true),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 6,
                    class: "btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle",
                    onClick: _withModifiers(nextPreview, ["stop"]),
                    "aria-disabled": previewState.index >= previewState.list.length - 1,
                    "aria-label": t('next') || 'Next'
                  }, [...(_cache[120] || (_cache[120] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-right-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_373))
                : _createCommentVNode("v-if", true)
            ], 2 /* CLASS */)
          ])
        ])
      ]),
      _createCommentVNode(" Properties Modal "),
      _createElementVNode("div", _hoisted_374, [
        _createElementVNode("div", _hoisted_375, [
          _createElementVNode("div", _hoisted_376, [
            _createElementVNode("div", _hoisted_377, [
              _createElementVNode("h2", _hoisted_378, _toDisplayString(t('properties')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_379)
            ]),
            propFile
              ? (_openBlock(), _createElementBlock("div", _hoisted_380, [
                  _createElementVNode("div", _hoisted_381, [
                    _createElementVNode("i", {
                      class: _normalizeClass([getIcon(propFile), "icon-large"])
                    }, null, 2 /* CLASS */),
                    _createElementVNode("h3", _hoisted_382, _toDisplayString(displayName(propFile)), 1 /* TEXT */)
                  ]),
                  _createElementVNode("section", _hoisted_383, [
                    _createElementVNode("h3", _hoisted_384, _toDisplayString(t('properties_metadata')), 1 /* TEXT */),
                    _createElementVNode("table", _hoisted_385, [
                      _createElementVNode("tbody", null, [
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('name')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(displayName(propFile)), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('location')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(displayPath(propFile.path || propFile.originalPath)), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('size')), 1 /* TEXT */),
                          _createElementVNode("td", null, [
                            _createTextVNode(_toDisplayString(formatSize(propFile.size)), 1 /* TEXT */),
                            (propFile.withoutFolders)
                              ? (_openBlock(), _createElementBlock("span", _hoisted_386, " (" + _toDisplayString(t('size_without_folders')) + ")", 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (propFile.type === 'dir')
                              ? (_openBlock(), _createElementBlock("button", {
                                  key: 1,
                                  class: "btn btn-link btn-sm p-0 ms-2 text-decoration-none",
                                  onClick: calcDirSize
                                }, [
                                  _cache[121] || (_cache[121] = _createElementVNode("i", {
                                    class: "ri-calculator-line",
                                    "aria-hidden": "true"
                                  }, null, -1 /* CACHED */)),
                                  _createTextVNode(" " + _toDisplayString(t('calculate')), 1 /* TEXT */)
                                ], 8 /* PROPS */, _hoisted_387))
                              : _createCommentVNode("v-if", true)
                          ])
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('type')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.mime || '' }, _toDisplayString(friendlyTypeLabel(propFile)), 9 /* TEXT, PROPS */, _hoisted_388)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('date')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(formatDateExact(propFile.mtime)), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('perms')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.perms || '' }, _toDisplayString(friendlyPermissions(propFile.perms)), 9 /* TEXT, PROPS */, _hoisted_389)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('owner')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(propFile.owner || '-'), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('group')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(propFile.group || '-'), 1 /* TEXT */)
                        ])
                      ])
                    ])
                  ]),
                  isAdmin
                    ? (_openBlock(), _createElementBlock("details", _hoisted_390, [
                        _createElementVNode("summary", _hoisted_391, [
                          _cache[122] || (_cache[122] = _createElementVNode("i", {
                            class: "ri-shield-keyhole-line text-warning-emphasis fs-5",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(t('properties_ownership_actions')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_392, _toDisplayString(t('properties_ownership_desc')), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_393, [
                          _createElementVNode("div", _hoisted_394, [
                            _createElementVNode("label", _hoisted_395, _toDisplayString(t('owner')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propOwner",
                              name: "owner",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.owner) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_396), [
                              [_vModelText, propFile.owner]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_397, [
                            _createElementVNode("label", _hoisted_398, _toDisplayString(t('group')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propGroup",
                              name: "group",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.group) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_399), [
                              [_vModelText, propFile.group]
                            ])
                          ])
                        ]),
                        _createElementVNode("div", _hoisted_400, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "propRecursive",
                            "onUpdate:modelValue": $event => ((propFile.recursive) = $event)
                          }, null, 8 /* PROPS */, _hoisted_401), [
                            [_vModelCheckbox, propFile.recursive]
                          ]),
                          _createElementVNode("label", _hoisted_402, _toDisplayString(t('apply_recursively')), 1 /* TEXT */)
                        ]),
                        (propFile.recursive)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_403, _toDisplayString(t('recursive_owner_warning')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_404, [
                          _createElementVNode("div", _hoisted_405, _toDisplayString(propertiesTargetSummary), 1 /* TEXT */),
                          _createElementVNode("button", {
                            class: "btn btn-warning btn-sm",
                            type: "button",
                            onClick: saveChown
                          }, [
                            _cache[123] || (_cache[123] = _createElementVNode("i", {
                              class: "ri-shield-check-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('apply_owner_group')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_406)
                        ])
                      ]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      _createCommentVNode(" WebDAV Modal "),
      _createElementVNode("div", _hoisted_407, [
        _createElementVNode("div", _hoisted_408, [
          _createElementVNode("div", _hoisted_409, [
            _createElementVNode("div", _hoisted_410, [
              _createElementVNode("h2", _hoisted_411, _toDisplayString(t('webdav_connect')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_412)
            ]),
            _createElementVNode("div", _hoisted_413, [
              _createElementVNode("p", _hoisted_414, _toDisplayString(t('webdav_help')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_415, [
                _createElementVNode("label", _hoisted_416, _toDisplayString(t('webdav_url')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_417, [
                  _createElementVNode("input", {
                    type: "text",
                    class: "form-control",
                    value: webDavUrl,
                    readonly: "",
                    id: "webdav_url_input"
                  }, null, 8 /* PROPS */, _hoisted_418),
                  _createElementVNode("button", {
                    class: "btn btn-outline-secondary",
                    onClick: copyWebDavUrl
                  }, [
                    _cache[124] || (_cache[124] = _createElementVNode("i", {
                      class: "ri-file-copy-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('webdav_copy_url')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_419)
                ])
              ]),
              _createElementVNode("div", _hoisted_420, [
                _createElementVNode("div", _hoisted_421, [
                  _createElementVNode("div", _hoisted_422, [
                    _createElementVNode("div", _hoisted_423, [
                      _cache[125] || (_cache[125] = _createElementVNode("i", {
                        class: "ri-windows-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_windows_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_424, _toDisplayString(t('webdav_windows_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_425, [
                  _createElementVNode("div", _hoisted_426, [
                    _createElementVNode("div", _hoisted_427, [
                      _cache[126] || (_cache[126] = _createElementVNode("i", {
                        class: "ri-apple-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_macos_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_428, _toDisplayString(t('webdav_macos_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_429, [
                  _createElementVNode("div", _hoisted_430, [
                    _createElementVNode("div", _hoisted_431, [
                      _cache[127] || (_cache[127] = _createElementVNode("i", {
                        class: "ri-terminal-box-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_linux_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_432, _toDisplayString(t('webdav_linux_hint')), 1 /* TEXT */)
                  ])
                ])
              ]),
              _createElementVNode("div", _hoisted_433, [
                _cache[128] || (_cache[128] = _createElementVNode("i", {
                  class: "ri-key-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_credentials_note', {username: username})), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_434, [
                _cache[129] || (_cache[129] = _createElementVNode("i", {
                  class: "ri-shield-check-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_https_note')), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_435, [
                _cache[130] || (_cache[130] = _createElementVNode("i", {
                  class: "ri-admin-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_policy_note')), 1 /* TEXT */)
              ])
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Components "),
      (dialogComponents.userProfile)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.userProfile), {
            key: 2,
            ref: "userProfile",
            onLogout: $event => (logout())
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["onLogout"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.shareModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.shareModal), {
            key: 3,
            ref: "shareModal",
            "transfer-available": transferAvailable,
            onTransfer: openTransferWithFile,
            onChange: markShared
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["transfer-available", "onTransfer", "onChange"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.sharedLinksModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.sharedLinksModal), {
            key: 4,
            ref: "sharedLinksModal",
            onEditShare: openShareFromRecord,
            onChange: markShared
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["onEditShare", "onChange"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.uploadModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.uploadModal), {
            key: 5,
            ref: "uploadModal"
          }, null, 512 /* NEED_PATCH */))
        : _createCommentVNode("v-if", true),
      (dialogComponents.fileHistoryModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.fileHistoryModal), {
            key: 6,
            ref: "fileHistoryModal",
            compare: compareVersion
          }, null, 8 /* PROPS */, ["compare"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.transferModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.transferModal), {
            key: 7,
            ref: "transferModal"
          }, null, 512 /* NEED_PATCH */))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Mobile action sheet "),
      mobileActionsOpen
        ? (_openBlock(), _createElementBlock("div", {
            key: 8,
            class: "mobile-actions-backdrop d-sm-none",
            onClick: _withModifiers(closeMobileActions, ["self"])
          }, [
            _createElementVNode("section", {
              ref: "mobileActionsSheet",
              class: "mobile-actions-sheet",
              onKeydown: _withKeys(trapSheetFocus, ["tab"]),
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": "mobileActionsTitle"
            }, [
              _createElementVNode("div", _hoisted_438, [
                _createElementVNode("h2", _hoisted_439, [
                  _createTextVNode(_toDisplayString(t('more_actions')), 1 /* TEXT */),
                  (store.selectedItems.length)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_440, _toDisplayString(targetSummary()), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeMobileActions,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_441)
              ]),
              _createElementVNode("div", _hoisted_442, [
                (!store.isTrashMode)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                      _createElementVNode("div", _hoisted_443, [
                        (can('download'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('download'))
                            }, [
                              _cache[131] || (_cache[131] = _createElementVNode("i", {
                                class: "ri-download-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('download')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_444))
                          : _createCommentVNode("v-if", true),
                        (can('edit'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('edit')),
                              "data-testid": "mobile-edit"
                            }, [
                              _cache[132] || (_cache[132] = _createElementVNode("i", {
                                class: "ri-file-edit-line act-ic act-ic--purple",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_445))
                          : _createCommentVNode("v-if", true),
                        (can('share'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 2,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('share'))
                            }, [
                              _cache[133] || (_cache[133] = _createElementVNode("i", {
                                class: "ri-share-line act-ic act-ic--teal",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_446))
                          : _createCommentVNode("v-if", true),
                        (can('rename'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 3,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('rename'))
                            }, [
                              _cache[134] || (_cache[134] = _createElementVNode("i", {
                                class: "ri-edit-line act-ic act-ic--orange",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('rename')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_447))
                          : _createCommentVNode("v-if", true),
                        (can('delete'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 4,
                              type: "button",
                              class: "btn btn-outline-danger btn-sm btn-icon-label",
                              onClick: $event => (run('delete'))
                            }, [
                              _cache[135] || (_cache[135] = _createElementVNode("i", {
                                class: "ri-delete-bin-line",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('delete')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_448))
                          : _createCommentVNode("v-if", true),
                        (can('new-folder'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 5,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('new-folder'))
                            }, [
                              _cache[136] || (_cache[136] = _createElementVNode("i", {
                                class: "ri-folder-add-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_449))
                          : _createCommentVNode("v-if", true),
                        (can('new-file'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 6,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('new-file'))
                            }, [
                              _cache[137] || (_cache[137] = _createElementVNode("i", {
                                class: "ri-file-add-line act-ic act-ic--purple",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_text_file')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_450))
                          : _createCommentVNode("v-if", true),
                        (can('paste'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 7,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('paste'))
                            }, [
                              _cache[138] || (_cache[138] = _createElementVNode("i", {
                                class: "ri-clipboard-line act-ic act-ic--green",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('paste')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_451))
                          : _createCommentVNode("v-if", true)
                      ]),
                      (store.selectedItems.length === 1 && store.selectedItems[0].type === 'dir' && store.selectedItems[0].path)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_452, [
                            _createElementVNode("div", _hoisted_453, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
                            _createElementVNode("div", {
                              class: "folder-color-picker",
                              role: "group",
                              "aria-label": t('folder_color') || 'Folder colour'
                            }, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folderColorOptions, (c) => {
                                return (_openBlock(), _createElementBlock("button", {
                                  key: c.key || 'default',
                                  type: "button",
                                  class: _normalizeClass(["folder-swatch", c.key ? 'folder-c-' + c.key : 'folder-c-default']),
                                  "aria-pressed": folderColorOf(store.selectedItems[0]) === c.key ? 'true' : 'false',
                                  "aria-label": c.label,
                                  title: c.label,
                                  onClick: $event => (setFolderColor(store.selectedItems[0], c.key))
                                }, [
                                  (folderColorOf(store.selectedItems[0]) === c.key)
                                    ? (_openBlock(), _createElementBlock("i", _hoisted_456))
                                    : _createCommentVNode("v-if", true)
                                ], 10 /* CLASS, PROPS */, _hoisted_455))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_454)
                          ]))
                        : _createCommentVNode("v-if", true),
                      (store.selectedItems.length === 0)
                        ? (_openBlock(), _createElementBlock("p", _hoisted_457, _toDisplayString(t(touchOnly ? 'touch_select_hint' : 'mobile_actions_select_hint')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (['properties', 'perms', 'diff', 'history'].some(can))
                        ? (_openBlock(), _createElementBlock("details", _hoisted_458, [
                            _createElementVNode("summary", null, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_459, [
                              (can('properties'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('properties'))
                                  }, [
                                    _cache[139] || (_cache[139] = _createElementVNode("i", {
                                      class: "ri-information-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_460))
                                : _createCommentVNode("v-if", true),
                              (can('perms'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('perms'))
                                  }, [
                                    _cache[140] || (_cache[140] = _createElementVNode("i", {
                                      class: "ri-lock-2-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('perms')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_461))
                                : _createCommentVNode("v-if", true),
                              (can('diff'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 2,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('diff'))
                                  }, [
                                    _cache[141] || (_cache[141] = _createElementVNode("i", {
                                      class: "ri-git-merge-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_462))
                                : _createCommentVNode("v-if", true),
                              (can('history'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 3,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('history'))
                                  }, [
                                    _cache[142] || (_cache[142] = _createElementVNode("i", {
                                      class: "ri-history-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('version_history')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_463))
                                : _createCommentVNode("v-if", true)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true),
                      (can('archive') || can('extract'))
                        ? (_openBlock(), _createElementBlock("details", _hoisted_464, [
                            _createElementVNode("summary", null, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_465, [
                              (can('archive'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('archive'))
                                  }, [
                                    _cache[143] || (_cache[143] = _createElementVNode("i", {
                                      class: "ri-file-zip-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('archive')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_466))
                                : _createCommentVNode("v-if", true),
                              (can('extract'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('extract'))
                                  }, [
                                    _cache[144] || (_cache[144] = _createElementVNode("i", {
                                      class: "ri-folder-zip-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('extract')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_467))
                                : _createCommentVNode("v-if", true)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true)
                    ], 64 /* STABLE_FRAGMENT */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("details", {
                  class: "mobile-actions-group",
                  open: store.isTrashMode
                }, [
                  _createElementVNode("summary", null, _toDisplayString(t('section_view') || 'View'), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_469, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      "aria-pressed": store.showHidden ? 'true' : 'false',
                      onClick: $event => (store.toggleHidden())
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line'),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createTextVNode(_toDisplayString(t('show_hidden')), 1 /* TEXT */),
                      (store.showHidden)
                        ? (_openBlock(), _createElementBlock("i", _hoisted_471))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_470),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      "aria-pressed": store.viewMode === 'grid' ? 'true' : 'false',
                      onClick: $event => (store.toggleViewMode('grid'))
                    }, [
                      _cache[145] || (_cache[145] = _createElementVNode("i", {
                        class: "ri-grid-fill",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('grid_view') || 'Grid view'), 1 /* TEXT */),
                      (store.viewMode === 'grid')
                        ? (_openBlock(), _createElementBlock("i", _hoisted_473))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_472),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      "aria-pressed": store.viewMode === 'list' ? 'true' : 'false',
                      onClick: $event => (store.toggleViewMode('list'))
                    }, [
                      _cache[146] || (_cache[146] = _createElementVNode("i", {
                        class: "ri-list-check",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('list_view') || 'List view'), 1 /* TEXT */),
                      (store.viewMode === 'list')
                        ? (_openBlock(), _createElementBlock("i", _hoisted_475))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_474)
                  ])
                ], 8 /* PROPS */, _hoisted_468)
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_437)
          ], 8 /* PROPS */, _hoisted_436))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Context Menu "),
      (contextMenu.visible)
        ? (_openBlock(), _createElementBlock("div", {
            key: 9,
            class: "dropdown-menu show context-menu",
            role: "menu",
            tabindex: "-1",
            "aria-label": t('more_actions') + ': ' + (contextMenu.file ? targetSummary() : displayPath(store.cwd)),
            onContextmenu: _withModifiers(() => {}, ["prevent"])
          }, [
            (!contextMenu.file)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("div", _hoisted_477, _toDisplayString(breadcrumbs[breadcrumbs.length - 1]?.name || t('root_folder')), 1 /* TEXT */),
                  (can('new-folder'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('new-folder'))
                      }, [
                        _cache[147] || (_cache[147] = _createElementVNode("i", {
                          class: "ri-folder-add-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('new_folder')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_478))
                    : _createCommentVNode("v-if", true),
                  (can('new-file'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('new-file'))
                      }, [
                        _cache[148] || (_cache[148] = _createElementVNode("i", {
                          class: "ri-file-add-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('new_text_file')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_479))
                    : _createCommentVNode("v-if", true),
                  (can('upload'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('upload'))
                      }, [
                        _cache[149] || (_cache[149] = _createElementVNode("i", {
                          class: "ri-upload-cloud-2-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('upload')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_480))
                    : _createCommentVNode("v-if", true),
                  (can('paste'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 3,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: $event => (run('paste'))
                      }, [
                        _cache[150] || (_cache[150] = _createElementVNode("i", {
                          class: "ri-clipboard-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _cache[151] || (_cache[151] = _createTextVNode(" ", -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_482, _toDisplayString(t('paste')), 1 /* TEXT */),
                        _createElementVNode("kbd", _hoisted_483, _toDisplayString(shortcutModifier) + "+V", 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_481))
                    : _createCommentVNode("v-if", true),
                  (filteredFiles.length > 0)
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 4,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: selectPage
                      }, [
                        _cache[152] || (_cache[152] = _createElementVNode("i", {
                          class: "ri-check-double-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _cache[153] || (_cache[153] = _createTextVNode(" ", -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_485, _toDisplayString(t('select_all')), 1 /* TEXT */),
                        _createElementVNode("kbd", _hoisted_486, _toDisplayString(shortcutModifier) + "+A", 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_484))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    type: "button",
                    role: "menuitem",
                    tabindex: "-1",
                    class: "dropdown-item",
                    onClick: $event => {hideContextMenu(); reload()}
                  }, [
                    _cache[154] || (_cache[154] = _createElementVNode("i", {
                      class: "ri-refresh-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('refresh')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_487)
                ], 64 /* STABLE_FRAGMENT */))
              : (!store.isTrashMode)
                ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                    _createElementVNode("div", _hoisted_488, _toDisplayString(store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary()), 1 /* TEXT */),
                    (can('open'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('open'))
                        }, [
                          _cache[155] || (_cache[155] = _createElementVNode("i", {
                            class: "ri-folder-open-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('open') || 'Open'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_489))
                      : _createCommentVNode("v-if", true),
                    (contextMenu.touch && !store.selectionMode)
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: startSelecting,
                          "data-testid": "context-select"
                        }, [
                          _cache[156] || (_cache[156] = _createElementVNode("i", {
                            class: "ri-checkbox-multiple-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('select_multiple')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_490))
                      : _createCommentVNode("v-if", true),
                    (can('show-in-folder'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 2,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('show-in-folder'))
                        }, [
                          _cache[157] || (_cache[157] = _createElementVNode("i", {
                            class: "ri-folder-open-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('show_in_folder')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_491))
                      : _createCommentVNode("v-if", true),
                    (can('edit'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 3,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('edit')),
                          "data-testid": "context-edit"
                        }, [
                          _cache[158] || (_cache[158] = _createElementVNode("i", {
                            class: "ri-file-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _cache[159] || (_cache[159] = _createTextVNode(" ", -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_493, _toDisplayString(t('edit') || 'Edit'), 1 /* TEXT */),
                          _cache[160] || (_cache[160] = _createElementVNode("kbd", { class: "ms-3" }, "E", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_492))
                      : _createCommentVNode("v-if", true),
                    (can('download'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 4,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('download'))
                        }, [
                          _cache[161] || (_cache[161] = _createElementVNode("i", {
                            class: "ri-download-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('download')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_494))
                      : _createCommentVNode("v-if", true),
                    (can('share'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 5,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('share'))
                        }, [
                          _cache[162] || (_cache[162] = _createElementVNode("i", {
                            class: "ri-share-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('share_title') || 'Share'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_495))
                      : _createCommentVNode("v-if", true),
                    _cache[180] || (_cache[180] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('copy'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 6,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('copy'))
                        }, [
                          _cache[163] || (_cache[163] = _createElementVNode("i", {
                            class: "ri-file-copy-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _cache[164] || (_cache[164] = _createTextVNode(" ", -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_497, _toDisplayString(t('copy')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_498, _toDisplayString(shortcutModifier) + "+C", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_496))
                      : _createCommentVNode("v-if", true),
                    (can('cut'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 7,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('cut'))
                        }, [
                          _cache[165] || (_cache[165] = _createElementVNode("i", {
                            class: "ri-scissors-cut-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _cache[166] || (_cache[166] = _createTextVNode(" ", -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_500, _toDisplayString(t('cut')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_501, _toDisplayString(shortcutModifier) + "+X", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_499))
                      : _createCommentVNode("v-if", true),
                    (can('paste'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 8,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('paste'))
                        }, [
                          _cache[167] || (_cache[167] = _createElementVNode("i", {
                            class: "ri-clipboard-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _cache[168] || (_cache[168] = _createTextVNode(" ", -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_503, _toDisplayString(t('paste')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_504, _toDisplayString(shortcutModifier) + "+V", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_502))
                      : _createCommentVNode("v-if", true),
                    _cache[181] || (_cache[181] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('rename'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 9,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('rename'))
                        }, [
                          _cache[169] || (_cache[169] = _createElementVNode("i", {
                            class: "ri-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _cache[170] || (_cache[170] = _createTextVNode(" ", -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_506, _toDisplayString(t('rename')), 1 /* TEXT */),
                          _cache[171] || (_cache[171] = _createElementVNode("kbd", { class: "ms-3" }, "F2", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_505))
                      : _createCommentVNode("v-if", true),
                    (can('archive'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 10,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('archive'))
                        }, [
                          _cache[172] || (_cache[172] = _createElementVNode("i", {
                            class: "ri-file-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('archive')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_507))
                      : _createCommentVNode("v-if", true),
                    (can('extract'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 11,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('extract'))
                        }, [
                          _cache[173] || (_cache[173] = _createElementVNode("i", {
                            class: "ri-folder-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('extract')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_508))
                      : _createCommentVNode("v-if", true),
                    (can('diff'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 12,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('diff'))
                        }, [
                          _cache[174] || (_cache[174] = _createElementVNode("i", {
                            class: "ri-git-merge-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('compare')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_509))
                      : _createCommentVNode("v-if", true),
                    (can('perms'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 13,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('perms'))
                        }, [
                          _cache[175] || (_cache[175] = _createElementVNode("i", {
                            class: "ri-lock-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('perms')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_510))
                      : _createCommentVNode("v-if", true),
                    (can('properties'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 14,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('properties'))
                        }, [
                          _cache[176] || (_cache[176] = _createElementVNode("i", {
                            class: "ri-information-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_511))
                      : _createCommentVNode("v-if", true),
                    (can('history'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 15,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('history'))
                        }, [
                          _cache[177] || (_cache[177] = _createElementVNode("i", {
                            class: "ri-history-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('version_history') || 'Version History'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_512))
                      : _createCommentVNode("v-if", true),
                    (contextMenu.file && contextMenu.file.type === 'dir' && contextMenu.file.path)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 16 }, [
                          _cache[178] || (_cache[178] = _createElementVNode("div", {
                            class: "dropdown-divider",
                            role: "separator"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("div", _hoisted_513, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
                          _createElementVNode("div", {
                            class: "folder-color-picker px-2 pb-1",
                            role: "group",
                            "aria-label": t('folder_color') || 'Folder colour'
                          }, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folderColorOptions, (c) => {
                              return (_openBlock(), _createElementBlock("button", {
                                key: c.key || 'default',
                                type: "button",
                                role: "menuitemradio",
                                tabindex: "-1",
                                class: _normalizeClass(["folder-swatch", c.key ? 'folder-c-' + c.key : 'folder-c-default']),
                                "aria-checked": folderColorOf(contextMenu.file) === c.key ? 'true' : 'false',
                                "aria-label": c.label,
                                title: c.label,
                                onClick: _withModifiers($event => (setFolderColor(contextMenu.file, c.key)), ["stop"])
                              }, [
                                (folderColorOf(contextMenu.file) === c.key)
                                  ? (_openBlock(), _createElementBlock("i", _hoisted_516))
                                  : _createCommentVNode("v-if", true)
                              ], 10 /* CLASS, PROPS */, _hoisted_515))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_514)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true),
                    _cache[182] || (_cache[182] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('delete'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 17,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item text-danger",
                          onClick: $event => (run('delete'))
                        }, [
                          _cache[179] || (_cache[179] = _createElementVNode("i", {
                            class: "ri-delete-bin-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('delete')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_517))
                      : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */))
                : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                    _createElementVNode("div", _hoisted_518, _toDisplayString(store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary()), 1 /* TEXT */),
                    (can('restore'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item text-success",
                          onClick: $event => (run('restore'))
                        }, [
                          _cache[183] || (_cache[183] = _createElementVNode("i", {
                            class: "ri-restart-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_519))
                      : _createCommentVNode("v-if", true),
                    (can('properties'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item",
                          onClick: $event => (run('properties'))
                        }, [
                          _cache[184] || (_cache[184] = _createElementVNode("i", {
                            class: "ri-information-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_520))
                      : _createCommentVNode("v-if", true),
                    _cache[186] || (_cache[186] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('delete-permanent'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 2,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item text-danger",
                          onClick: $event => (run('delete-permanent'))
                        }, [
                          _cache[185] || (_cache[185] = _createElementVNode("i", {
                            class: "ri-delete-bin-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('delete_perm') || 'Delete Permanently'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_521))
                      : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */))
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_476))
        : _createCommentVNode("v-if", true)
    ], 64 /* STABLE_FRAGMENT */))
  }
}
})(Vue);
