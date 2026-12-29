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
const _hoisted_29 = { class: "d-none d-xl-inline text-nowrap" }
const _hoisted_30 = ["aria-label"]
const _hoisted_31 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_32 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_33 = { class: "dropdown" }
const _hoisted_34 = ["aria-label"]
const _hoisted_35 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_36 = ["href", "onClick"]
const _hoisted_37 = { key: 0 }
const _hoisted_38 = ["href"]
const _hoisted_39 = ["onClick"]
const _hoisted_40 = { key: 1 }
const _hoisted_41 = ["onClick"]
const _hoisted_42 = { key: 2 }
const _hoisted_43 = ["onClick"]
const _hoisted_44 = ["onClick"]
const _hoisted_45 = { class: "flex-grow-1" }
const _hoisted_46 = { class: "dropdown-header" }
const _hoisted_47 = ["aria-pressed", "onClick"]
const _hoisted_48 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_49 = ["aria-pressed", "onClick"]
const _hoisted_50 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_51 = ["aria-pressed", "onClick"]
const _hoisted_52 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_53 = { key: 3 }
const _hoisted_54 = ["onClick"]
const _hoisted_55 = ["onClick"]
const _hoisted_56 = {
  id: "mobileBreadcrumbPanel",
  class: "mobile-breadcrumb-panel d-lg-none border-bottom bg-body px-3 py-2"
}
const _hoisted_57 = ["aria-label"]
const _hoisted_58 = { class: "breadcrumb mb-0 flex-wrap" }
const _hoisted_59 = { class: "breadcrumb-item" }
const _hoisted_60 = ["onClick"]
const _hoisted_61 = ["aria-current", "onClick"]
const _hoisted_62 = ["onMousedown"]
const _hoisted_63 = ["aria-label"]
const _hoisted_64 = { class: "command-palette-search input-group input-group-lg" }
const _hoisted_65 = ["onUpdate:modelValue", "placeholder", "aria-label", "aria-expanded", "aria-activedescendant", "onKeydown"]
const _hoisted_66 = ["onClick", "aria-label"]
const _hoisted_67 = {
  id: "commandPaletteList",
  class: "command-palette-list py-1",
  role: "listbox"
}
const _hoisted_68 = ["id", "aria-selected", "disabled", "onMouseenter", "onClick"]
const _hoisted_69 = { class: "command-palette-icon" }
const _hoisted_70 = { class: "flex-grow-1" }
const _hoisted_71 = { class: "d-block fw-semibold" }
const _hoisted_72 = {
  key: 0,
  class: "d-block small text-muted"
}
const _hoisted_73 = {
  key: 0,
  class: "command-palette-shortcut"
}
const _hoisted_74 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_75 = {
  key: 0,
  class: "command-palette-footnote small text-muted border-top px-3 py-2"
}
const _hoisted_76 = {
  key: 0,
  class: "btn-group d-none d-sm-inline-flex app-toolbar-new"
}
const _hoisted_77 = ["onClick", "disabled", "title"]
const _hoisted_78 = { class: "d-none d-md-inline" }
const _hoisted_79 = ["disabled", "aria-label", "title"]
const _hoisted_80 = {
  key: 1,
  class: "dropdown-menu shadow"
}
const _hoisted_81 = ["onClick"]
const _hoisted_82 = ["onClick"]
const _hoisted_83 = ["onClick", "disabled", "title"]
const _hoisted_84 = ["onClick", "aria-pressed", "title"]
const _hoisted_85 = { class: "d-none d-md-inline" }
const _hoisted_86 = ["onClick", "aria-label", "title"]
const _hoisted_87 = { class: "d-none d-md-inline" }
const _hoisted_88 = ["onClick", "disabled", "title"]
const _hoisted_89 = { class: "d-none d-md-inline" }
const _hoisted_90 = {
  key: 0,
  class: "badge bg-success"
}
const _hoisted_91 = { class: "dropdown" }
const _hoisted_92 = ["aria-label", "title"]
const _hoisted_93 = { class: "d-none d-xl-inline" }
const _hoisted_94 = { class: "dropdown-menu shadow" }
const _hoisted_95 = ["aria-current", "onClick"]
const _hoisted_96 = { class: "flex-grow-1" }
const _hoisted_97 = {
  key: 1,
  class: "visually-hidden"
}
const _hoisted_98 = ["onClick", "aria-pressed", "title"]
const _hoisted_99 = { class: "d-none d-xl-inline" }
const _hoisted_100 = { class: "dropdown app-toolbar-overflow d-none d-sm-inline-flex" }
const _hoisted_101 = ["aria-label"]
const _hoisted_102 = { class: "d-none" }
const _hoisted_103 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_104 = {
  key: 0,
  class: "d-sm-none"
}
const _hoisted_105 = ["onClick", "disabled"]
const _hoisted_106 = {
  key: 1,
  class: "d-sm-none"
}
const _hoisted_107 = ["onClick", "disabled"]
const _hoisted_108 = { class: "dropdown-header" }
const _hoisted_109 = ["disabled", "onClick"]
const _hoisted_110 = { key: 0 }
const _hoisted_111 = ["disabled", "onClick"]
const _hoisted_112 = { class: "flex-grow-1" }
const _hoisted_113 = { key: 1 }
const _hoisted_114 = ["disabled", "onClick"]
const _hoisted_115 = { key: 2 }
const _hoisted_116 = ["disabled", "onClick"]
const _hoisted_117 = ["disabled", "onClick"]
const _hoisted_118 = { key: 3 }
const _hoisted_119 = { class: "dropdown-header" }
const _hoisted_120 = { key: 4 }
const _hoisted_121 = ["disabled", "onClick"]
const _hoisted_122 = { key: 5 }
const _hoisted_123 = ["disabled", "onClick"]
const _hoisted_124 = { class: "dropdown-header" }
const _hoisted_125 = ["disabled", "onClick"]
const _hoisted_126 = ["disabled", "onClick"]
const _hoisted_127 = { key: 3 }
const _hoisted_128 = { class: "dropdown-item-text small text-muted mb-0" }
const _hoisted_129 = { key: 4 }
const _hoisted_130 = { class: "dropdown-header" }
const _hoisted_131 = ["aria-pressed", "onClick"]
const _hoisted_132 = { class: "flex-grow-1" }
const _hoisted_133 = {
  key: 0,
  class: "ri-check-line ms-2",
  "aria-hidden": "true"
}
const _hoisted_134 = ["onClick", "aria-label"]
const _hoisted_135 = { class: "d-flex align-items-center text-danger-emphasis fw-bold me-auto" }
const _hoisted_136 = ["onClick", "aria-pressed", "title"]
const _hoisted_137 = { class: "d-none d-md-inline" }
const _hoisted_138 = ["onClick", "aria-label", "title"]
const _hoisted_139 = { class: "d-none d-md-inline" }
const _hoisted_140 = ["onClick", "disabled"]
const _hoisted_141 = ["aria-label"]
const _hoisted_142 = { class: "upload-tray-text" }
const _hoisted_143 = ["aria-label", "aria-valuenow"]
const _hoisted_144 = {
  key: 1,
  class: "upload-tray-text text-danger-emphasis me-auto",
  role: "alert"
}
const _hoisted_145 = ["onClick"]
const _hoisted_146 = ["onClick"]
const _hoisted_147 = ["onClick", "onContextmenu", "onDragover", "onDragleave", "onDrop"]
const _hoisted_148 = { class: "drag-operation-indicator-icon" }
const _hoisted_149 = ["aria-label"]
const _hoisted_150 = { class: "offcanvas-header d-lg-none" }
const _hoisted_151 = { class: "h5 offcanvas-title" }
const _hoisted_152 = ["aria-label"]
const _hoisted_153 = { class: "offcanvas-body d-flex flex-column p-0" }
const _hoisted_154 = {
  key: 0,
  class: "mb-4 px-2 d-grid"
}
const _hoisted_155 = ["onClick"]
const _hoisted_156 = {
  key: 1,
  class: "mb-4 px-2 d-grid gap-1"
}
const _hoisted_157 = ["onClick"]
const _hoisted_158 = {
  id: "transferOffHint",
  class: "small text-muted mb-0"
}
const _hoisted_159 = {
  key: 2,
  class: "mb-4 px-2 d-grid gap-1"
}
const _hoisted_160 = ["href"]
const _hoisted_161 = {
  id: "transferSetupHint",
  class: "small text-muted mb-0"
}
const _hoisted_162 = { class: "mb-4" }
const _hoisted_163 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_164 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_165 = ["onClick", "aria-label", "title"]
const _hoisted_166 = {
  key: 0,
  class: "small text-muted px-2"
}
const _hoisted_167 = ["onClick"]
const _hoisted_168 = ["onClick"]
const _hoisted_169 = { class: "text-truncate" }
const _hoisted_170 = ["onClick", "aria-label", "title"]
const _hoisted_171 = {
  key: 3,
  class: "mb-4"
}
const _hoisted_172 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_173 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_174 = ["aria-expanded", "onClick"]
const _hoisted_175 = ["onClick", "aria-label", "title"]
const _hoisted_176 = { id: "recentFilesList" }
const _hoisted_177 = ["onClick"]
const _hoisted_178 = { class: "text-truncate" }
const _hoisted_179 = ["onClick", "aria-label", "title"]
const _hoisted_180 = { class: "h6 small fw-bold text-uppercase text-muted mb-2 px-2" }
const _hoisted_181 = ["aria-label"]
const _hoisted_182 = { class: "sidebar-places px-2 d-grid gap-1" }
const _hoisted_183 = ["onClick"]
const _hoisted_184 = ["aria-current", "onClick"]
const _hoisted_185 = ["onClick"]
const _hoisted_186 = ["onClick", "onMousedown", "onContextmenu"]
const _hoisted_187 = {
  class: "visually-hidden",
  tabindex: "-1"
}
const _hoisted_188 = {
  key: 0,
  class: "mobile-search-panel d-lg-none border-bottom bg-body p-2",
  role: "search"
}
const _hoisted_189 = { class: "d-flex align-items-center gap-2" }
const _hoisted_190 = { class: "input-group input-group-sm flex-grow-1" }
const _hoisted_191 = ["placeholder", "aria-label", "onUpdate:modelValue", "onInput", "onKeyup"]
const _hoisted_192 = ["onClick", "aria-label", "title"]
const _hoisted_193 = ["onClick", "aria-label"]
const _hoisted_194 = ["onClick", "aria-label", "title"]
const _hoisted_195 = {
  key: 1,
  class: "d-flex flex-wrap align-items-center gap-2 px-3 pt-2 small text-muted"
}
const _hoisted_196 = { role: "status" }
const _hoisted_197 = ["aria-label"]
const _hoisted_198 = ["aria-pressed", "onClick"]
const _hoisted_199 = ["aria-pressed", "onClick"]
const _hoisted_200 = ["onClick"]
const _hoisted_201 = {
  key: 2,
  class: "alert alert-warning small py-2 mx-3 mt-2 mb-0",
  role: "status",
  "data-testid": "search-skipped"
}
const _hoisted_202 = {
  key: 3,
  class: "position-absolute top-50 start-50 translate-middle"
}
const _hoisted_203 = ["aria-label"]
const _hoisted_204 = {
  key: 4,
  class: "alert alert-danger m-3 d-flex flex-wrap align-items-center gap-2",
  role: "alert"
}
const _hoisted_205 = { class: "me-auto" }
const _hoisted_206 = ["onClick"]
const _hoisted_207 = ["href"]
const _hoisted_208 = ["onClick"]
const _hoisted_209 = { key: 5 }
const _hoisted_210 = {
  key: 0,
  class: "alert alert-warning mx-3 mt-3 mb-0 d-flex flex-wrap align-items-center gap-2",
  role: "alert",
  "data-testid": "stale-list"
}
const _hoisted_211 = { class: "me-auto" }
const _hoisted_212 = ["onClick"]
const _hoisted_213 = ["onClick"]
const _hoisted_214 = {
  key: 2,
  class: "small text-muted px-3 pt-3 mb-0",
  "data-testid": "root-hint"
}
const _hoisted_215 = {
  key: 3,
  class: "d-flex flex-column align-items-center justify-content-center w-100 text-muted py-5 my-5 empty-state"
}
const _hoisted_216 = { class: "bg-body-secondary rounded-circle d-flex align-items-center justify-content-center mb-4 empty-state-icon" }
const _hoisted_217 = { class: "h4 fw-normal mb-3" }
const _hoisted_218 = { class: "mb-5 text-center px-4 empty-state-text" }
const _hoisted_219 = {
  key: 0,
  class: "small text-center px-4 empty-state-text",
  "data-testid": "search-wildcards"
}
const _hoisted_220 = ["onClick"]
const _hoisted_221 = {
  key: 2,
  class: "d-flex flex-wrap justify-content-center gap-2"
}
const _hoisted_222 = ["onClick"]
const _hoisted_223 = ["onClick"]
const _hoisted_224 = {
  key: 3,
  class: "small text-muted mt-3 mb-0 needs-mouse"
}
const _hoisted_225 = { key: 4 }
const _hoisted_226 = ["aria-label"]
const _hoisted_227 = {
  key: 0,
  class: "list-view-header-table",
  role: "rowgroup"
}
const _hoisted_228 = {
  class: "list-view-header text-muted border-bottom px-3 py-2 small fw-bold user-select-none w-100",
  role: "row"
}
const _hoisted_229 = ["aria-sort"]
const _hoisted_230 = ["onClick"]
const _hoisted_231 = ["aria-sort"]
const _hoisted_232 = ["onClick"]
const _hoisted_233 = ["aria-sort"]
const _hoisted_234 = ["onClick"]
const _hoisted_235 = ["aria-sort"]
const _hoisted_236 = ["onClick"]
const _hoisted_237 = {
  class: "file-items",
  role: "rowgroup"
}
const _hoisted_238 = {
  class: "file-icon position-relative",
  "aria-hidden": "true"
}
const _hoisted_239 = ["src", "onError"]
const _hoisted_240 = {
  key: 2,
  class: "file-select-mark",
  "aria-hidden": "true"
}
const _hoisted_241 = ["title"]
const _hoisted_242 = {
  key: 0,
  class: "visually-hidden"
}
const _hoisted_243 = {
  key: 1,
  class: "file-name-text"
}
const _hoisted_244 = { class: "visually-hidden" }
const _hoisted_245 = {
  class: "file-name-text file-name-split",
  "aria-hidden": "true"
}
const _hoisted_246 = { class: "file-name-start" }
const _hoisted_247 = { class: "file-name-end" }
const _hoisted_248 = {
  key: 3,
  class: "visually-hidden"
}
const _hoisted_249 = ["title"]
const _hoisted_250 = { class: "shared-pill-label" }
const _hoisted_251 = ["title"]
const _hoisted_252 = { class: "shared-pill-label" }
const _hoisted_253 = ["title"]
const _hoisted_254 = { class: "shared-owner-label" }
const _hoisted_255 = {
  key: 7,
  class: "badge text-bg-primary ms-1"
}
const _hoisted_256 = {
  key: 8,
  class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle ms-1 mount-badge"
}
const _hoisted_257 = ["onClick", "aria-label", "title"]
const _hoisted_258 = {
  key: 10,
  class: "file-meta-line d-md-none tabular-nums"
}
const _hoisted_259 = ["title", "onClick", "onDblclick"]
const _hoisted_260 = {
  key: 12,
  class: "trash-item-meta small text-muted"
}
const _hoisted_261 = { class: "fw-semibold" }
const _hoisted_262 = ["title"]
const _hoisted_263 = ["title"]
const _hoisted_264 = ["onClick", "aria-label", "title"]
const _hoisted_265 = { class: "trash-restore-label" }
const _hoisted_266 = ["title"]
const _hoisted_267 = {
  class: "file-meta-col size-col tabular-nums",
  role: "gridcell"
}
const _hoisted_268 = ["title"]
const _hoisted_269 = {
  key: 1,
  class: "grid-file-meta small text-muted tabular-nums",
  role: "gridcell"
}
const _hoisted_270 = ["onClick"]
const _hoisted_271 = ["role", "aria-modal", "onKeydown", "onClick"]
const _hoisted_272 = { class: "d-flex align-items-center justify-content-between gap-2 mb-3" }
const _hoisted_273 = {
  id: "detailsPaneTitle",
  class: "h6 mb-0"
}
const _hoisted_274 = ["onClick", "aria-label"]
const _hoisted_275 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_276 = { key: 1 }
const _hoisted_277 = { class: "details-preview rounded d-flex align-items-center justify-content-center mb-3 overflow-hidden" }
const _hoisted_278 = ["src", "alt"]
const _hoisted_279 = { class: "d-flex align-items-start justify-content-between gap-2 mb-3" }
const _hoisted_280 = { class: "min-w-0" }
const _hoisted_281 = { class: "fw-semibold text-break" }
const _hoisted_282 = { class: "small text-muted text-break" }
const _hoisted_283 = ["onClick", "aria-label", "title"]
const _hoisted_284 = { class: "row small mb-3" }
const _hoisted_285 = { class: "col-5" }
const _hoisted_286 = ["title"]
const _hoisted_287 = { class: "col-5" }
const _hoisted_288 = { class: "col-7" }
const _hoisted_289 = { class: "col-5" }
const _hoisted_290 = { class: "col-7" }
const _hoisted_291 = { class: "col-5" }
const _hoisted_292 = ["title"]
const _hoisted_293 = { class: "col-5" }
const _hoisted_294 = { class: "col-7" }
const _hoisted_295 = { class: "details-section-label" }
const _hoisted_296 = ["aria-label"]
const _hoisted_297 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_298 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_299 = { class: "d-grid gap-2" }
const _hoisted_300 = ["onClick"]
const _hoisted_301 = ["onClick", "disabled"]
const _hoisted_302 = ["onClick"]
const _hoisted_303 = { class: "app-footer" }
const _hoisted_304 = ["aria-label"]
const _hoisted_305 = {
  class: "selection-dock-count",
  "aria-live": "polite"
}
const _hoisted_306 = ["onClick"]
const _hoisted_307 = ["onClick", "aria-label", "title"]
const _hoisted_308 = { class: "selection-dock-clear-label" }
const _hoisted_309 = { class: "selection-dock-actions" }
const _hoisted_310 = ["onClick", "aria-label"]
const _hoisted_311 = { class: "selection-dock-label" }
const _hoisted_312 = ["onClick", "aria-label"]
const _hoisted_313 = { class: "selection-dock-label" }
const _hoisted_314 = ["onClick", "aria-label"]
const _hoisted_315 = { class: "selection-dock-label" }
const _hoisted_316 = ["onClick", "aria-label"]
const _hoisted_317 = { class: "selection-dock-label" }
const _hoisted_318 = ["onClick", "aria-label", "title"]
const _hoisted_319 = { class: "selection-dock-label" }
const _hoisted_320 = ["onClick", "aria-label", "title"]
const _hoisted_321 = { class: "selection-dock-label" }
const _hoisted_322 = ["onClick", "aria-label", "title"]
const _hoisted_323 = { class: "selection-dock-label" }
const _hoisted_324 = ["onClick", "aria-label", "title"]
const _hoisted_325 = { class: "selection-dock-label" }
const _hoisted_326 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_327 = { class: "selection-dock-label" }
const _hoisted_328 = ["aria-label"]
const _hoisted_329 = { class: "selection-dock-count" }
const _hoisted_330 = ["onClick", "aria-label", "title"]
const _hoisted_331 = ["disabled", "onClick"]
const _hoisted_332 = {
  key: 2,
  class: "undo-bar",
  role: "status",
  "data-testid": "progress-bar"
}
const _hoisted_333 = { class: "undo-bar-text" }
const _hoisted_334 = ["aria-label", "onMouseenter", "onMouseleave", "onFocusin", "onFocusout"]
const _hoisted_335 = { class: "undo-bar-text" }
const _hoisted_336 = ["onClick", "title"]
const _hoisted_337 = ["onClick", "aria-label"]
const _hoisted_338 = { class: "bg-body-tertiary border-top px-3 py-2 small text-muted d-flex flex-wrap align-items-center gap-2 app-statusbar" }
const _hoisted_339 = { class: "d-flex align-items-center me-auto app-statusbar-summary" }
const _hoisted_340 = {
  key: 0,
  class: "ms-2 connection-label"
}
const _hoisted_341 = {
  key: 0,
  class: "d-flex align-items-center gap-2 mx-auto order-2 order-md-1 app-statusbar-pagination"
}
const _hoisted_342 = ["aria-label"]
const _hoisted_343 = { class: "pagination mb-0 flex-wrap gap-1" }
const _hoisted_344 = ["disabled", "onClick", "aria-label"]
const _hoisted_345 = { class: "d-none d-sm-inline ms-1" }
const _hoisted_346 = {
  key: 0,
  class: "page-link"
}
const _hoisted_347 = ["aria-current", "onClick"]
const _hoisted_348 = ["disabled", "onClick", "aria-label"]
const _hoisted_349 = { class: "d-none d-sm-inline me-1" }
const _hoisted_350 = { class: "text-muted small d-none d-md-inline" }
const _hoisted_351 = { class: "d-flex align-items-center gap-2 ms-auto order-1 order-md-2 app-statusbar-pagesize" }
const _hoisted_352 = {
  for: "pageSizeSelect",
  class: "small text-muted mb-0"
}
const _hoisted_353 = ["aria-label", "value", "onChange"]
const _hoisted_354 = {
  class: "modal fade",
  id: "editorModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "editorModalTitle"
}
const _hoisted_355 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_356 = { class: "modal-content h-100" }
const _hoisted_357 = { class: "modal-header editor-header" }
const _hoisted_358 = {
  class: "visually-hidden",
  id: "editorModalTitle"
}
const _hoisted_359 = ["aria-label", "onWheelPassive"]
const _hoisted_360 = ["onAuxclick", "onMousedown"]
const _hoisted_361 = ["aria-current", "title", "onClick"]
const _hoisted_362 = { class: "editor-tab-name" }
const _hoisted_363 = {
  key: 0,
  class: "editor-tab-folder"
}
const _hoisted_364 = {
  key: 1,
  class: "visually-hidden",
  "data-testid": "editor-dirty"
}
const _hoisted_365 = ["aria-label", "title", "onClick"]
const _hoisted_366 = ["onClick", "aria-expanded", "aria-label", "title"]
const _hoisted_367 = ["aria-label"]
const _hoisted_368 = ["aria-label"]
const _hoisted_369 = {
  key: 0,
  class: "btn-group"
}
const _hoisted_370 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_371 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_372 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_373 = ["onClick", "disabled", "title"]
const _hoisted_374 = ["aria-label"]
const _hoisted_375 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_376 = ["onClick", "disabled", "title", "aria-label"]
const _hoisted_377 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_378 = ["aria-pressed", "onClick", "disabled", "aria-label", "title"]
const _hoisted_379 = { class: "dropdown ms-auto" }
const _hoisted_380 = ["disabled", "aria-label"]
const _hoisted_381 = { class: "d-none d-sm-inline" }
const _hoisted_382 = { class: "dropdown-menu dropdown-menu-end shadow p-3 editor-view-menu" }
const _hoisted_383 = {
  class: "form-label small",
  for: "editorLanguage"
}
const _hoisted_384 = ["value", "onChange"]
const _hoisted_385 = { value: "text" }
const _hoisted_386 = ["value"]
const _hoisted_387 = {
  class: "form-label small",
  for: "editorIndent"
}
const _hoisted_388 = ["value", "onChange"]
const _hoisted_389 = ["value"]
const _hoisted_390 = { value: "tab" }
const _hoisted_391 = { class: "form-check form-switch mb-2" }
const _hoisted_392 = ["checked", "onChange"]
const _hoisted_393 = {
  class: "form-check-label small",
  for: "editorNumbers"
}
const _hoisted_394 = { class: "form-check form-switch mb-2" }
const _hoisted_395 = ["checked", "onChange"]
const _hoisted_396 = {
  class: "form-check-label small",
  for: "editorInvisibles"
}
const _hoisted_397 = { class: "form-check form-switch mb-0" }
const _hoisted_398 = ["checked", "onChange"]
const _hoisted_399 = {
  class: "form-check-label small",
  for: "editorGuide"
}
const _hoisted_400 = {
  key: 0,
  class: "alert alert-info rounded-0 border-0 small py-2 px-3 mb-0",
  role: "status",
  "data-testid": "editor-binary"
}
const _hoisted_401 = { class: "modal-body p-0 overflow-hidden position-relative d-flex" }
const _hoisted_402 = ["aria-label", "onKeydown"]
const _hoisted_403 = { class: "editor-files-head" }
const _hoisted_404 = ["onUpdate:modelValue", "onInput", "onKeydown", "placeholder", "aria-label"]
const _hoisted_405 = ["onClick", "aria-label", "title"]
const _hoisted_406 = ["aria-label"]
const _hoisted_407 = ["onClick", "aria-label", "title"]
const _hoisted_408 = ["aria-current", "onClick"]
const _hoisted_409 = ["aria-busy"]
const _hoisted_410 = ["title", "onClick"]
const _hoisted_411 = { class: "editor-files-name" }
const _hoisted_412 = { key: 0 }
const _hoisted_413 = {
  key: 0,
  class: "ri-arrow-right-s-line",
  "aria-hidden": "true"
}
const _hoisted_414 = {
  class: "editor-files-note",
  role: "status"
}
const _hoisted_415 = { class: "flex-grow-1 min-w-0 h-100 position-relative" }
const _hoisted_416 = {
  key: 0,
  class: "d-flex position-absolute top-50 start-50 translate-middle align-items-center gap-2 bg-body px-3 py-2 rounded shadow-sm z-3",
  role: "status"
}
const _hoisted_417 = { class: "small text-muted" }
const _hoisted_418 = {
  class: "visually-hidden",
  role: "status",
  "aria-live": "polite"
}
const _hoisted_419 = { class: "modal-footer py-2" }
const _hoisted_420 = {
  key: 0,
  class: "badge text-bg-success",
  "data-testid": "editor-saved"
}
const _hoisted_421 = {
  key: 1,
  class: "small text-muted me-auto text-truncate"
}
const _hoisted_422 = {
  key: 2,
  id: "editorKeyboardHint",
  class: "small text-muted me-auto editor-hint"
}
const _hoisted_423 = ["title"]
const _hoisted_424 = {
  key: 4,
  class: "small text-muted tabular-nums"
}
const _hoisted_425 = ["onClick", "disabled", "title"]
const _hoisted_426 = ["disabled", "onClick"]
const _hoisted_427 = {
  class: "modal fade",
  id: "diffModal",
  tabindex: "-1",
  "aria-labelledby": "diffModalTitle"
}
const _hoisted_428 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_429 = { class: "modal-content h-100" }
const _hoisted_430 = { class: "modal-header py-2" }
const _hoisted_431 = {
  class: "h5 modal-title fs-6",
  id: "diffModalTitle"
}
const _hoisted_432 = ["aria-label"]
const _hoisted_433 = { class: "modal-body overflow-auto" }
const _hoisted_434 = {
  class: "row small fw-semibold text-break mb-2",
  "data-testid": "diff-names"
}
const _hoisted_435 = { class: "col-6" }
const _hoisted_436 = { class: "col-6" }
const _hoisted_437 = {
  key: 0,
  class: "text-muted text-center py-4 mb-0"
}
const _hoisted_438 = {
  key: 1,
  class: "text-muted text-center py-4 mb-0"
}
const _hoisted_439 = {
  class: "modal fade",
  id: "previewModal",
  tabindex: "-1",
  "aria-labelledby": "previewModalTitle"
}
const _hoisted_440 = { class: "modal-dialog modal-xl modal-dialog-centered" }
const _hoisted_441 = { class: "modal-content bg-dark border-0 shadow-lg" }
const _hoisted_442 = { class: "modal-header border-0 py-2" }
const _hoisted_443 = {
  class: "h6 modal-title text-white",
  id: "previewModalTitle"
}
const _hoisted_444 = {
  key: 0,
  class: "small text-white-50 ms-3 text-nowrap",
  "aria-hidden": "true"
}
const _hoisted_445 = {
  class: "visually-hidden",
  role: "status"
}
const _hoisted_446 = ["href", "aria-label", "title"]
const _hoisted_447 = ["href"]
const _hoisted_448 = ["aria-label"]
const _hoisted_449 = {
  key: 0,
  class: "preview-failed text-white p-5",
  role: "alert",
  "data-testid": "preview-failed"
}
const _hoisted_450 = { class: "mb-3" }
const _hoisted_451 = ["href"]
const _hoisted_452 = ["src", "alt", "onError"]
const _hoisted_453 = ["src", "onError"]
const _hoisted_454 = {
  key: 3,
  class: "preview-audio py-5 w-100"
}
const _hoisted_455 = ["src", "onError"]
const _hoisted_456 = ["src", "title"]
const _hoisted_457 = ["onClick", "aria-disabled", "aria-label"]
const _hoisted_458 = ["onClick", "aria-disabled", "aria-label"]
const _hoisted_459 = {
  class: "modal fade",
  id: "propModal",
  tabindex: "-1",
  "aria-labelledby": "propModalTitle"
}
const _hoisted_460 = { class: "modal-dialog modal-dialog-scrollable" }
const _hoisted_461 = { class: "modal-content" }
const _hoisted_462 = { class: "modal-header py-2" }
const _hoisted_463 = {
  class: "h5 modal-title fs-6",
  id: "propModalTitle"
}
const _hoisted_464 = ["aria-label"]
const _hoisted_465 = {
  key: 0,
  class: "modal-body"
}
const _hoisted_466 = { class: "text-center mb-3" }
const _hoisted_467 = { class: "h6 mt-2" }
const _hoisted_468 = { "aria-labelledby": "propertiesMetadataHeading" }
const _hoisted_469 = {
  id: "propertiesMetadataHeading",
  class: "text-uppercase text-muted small fw-bold mb-2"
}
const _hoisted_470 = { class: "table table-sm small mb-0" }
const _hoisted_471 = {
  key: 0,
  class: "text-muted"
}
const _hoisted_472 = ["onClick"]
const _hoisted_473 = ["title"]
const _hoisted_474 = ["title"]
const _hoisted_475 = {
  key: 0,
  class: "border border-warning-subtle rounded bg-warning-subtle p-3 mt-3"
}
const _hoisted_476 = { class: "d-flex align-items-center gap-2 fw-semibold" }
const _hoisted_477 = {
  id: "propertiesOwnershipHelp",
  class: "small text-warning-emphasis mt-2 mb-3"
}
const _hoisted_478 = { class: "row g-2" }
const _hoisted_479 = { class: "col-sm-6" }
const _hoisted_480 = {
  class: "form-label small",
  for: "propOwner"
}
const _hoisted_481 = ["onUpdate:modelValue"]
const _hoisted_482 = { class: "col-sm-6" }
const _hoisted_483 = {
  class: "form-label small",
  for: "propGroup"
}
const _hoisted_484 = ["onUpdate:modelValue"]
const _hoisted_485 = { class: "form-check small mt-3" }
const _hoisted_486 = ["onUpdate:modelValue"]
const _hoisted_487 = {
  class: "form-check-label",
  for: "propRecursive"
}
const _hoisted_488 = {
  key: 0,
  class: "alert alert-warning small py-2 mt-2 mb-0"
}
const _hoisted_489 = { class: "d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3" }
const _hoisted_490 = { class: "small text-muted" }
const _hoisted_491 = ["onClick"]
const _hoisted_492 = {
  class: "modal fade",
  id: "webdavModal",
  tabindex: "-1",
  "aria-labelledby": "webdavModalTitle"
}
const _hoisted_493 = { class: "modal-dialog modal-lg modal-dialog-centered" }
const _hoisted_494 = { class: "modal-content" }
const _hoisted_495 = { class: "modal-header py-2" }
const _hoisted_496 = {
  class: "h5 modal-title fs-6",
  id: "webdavModalTitle"
}
const _hoisted_497 = ["aria-label"]
const _hoisted_498 = { class: "modal-body" }
const _hoisted_499 = { class: "small text-muted" }
const _hoisted_500 = { class: "mb-3" }
const _hoisted_501 = {
  class: "form-label small fw-bold",
  for: "webdav_url_input"
}
const _hoisted_502 = { class: "input-group input-group-sm" }
const _hoisted_503 = ["value"]
const _hoisted_504 = ["onClick"]
const _hoisted_505 = { class: "row g-3 mb-3" }
const _hoisted_506 = { class: "col-md-4" }
const _hoisted_507 = { class: "border rounded p-3 h-100" }
const _hoisted_508 = { class: "fw-bold small mb-2" }
const _hoisted_509 = { class: "small text-muted" }
const _hoisted_510 = { class: "col-md-4" }
const _hoisted_511 = { class: "border rounded p-3 h-100" }
const _hoisted_512 = { class: "fw-bold small mb-2" }
const _hoisted_513 = { class: "small text-muted" }
const _hoisted_514 = { class: "col-md-4" }
const _hoisted_515 = { class: "border rounded p-3 h-100" }
const _hoisted_516 = { class: "fw-bold small mb-2" }
const _hoisted_517 = { class: "small text-muted" }
const _hoisted_518 = { class: "alert alert-info py-2 small mb-2" }
const _hoisted_519 = { class: "alert alert-warning py-2 small mb-2" }
const _hoisted_520 = { class: "alert alert-light border py-2 small mb-0" }
const _hoisted_521 = ["onClick"]
const _hoisted_522 = ["onKeydown"]
const _hoisted_523 = { class: "mobile-actions-header" }
const _hoisted_524 = {
  class: "h6 mb-0 text-break",
  id: "mobileActionsTitle"
}
const _hoisted_525 = {
  key: 0,
  class: "d-block small fw-normal text-muted"
}
const _hoisted_526 = ["onClick", "aria-label"]
const _hoisted_527 = { class: "mobile-actions-body" }
const _hoisted_528 = ["onClick"]
const _hoisted_529 = { class: "text-truncate" }
const _hoisted_530 = { class: "mobile-actions-grid mobile-actions-quick" }
const _hoisted_531 = ["onClick"]
const _hoisted_532 = ["onClick"]
const _hoisted_533 = ["onClick"]
const _hoisted_534 = ["onClick"]
const _hoisted_535 = ["onClick"]
const _hoisted_536 = ["onClick"]
const _hoisted_537 = ["onClick"]
const _hoisted_538 = ["onClick"]
const _hoisted_539 = {
  key: 0,
  class: "mobile-actions-color"
}
const _hoisted_540 = { class: "details-section-label" }
const _hoisted_541 = ["aria-label"]
const _hoisted_542 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_543 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_544 = {
  key: 1,
  class: "small text-muted mt-2 mb-0"
}
const _hoisted_545 = {
  key: 2,
  class: "mobile-actions-group"
}
const _hoisted_546 = { class: "mobile-actions-grid" }
const _hoisted_547 = ["onClick"]
const _hoisted_548 = ["onClick"]
const _hoisted_549 = ["onClick"]
const _hoisted_550 = ["onClick"]
const _hoisted_551 = ["onClick"]
const _hoisted_552 = {
  key: 3,
  class: "mobile-actions-group"
}
const _hoisted_553 = { class: "mobile-actions-grid" }
const _hoisted_554 = ["onClick"]
const _hoisted_555 = ["onClick"]
const _hoisted_556 = ["open"]
const _hoisted_557 = { class: "mobile-actions-grid" }
const _hoisted_558 = ["aria-pressed", "onClick"]
const _hoisted_559 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_560 = ["aria-pressed", "onClick"]
const _hoisted_561 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_562 = ["aria-pressed", "onClick"]
const _hoisted_563 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_564 = ["aria-label", "onContextmenu"]
const _hoisted_565 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_566 = ["onClick"]
const _hoisted_567 = ["onClick"]
const _hoisted_568 = ["onClick"]
const _hoisted_569 = ["onClick"]
const _hoisted_570 = { class: "flex-grow-1" }
const _hoisted_571 = { class: "ms-3" }
const _hoisted_572 = ["onClick"]
const _hoisted_573 = { class: "flex-grow-1" }
const _hoisted_574 = { class: "ms-3" }
const _hoisted_575 = ["onClick"]
const _hoisted_576 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_577 = ["onClick"]
const _hoisted_578 = { class: "flex-grow-1" }
const _hoisted_579 = { class: "ms-3" }
const _hoisted_580 = ["onClick"]
const _hoisted_581 = ["onClick"]
const _hoisted_582 = ["onClick"]
const _hoisted_583 = { class: "flex-grow-1" }
const _hoisted_584 = ["onClick"]
const _hoisted_585 = ["onClick"]
const _hoisted_586 = ["onClick"]
const _hoisted_587 = { class: "flex-grow-1" }
const _hoisted_588 = { class: "ms-3" }
const _hoisted_589 = ["onClick"]
const _hoisted_590 = { class: "flex-grow-1" }
const _hoisted_591 = { class: "ms-3" }
const _hoisted_592 = ["onClick"]
const _hoisted_593 = { class: "flex-grow-1" }
const _hoisted_594 = { class: "ms-3" }
const _hoisted_595 = ["onClick"]
const _hoisted_596 = { class: "flex-grow-1" }
const _hoisted_597 = ["onClick"]
const _hoisted_598 = ["onClick"]
const _hoisted_599 = ["onClick"]
const _hoisted_600 = ["onClick"]
const _hoisted_601 = ["onClick"]
const _hoisted_602 = ["onClick"]
const _hoisted_603 = ["onClick"]
const _hoisted_604 = { class: "dropdown-header" }
const _hoisted_605 = ["aria-label"]
const _hoisted_606 = ["aria-checked", "aria-label", "title", "onClick"]
const _hoisted_607 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_608 = ["onClick"]
const _hoisted_609 = { class: "flex-grow-1" }
const _hoisted_610 = { class: "ms-3" }
const _hoisted_611 = {
  class: "dropdown-header text-truncate",
  "aria-hidden": "true"
}
const _hoisted_612 = ["onClick"]
const _hoisted_613 = ["onClick"]
const _hoisted_614 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, withModifiers: _withModifiers, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, normalizeClass: _normalizeClass, openBlock: _openBlock, createElementBlock: _createElementBlock, renderList: _renderList, Fragment: _Fragment, vModelText: _vModelText, withKeys: _withKeys, withDirectives: _withDirectives, createTextVNode: _createTextVNode, vShow: _vShow, resolveComponent: _resolveComponent, createVNode: _createVNode, isMemoSame: _isMemoSame, withMemo: _withMemo, vModelCheckbox: _vModelCheckbox, resolveDynamicComponent: _resolveDynamicComponent, createBlock: _createBlock } = _Vue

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
            class: _normalizeClass(["btn btn-outline-light btn-sm d-lg-none me-2", { 'has-news': newSharedFolders }]),
            type: "button",
            "data-bs-toggle": "offcanvas",
            "data-bs-target": "#sidebarOffcanvas",
            "aria-label": t('menu') + (newSharedFolders ? ', ' + t('folder_share_new_available') : '')
          }, [...(_cache[2] || (_cache[2] = [
            _createElementVNode("i", {
              class: "ri-menu-line",
              "aria-hidden": "true"
            }, null, -1 /* CACHED */)
          ]))], 10 /* CLASS, PROPS */, _hoisted_5),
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
            }, [
              _cache[8] || (_cache[8] = _createElementVNode("i", {
                class: "ri-command-line d-xl-none",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_29, _toDisplayString(shortcutModifier) + "+K", 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_28),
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
              ]))], 10 /* CLASS, PROPS */, _hoisted_31),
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
              ]))], 10 /* CLASS, PROPS */, _hoisted_32)
            ], 8 /* PROPS */, _hoisted_30),
            _createElementVNode("div", _hoisted_33, [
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
              ]))], 8 /* PROPS */, _hoisted_34),
              _createElementVNode("ul", _hoisted_35, [
                _createElementVNode("li", null, [
                  _createElementVNode("a", {
                    class: "dropdown-item",
                    href: routeBaseUrl + '?open=profile',
                    onClick: _withModifiers(openProfile, ["prevent"])
                  }, [
                    _cache[12] || (_cache[12] = _createElementVNode("i", { class: "ri-user-settings-line me-2" }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('profile_settings') || 'Profile & Settings'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_36)
                ]),
                isAdmin
                  ? (_openBlock(), _createElementBlock("li", _hoisted_37, [
                      _createElementVNode("a", {
                        class: "dropdown-item",
                        href: routeBaseUrl + 'admin'
                      }, [
                        _cache[13] || (_cache[13] = _createElementVNode("i", { class: "ri-settings-3-line me-2" }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('admin_console') || 'Admin Console'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_38)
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
                  ], 8 /* PROPS */, _hoisted_39)
                ]),
                webdavEnabled
                  ? (_openBlock(), _createElementBlock("li", _hoisted_40, [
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
                      ], 8 /* PROPS */, _hoisted_41)
                    ]))
                  : _createCommentVNode("v-if", true),
                installable
                  ? (_openBlock(), _createElementBlock("li", _hoisted_42, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item",
                        onClick: installApp,
                        "data-testid": "install-app"
                      }, [
                        _cache[16] || (_cache[16] = _createElementVNode("i", {
                          class: "ri-download-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('app_install')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_43)
                    ]))
                  : _createCommentVNode("v-if", true),
                _cache[24] || (_cache[24] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item d-flex align-items-center",
                    onClick: openHelp
                  }, [
                    _cache[17] || (_cache[17] = _createElementVNode("i", {
                      class: "ri-question-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_45, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */),
                    _cache[18] || (_cache[18] = _createElementVNode("kbd", { class: "ms-3" }, "?", -1 /* CACHED */))
                  ], 8 /* PROPS */, _hoisted_44)
                ]),
                _cache[25] || (_cache[25] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("div", _hoisted_46, _toDisplayString(t('appearance') || 'Appearance'), 1 /* TEXT */)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'light'}]),
                    "aria-pressed": theme === 'light' ? 'true' : 'false',
                    onClick: $event => (setTheme('light'))
                  }, [
                    _cache[19] || (_cache[19] = _createElementVNode("i", {
                      class: "ri-sun-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_light')), 1 /* TEXT */),
                    (theme === 'light')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_48))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_47)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'dark'}]),
                    "aria-pressed": theme === 'dark' ? 'true' : 'false',
                    onClick: $event => (setTheme('dark'))
                  }, [
                    _cache[20] || (_cache[20] = _createElementVNode("i", {
                      class: "ri-moon-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_dark')), 1 /* TEXT */),
                    (theme === 'dark')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_50))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_49)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'auto'}]),
                    "aria-pressed": theme === 'auto' ? 'true' : 'false',
                    onClick: $event => (setTheme('auto'))
                  }, [
                    _cache[21] || (_cache[21] = _createElementVNode("i", {
                      class: "ri-computer-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_auto')), 1 /* TEXT */),
                    (theme === 'auto')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_52))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_51)
                ]),
                _cache[26] || (_cache[26] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                externalLogoutEnabled
                  ? (_openBlock(), _createElementBlock("li", _hoisted_53, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item",
                        onClick: $event => (logout(true)),
                        "data-testid": "provider-logout"
                      }, [
                        _cache[22] || (_cache[22] = _createElementVNode("i", {
                          class: "ri-logout-box-r-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('external_logout_title')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_54)
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item text-danger",
                    onClick: logout,
                    "data-testid": "logout"
                  }, [
                    _cache[23] || (_cache[23] = _createElementVNode("i", {
                      class: "ri-logout-box-r-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('logout') || 'Logout'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_55)
                ])
              ])
            ])
          ])
        ])
      ], 8 /* PROPS */, _hoisted_3),
      _withDirectives(_createElementVNode("div", _hoisted_56, [
        _createElementVNode("nav", { "aria-label": t('path') || 'Path' }, [
          _createElementVNode("ol", _hoisted_58, [
            _createElementVNode("li", _hoisted_59, [
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-link btn-sm p-0 text-decoration-none",
                onClick: $event => {goToPath(''); mobileBreadcrumbOpen = false}
              }, [
                _cache[27] || (_cache[27] = _createElementVNode("i", {
                  class: "ri-hard-drive-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(t('root_folder') || 'Root folder'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_60)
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
                }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_61)
              ], 2 /* CLASS */))
            }), 128 /* KEYED_FRAGMENT */))
          ])
        ], 8 /* PROPS */, _hoisted_57)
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
              _createElementVNode("div", _hoisted_64, [
                _cache[29] || (_cache[29] = _createElementVNode("span", { class: "input-group-text bg-transparent border-0" }, [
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
                }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_65), [
                  [_vModelText, commandPaletteQuery]
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link text-secondary text-decoration-none",
                  onClick: $event => (closeCommandPalette()),
                  "aria-label": t('close') || 'Close'
                }, [...(_cache[28] || (_cache[28] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_66)
              ]),
              _createElementVNode("div", _hoisted_67, [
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
                    _createElementVNode("span", _hoisted_69, [
                      _createElementVNode("i", {
                        class: _normalizeClass(command.icon),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */)
                    ]),
                    _createElementVNode("span", _hoisted_70, [
                      _createElementVNode("span", _hoisted_71, _toDisplayString(command.label), 1 /* TEXT */),
                      (!command.enabled && command.reason)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_72, _toDisplayString(command.reason), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (command.shortcut)
                      ? (_openBlock(), _createElementBlock("kbd", _hoisted_73, _toDisplayString(command.shortcut), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_68))
                }), 128 /* KEYED_FRAGMENT */)),
                (filteredCommandActions.length === 0)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_74, _toDisplayString(t('command_no_results')), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ]),
              (commandPaletteHiddenUnavailable > 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_75, _toDisplayString(t('command_unavailable_hidden', { count: commandPaletteHiddenUnavailable }) || (commandPaletteHiddenUnavailable + ' unavailable commands hidden — type to search all')), 1 /* TEXT */))
                : _createCommentVNode("v-if", true)
            ], 8 /* PROPS */, _hoisted_63)
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_62))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Toolbar "),
      _createElementVNode("div", {
        class: _normalizeClass(["bg-body-tertiary border-bottom p-2 d-flex gap-1 gap-md-2 align-items-center flex-wrap app-toolbar", { 'is-selecting': store.selectionMode }])
      }, [
        (!store.isTrashMode)
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
              (permitted('new-folder'))
                ? (_openBlock(), _createElementBlock("div", _hoisted_76, [
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      onClick: $event => (run('new-folder')),
                      disabled: !can('new-folder'),
                      title: store.cwd ? t('new_folder') : t('new_folder_select_target'),
                      "data-testid": "create-folder"
                    }, [
                      _cache[30] || (_cache[30] = _createElementVNode("i", {
                        class: "ri-folder-add-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createElementVNode("span", _hoisted_78, _toDisplayString(t('new_folder')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_77),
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
                        }, null, 8 /* PROPS */, _hoisted_79))
                      : _createCommentVNode("v-if", true),
                    (permitted('new-file'))
                      ? (_openBlock(), _createElementBlock("ul", _hoisted_80, [
                          _createElementVNode("li", null, [
                            _createElementVNode("button", {
                              type: "button",
                              class: "dropdown-item",
                              onClick: $event => (run('new-folder'))
                            }, [
                              _cache[31] || (_cache[31] = _createElementVNode("i", {
                                class: "ri-folder-add-line me-2",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_81)
                          ]),
                          _createElementVNode("li", null, [
                            _createElementVNode("button", {
                              type: "button",
                              class: "dropdown-item",
                              onClick: $event => (run('new-file')),
                              "data-testid": "toolbar-new-file"
                            }, [
                              _cache[32] || (_cache[32] = _createElementVNode("i", {
                                class: "ri-file-add-line me-2",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_text_file')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_82)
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
                    _cache[33] || (_cache[33] = _createElementVNode("i", {
                      class: "ri-upload-cloud-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('upload')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_83))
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
                _createElementVNode("span", _hoisted_85, _toDisplayString(store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_84),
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
                    _cache[34] || (_cache[34] = _createElementVNode("i", {
                      class: "ri-check-double-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_87, _toDisplayString(t('select_all')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_86))
                : _createCommentVNode("v-if", true),
              _cache[56] || (_cache[56] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              (permitted('paste'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 3,
                    class: "btn btn-outline-success btn-sm btn-icon-label d-none d-sm-inline-flex",
                    onClick: $event => (run('paste')),
                    disabled: !can('paste'),
                    title: t('paste')
                  }, [
                    _cache[35] || (_cache[35] = _createElementVNode("i", {
                      class: "ri-clipboard-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_89, _toDisplayString(t('paste')), 1 /* TEXT */),
                    (store.clipboard.items.length > 0)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_90, _toDisplayString(store.clipboard.items.length), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_88))
                : _createCommentVNode("v-if", true),
              _cache[57] || (_cache[57] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_91, [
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
                  _createElementVNode("span", _hoisted_93, _toDisplayString(t('sort_by')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_92),
                _createElementVNode("ul", _hoisted_94, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(sortOptions, (option) => {
                    return (_openBlock(), _createElementBlock("li", { key: option.key }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item d-flex align-items-center",
                        "aria-current": store.sortBy === option.key ? 'true' : null,
                        onClick: $event => (setSort(option.key))
                      }, [
                        _createElementVNode("span", _hoisted_96, _toDisplayString(t(option.label)), 1 /* TEXT */),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("i", {
                              key: 0,
                              class: _normalizeClass(["ms-3", store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill']),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */))
                          : _createCommentVNode("v-if", true),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_97, _toDisplayString(t(store.sortDesc ? 'sort_descending' : 'sort_ascending')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_95)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _createElementVNode("button", {
                "data-testid": "toolbar-details",
                class: _normalizeClass(["btn btn-outline-secondary btn-sm btn-icon-label", {active: detailsPaneOpen}]),
                onClick: toggleDetailsPane,
                "aria-pressed": detailsPaneOpen,
                title: t('details_pane')
              }, [
                _cache[36] || (_cache[36] = _createElementVNode("i", {
                  class: "ri-layout-right-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _cache[37] || (_cache[37] = _createTextVNode(" ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_99, _toDisplayString(t('details')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_98),
              _createCommentVNode(" Overflow Menu "),
              _createElementVNode("div", _hoisted_100, [
                _createElementVNode("button", {
                  class: "btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle",
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "data-testid": "toolbar-more-actions",
                  "aria-label": t('more_actions') || 'More actions'
                }, [
                  _cache[38] || (_cache[38] = _createElementVNode("i", {
                    class: "ri-more-2-fill",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_102, _toDisplayString(t('more_actions')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_101),
                _createElementVNode("ul", _hoisted_103, [
                  (permitted('new-folder'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_104, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('new-folder')),
                          disabled: !can('new-folder')
                        }, [
                          _cache[39] || (_cache[39] = _createElementVNode("i", {
                            class: "ri-folder-add-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('new_folder')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_105)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('paste'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_106, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('paste')),
                          disabled: !can('paste')
                        }, [
                          _cache[40] || (_cache[40] = _createElementVNode("i", {
                            class: "ri-clipboard-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('paste')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_107)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (store.selectedItems.length > 0)
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                        _createElementVNode("li", null, [
                          _createElementVNode("div", _hoisted_108, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */)
                        ]),
                        _createElementVNode("li", null, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "dropdown-item",
                            disabled: !can('download'),
                            onClick: $event => (run('download'))
                          }, [
                            _cache[41] || (_cache[41] = _createElementVNode("i", {
                              class: "ri-download-line me-2",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(" " + _toDisplayString(t('download')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_109)
                        ]),
                        (permitted('rename'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_110, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "dropdown-item d-flex align-items-center",
                                disabled: !can('rename'),
                                onClick: $event => (run('rename')),
                                "data-testid": "toolbar-rename"
                              }, [
                                _cache[42] || (_cache[42] = _createElementVNode("i", {
                                  class: "ri-edit-line me-2",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createElementVNode("span", _hoisted_112, _toDisplayString(t('rename')), 1 /* TEXT */),
                                _cache[43] || (_cache[43] = _createElementVNode("kbd", { class: "d-none d-sm-inline" }, "F2", -1 /* CACHED */))
                              ], 8 /* PROPS */, _hoisted_111)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (permitted('share'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_113, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "dropdown-item",
                                disabled: !can('share'),
                                onClick: $event => (run('share'))
                              }, [
                                _cache[44] || (_cache[44] = _createElementVNode("i", {
                                  class: "ri-share-line me-2",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(" " + _toDisplayString(t('share')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_114)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (permitted('perms'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_115, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "dropdown-item",
                                disabled: !can('perms'),
                                onClick: $event => (run('perms'))
                              }, [
                                _cache[45] || (_cache[45] = _createElementVNode("i", {
                                  class: "ri-lock-2-line me-2",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(" " + _toDisplayString(t('perms')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_116)
                            ]))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("li", null, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "dropdown-item",
                            disabled: !can('properties'),
                            onClick: $event => (run('properties'))
                          }, [
                            _cache[46] || (_cache[46] = _createElementVNode("i", {
                              class: "ri-information-line me-2",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_117)
                        ]),
                        _cache[51] || (_cache[51] = _createElementVNode("li", null, [
                          _createElementVNode("hr", { class: "dropdown-divider" })
                        ], -1 /* CACHED */)),
                        (permitted('archive') || permitted('extract'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_118, [
                              _createElementVNode("div", _hoisted_119, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (permitted('archive'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_120, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "dropdown-item",
                                disabled: !can('archive'),
                                onClick: $event => (run('archive'))
                              }, [
                                _cache[47] || (_cache[47] = _createElementVNode("i", {
                                  class: "ri-file-zip-line me-2",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(" " + _toDisplayString(t('archive')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_121)
                            ]))
                          : _createCommentVNode("v-if", true),
                        (permitted('extract'))
                          ? (_openBlock(), _createElementBlock("li", _hoisted_122, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "dropdown-item",
                                disabled: !can('extract'),
                                onClick: $event => (run('extract'))
                              }, [
                                _cache[48] || (_cache[48] = _createElementVNode("i", {
                                  class: "ri-folder-zip-line me-2",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(" " + _toDisplayString(t('extract')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_123)
                            ]))
                          : _createCommentVNode("v-if", true),
                        _cache[52] || (_cache[52] = _createElementVNode("li", null, [
                          _createElementVNode("hr", { class: "dropdown-divider" })
                        ], -1 /* CACHED */)),
                        _createElementVNode("li", null, [
                          _createElementVNode("div", _hoisted_124, _toDisplayString(t('section_versions')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("li", null, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "dropdown-item",
                            disabled: !can('diff'),
                            onClick: $event => (run('diff'))
                          }, [
                            _cache[49] || (_cache[49] = _createElementVNode("i", {
                              class: "ri-git-merge-line me-2",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(" " + _toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_125)
                        ]),
                        _createElementVNode("li", null, [
                          _createElementVNode("button", {
                            type: "button",
                            class: "dropdown-item",
                            disabled: !can('history'),
                            onClick: $event => (run('history'))
                          }, [
                            _cache[50] || (_cache[50] = _createElementVNode("i", {
                              class: "ri-history-line me-2",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(" " + _toDisplayString(t('version_history')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_126)
                        ]),
                        _cache[53] || (_cache[53] = _createElementVNode("li", null, [
                          _createElementVNode("hr", { class: "dropdown-divider" })
                        ], -1 /* CACHED */))
                      ], 64 /* STABLE_FRAGMENT */))
                    : (_openBlock(), _createElementBlock("li", _hoisted_127, [
                        _createElementVNode("p", _hoisted_128, _toDisplayString(t('select_first_hint')), 1 /* TEXT */)
                      ])),
                  (store.selectedItems.length === 0)
                    ? (_openBlock(), _createElementBlock("li", _hoisted_129, [...(_cache[54] || (_cache[54] = [
                        _createElementVNode("hr", { class: "dropdown-divider" }, null, -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_130, _toDisplayString(t('section_view') || 'View'), 1 /* TEXT */)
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
                      _createElementVNode("span", _hoisted_132, _toDisplayString(t('show_hidden')), 1 /* TEXT */),
                      (store.showHidden)
                        ? (_openBlock(), _createElementBlock("i", _hoisted_133))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_131)
                  ])
                ])
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-outline-secondary btn-sm btn-icon-label d-sm-none",
                onClick: openMobileActions,
                "data-testid": "toolbar-more-actions-mobile",
                "aria-label": t('more_actions') || 'More actions'
              }, [
                _cache[55] || (_cache[55] = _createElementVNode("i", {
                  class: "ri-more-2-fill",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('more_short')), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_134)
            ], 64 /* STABLE_FRAGMENT */))
          : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
              _createElementVNode("div", _hoisted_135, [
                _cache[58] || (_cache[58] = _createElementVNode("i", {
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
                    _createElementVNode("span", _hoisted_137, _toDisplayString(store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_136))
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
                    _cache[59] || (_cache[59] = _createElementVNode("i", {
                      class: "ri-check-double-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_139, _toDisplayString(t('select_all')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_138))
                : _createCommentVNode("v-if", true),
              (permitted('delete'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 2,
                    class: "btn btn-outline-danger btn-sm btn-icon-label",
                    onClick: emptyTrash,
                    disabled: store.trashItems.length === 0,
                    "data-testid": "empty-trash"
                  }, [
                    _cache[60] || (_cache[60] = _createElementVNode("i", {
                      class: "ri-delete-bin-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('empty_trash') || 'Empty Trash'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_140))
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
                  _createElementVNode("span", _hoisted_142, [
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
                  ], 8 /* PROPS */, _hoisted_143)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock("span", _hoisted_144, [
                  _cache[61] || (_cache[61] = _createElementVNode("i", {
                    class: "ri-error-warning-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(store.uploadQueue.summary), 1 /* TEXT */)
                ])),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: uploadFile
            }, _toDisplayString(t('details')), 9 /* TEXT, PROPS */, _hoisted_145),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: cancelUpload
            }, _toDisplayString(store.uploadQueue.active ? t('cancel') : t('close')), 9 /* TEXT, PROPS */, _hoisted_146)
          ], 8 /* PROPS */, _hoisted_141))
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
              _createElementVNode("span", _hoisted_148, [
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
          _createElementVNode("div", _hoisted_150, [
            _createElementVNode("h2", _hoisted_151, _toDisplayString(t('menu') || 'Menu'), 1 /* TEXT */),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "offcanvas",
              "data-bs-target": "#sidebarOffcanvas",
              "aria-label": t('close') || 'Close'
            }, null, 8 /* PROPS */, _hoisted_152)
          ]),
          _createElementVNode("div", _hoisted_153, [
            transferAvailable
              ? (_openBlock(), _createElementBlock("div", _hoisted_154, [
                  _createElementVNode("button", {
                    class: "btn btn-primary btn-sm",
                    type: "button",
                    onClick: openTransfer
                  }, [
                    _cache[62] || (_cache[62] = _createElementVNode("i", {
                      class: "ri-send-plane-fill me-1",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('send_files')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_155)
                ]))
              : transferHistoryOnly
                ? (_openBlock(), _createElementBlock("div", _hoisted_156, [
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary btn-sm",
                      type: "button",
                      onClick: openTransferHistory,
                      "data-testid": "transfer-history-only",
                      "aria-describedby": "transferOffHint"
                    }, [
                      _cache[63] || (_cache[63] = _createElementVNode("i", {
                        class: "ri-history-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('transfer_sent_files')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_157),
                    _createElementVNode("p", _hoisted_158, _toDisplayString(t('transfer_off_hint')), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true),
            transferSetupUrl
              ? (_openBlock(), _createElementBlock("div", _hoisted_159, [
                  _createElementVNode("a", {
                    href: transferSetupUrl,
                    class: "btn btn-outline-secondary btn-sm",
                    "data-testid": "transfer-setup",
                    "aria-describedby": "transferSetupHint"
                  }, [
                    _cache[64] || (_cache[64] = _createElementVNode("i", {
                      class: "ri-send-plane-line me-1",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('transfer_setup')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_160),
                  _createElementVNode("p", _hoisted_161, _toDisplayString(t('transfer_setup_hint')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            _createCommentVNode(" Bookmarks "),
            _createElementVNode("div", _hoisted_162, [
              _createElementVNode("div", _hoisted_163, [
                _createElementVNode("h2", _hoisted_164, _toDisplayString(t('bookmarks')), 1 /* TEXT */),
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
                ], 8 /* PROPS */, _hoisted_165)
              ]),
              (store.bookmarks.length === 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_166, [
                    _createTextVNode(_toDisplayString(t('bookmarks_empty')) + " ", 1 /* TEXT */),
                    (store.cwd && !store.isTrashMode)
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          class: "btn btn-link btn-sm p-0 text-start",
                          onClick: $event => (toggleBookmark(currentFolderBookmark)),
                          "data-testid": "bookmark-first"
                        }, _toDisplayString(t('bookmark_this_folder')), 9 /* TEXT, PROPS */, _hoisted_167))
                      : _createCommentVNode("v-if", true)
                  ]))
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
                    _createElementVNode("span", _hoisted_169, _toDisplayString(displayName(bookmark)), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_168),
                  _createElementVNode("button", {
                    class: "btn btn-link btn-sm p-0 text-muted bookmark-item-action",
                    onClick: _withModifiers($event => (removeBookmark(bookmark.path)), ["stop"]),
                    "aria-label": t('remove_bookmark') + ': ' + displayName(bookmark),
                    title: t('remove_bookmark')
                  }, [...(_cache[65] || (_cache[65] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_170)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createCommentVNode(" Recent Files "),
            (store.recentFiles.length > 0)
              ? (_openBlock(), _createElementBlock("div", _hoisted_171, [
                  _createElementVNode("div", _hoisted_172, [
                    _createElementVNode("h2", _hoisted_173, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "sidebar-section-toggle",
                        "aria-expanded": recentOpen ? 'true' : 'false',
                        "aria-controls": "recentFilesList",
                        onClick: toggleRecent,
                        "data-testid": "recent-toggle"
                      }, [
                        _createElementVNode("i", {
                          class: _normalizeClass(["ri-arrow-right-s-line tree-toggle", {'rotate-90': recentOpen}]),
                          "aria-hidden": "true"
                        }, null, 2 /* CLASS */),
                        _createTextVNode(_toDisplayString(t('recent_files')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_174)
                    ]),
                    recentOpen
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          class: "btn btn-link btn-sm p-0 text-decoration-none",
                          onClick: $event => (store.clearRecent()),
                          "aria-label": t('clear_recent') || 'Clear recent files',
                          title: t('clear_recent') || 'Clear recent files'
                        }, [...(_cache[66] || (_cache[66] = [
                          _createElementVNode("i", {
                            class: "ri-delete-bin-7-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_175))
                      : _createCommentVNode("v-if", true)
                  ]),
                  _withDirectives(_createElementVNode("div", _hoisted_176, [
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
                          _createElementVNode("span", _hoisted_178, _toDisplayString(displayName(file)), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_177),
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-link btn-sm p-0 text-muted bookmark-item-action",
                          onClick: _withModifiers($event => (store.removeRecent(file.path)), ["stop"]),
                          "aria-label": t('remove_recent') + ': ' + displayName(file),
                          title: t('remove_recent')
                        }, [...(_cache[67] || (_cache[67] = [
                          _createElementVNode("i", {
                            class: "ri-close-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_179)
                      ]))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 512 /* NEED_PATCH */), [
                    [_vShow, recentOpen]
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("h2", _hoisted_180, _toDisplayString(t('explorer') || 'Explorer'), 1 /* TEXT */),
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
            ], 8 /* PROPS */, _hoisted_181),
            _createElementVNode("div", _hoisted_182, [
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openSharedLinks,
                "data-testid": "shared-links-toggle"
              }, [
                _cache[68] || (_cache[68] = _createElementVNode("i", {
                  class: "ri-links-line me-2 nav-chip nav-chip--teal",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('shared_links') || 'Shared links'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_183),
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                "aria-current": store.isTrashMode ? 'true' : null,
                onClick: toggleTrash,
                "data-testid": "trash-toggle",
                "data-bs-dismiss": "offcanvas",
                "data-bs-target": "#sidebarOffcanvas"
              }, [
                _cache[69] || (_cache[69] = _createElementVNode("i", {
                  class: "ri-delete-bin-line me-2 nav-chip nav-chip--red",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('trash') || 'Recycle Bin'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_184),
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openHelp
              }, [
                _cache[70] || (_cache[70] = _createElementVNode("i", {
                  class: "ri-question-line me-2 nav-chip nav-chip--purple",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_185)
            ])
          ])
        ], 8 /* PROPS */, _hoisted_149),
        _createCommentVNode(" Content "),
        _createElementVNode("main", {
          id: "contentArea",
          class: _normalizeClass(["content-area position-relative", {'has-selection-dock': store.selectedItems.length > 0, 'has-paste-dock': pasteDockVisible}]),
          onClick: _withModifiers(clickEmpty, ["stop"]),
          onMousedown: startMarquee,
          onContextmenu: _withModifiers(showFolderMenu, ["prevent","stop"])
        }, [
          _createElementVNode("h1", _hoisted_187, _toDisplayString(breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder')), 1 /* TEXT */),
          (mobileSearchOpen && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_188, [
                _createElementVNode("div", _hoisted_189, [
                  _createElementVNode("div", _hoisted_190, [
                    _withDirectives(_createElementVNode("input", {
                      id: "mobileSearchInput",
                      type: "text",
                      class: "form-control",
                      placeholder: t('search_placeholder') || 'Search files...',
                      "aria-label": t('search_files') || 'Search files',
                      "onUpdate:modelValue": $event => ((store.searchQuery) = $event),
                      onInput: onSearchInput,
                      onKeyup: _withKeys(runSearch, ["enter"])
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_191), [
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
                        }, [...(_cache[71] || (_cache[71] = [
                          _createElementVNode("i", {
                            class: "ri-close-circle-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_192))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary",
                      type: "button",
                      onClick: runSearch,
                      "aria-label": t('search_files') || 'Search files'
                    }, [...(_cache[72] || (_cache[72] = [
                      _createElementVNode("i", {
                        class: "ri-search-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_193)
                  ]),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-outline-secondary btn-sm",
                    onClick: closeMobileSearch,
                    "aria-label": t('close') || 'Close',
                    title: t('close') || 'Close'
                  }, [...(_cache[73] || (_cache[73] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_194)
                ])
              ]))
            : _createCommentVNode("v-if", true),
          (store.activeQuery && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_195, [
                _cache[74] || (_cache[74] = _createElementVNode("i", {
                  class: "ri-search-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_196, _toDisplayString(t('search_results_count', { query: store.activeQuery, count: store.isLoading ? '…' : store.pagination.total })), 1 /* TEXT */),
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
                      }, _toDisplayString(t('search_scope_all')), 11 /* TEXT, CLASS, PROPS */, _hoisted_198),
                      _createElementVNode("button", {
                        type: "button",
                        class: _normalizeClass(["btn btn-outline-secondary", { active: store.searchScope === 'folder' }]),
                        "aria-pressed": store.searchScope === 'folder' ? 'true' : 'false',
                        onClick: $event => (store.setSearchScope('folder'))
                      }, _toDisplayString(t('search_scope_folder', { name: breadcrumbs[breadcrumbs.length - 1]?.name })), 11 /* TEXT, CLASS, PROPS */, _hoisted_199)
                    ], 8 /* PROPS */, _hoisted_197))
                  : _createCommentVNode("v-if", true),
                (filteredFiles.length)
                  ? (_openBlock(), _createElementBlock("button", {
                      key: 1,
                      type: "button",
                      class: "btn btn-link btn-sm p-0",
                      onClick: clearSearch
                    }, _toDisplayString(t('clear_search') || 'Clear search'), 9 /* TEXT, PROPS */, _hoisted_200))
                  : _createCommentVNode("v-if", true)
              ]))
            : _createCommentVNode("v-if", true),
          (store.activeQuery && !store.isLoading && store.searchSkipped.length)
            ? (_openBlock(), _createElementBlock("p", _hoisted_201, [
                _cache[75] || (_cache[75] = _createElementVNode("i", {
                  class: "ri-error-warning-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(t('search_skipped', { places: store.searchSkipped.map(displayPath).join(', ') })), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          (store.isLoading || (searchPending && filteredFiles.length === 0))
            ? (_openBlock(), _createElementBlock("div", _hoisted_202, [
                _createElementVNode("div", {
                  class: "spinner-border text-primary",
                  role: "status",
                  "aria-label": t('loading')
                }, null, 8 /* PROPS */, _hoisted_203)
              ]))
            : (store.error)
              ? (_openBlock(), _createElementBlock("div", _hoisted_204, [
                  _cache[79] || (_cache[79] = _createElementVNode("i", {
                    class: "ri-error-warning-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_205, _toDisplayString(mayRead ? store.error : t('no_file_access')), 1 /* TEXT */),
                  mayRead
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "btn btn-danger btn-sm btn-icon-label",
                        onClick: reload
                      }, [
                        _cache[76] || (_cache[76] = _createElementVNode("i", {
                          class: "ri-refresh-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(t('try_again')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_206))
                    : _createCommentVNode("v-if", true),
                  (!mayRead && isAdmin)
                    ? (_openBlock(), _createElementBlock("a", {
                        key: 1,
                        href: routeBaseUrl + 'admin',
                        class: "btn btn-outline-danger btn-sm btn-icon-label",
                        "data-testid": "open-admin-instead"
                      }, [
                        _cache[77] || (_cache[77] = _createElementVNode("i", {
                          class: "ri-settings-3-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(t('admin_console')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_207))
                    : _createCommentVNode("v-if", true),
                  (store.cwd && mayRead)
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        class: "btn btn-outline-danger btn-sm btn-icon-label",
                        onClick: $event => (goToPath(''))
                      }, [
                        _cache[78] || (_cache[78] = _createElementVNode("i", {
                          class: "ri-home-4-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(t('open_root_folder')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_208))
                    : _createCommentVNode("v-if", true)
                ]))
              : (_openBlock(), _createElementBlock("div", _hoisted_209, [
                  (store.staleReason)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_210, [
                        _cache[80] || (_cache[80] = _createElementVNode("i", {
                          class: "ri-error-warning-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_211, _toDisplayString(store.staleReason) + " " + _toDisplayString(t('list_may_be_outdated')), 1 /* TEXT */),
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-outline-secondary btn-sm",
                          onClick: reload
                        }, _toDisplayString(t('try_again')), 9 /* TEXT, PROPS */, _hoisted_212)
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
                          _cache[81] || (_cache[81] = _createElementVNode("i", {
                            class: "ri-arrow-left-s-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(store.isTrashMode ? trashReturnLabel : t('up')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_213)
                      ], 2 /* CLASS */))
                    : _createCommentVNode("v-if", true),
                  (!store.cwd && !store.isTrashMode && !store.activeQuery && (permitted('upload') || permitted('new-folder')))
                    ? (_openBlock(), _createElementBlock("p", _hoisted_214, [
                        _cache[82] || (_cache[82] = _createElementVNode("i", {
                          class: "ri-information-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('root_actions_hint')), 1 /* TEXT */)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (filteredFiles.length === 0)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_215, [
                        _createCommentVNode(" Icon with background circle "),
                        _createElementVNode("div", _hoisted_216, [
                          _createElementVNode("i", {
                            class: _normalizeClass([emptyStateIcon, "empty-state-icon-glyph"])
                          }, null, 2 /* CLASS */)
                        ]),
                        _createCommentVNode(" Title "),
                        _createElementVNode("h2", _hoisted_217, _toDisplayString(emptyStateTitle), 1 /* TEXT */),
                        _createCommentVNode(" Subtitle/Description "),
                        _createElementVNode("p", _hoisted_218, _toDisplayString(emptyStateDescription), 1 /* TEXT */),
                        (store.activeQuery)
                          ? (_openBlock(), _createElementBlock("p", _hoisted_219, _toDisplayString(t('search_wildcard_hint')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createCommentVNode(" CTA for Search (Clear) or first-run / empty folder actions "),
                        (store.searchQuery)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              class: "btn btn-outline-primary btn-sm px-3",
                              onClick: clearSearch
                            }, [
                              _cache[83] || (_cache[83] = _createElementVNode("i", { class: "ri-close-circle-line me-1" }, null, -1 /* CACHED */)),
                              _createTextVNode(" " + _toDisplayString(t('clear_search') || 'Clear search'), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_220))
                          : (!store.isTrashMode)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_221, [
                                (can('upload'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 0,
                                      type: "button",
                                      class: "btn btn-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('upload')),
                                      "data-testid": "empty-upload"
                                    }, [
                                      _cache[84] || (_cache[84] = _createElementVNode("i", {
                                        class: "ri-upload-cloud-2-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('upload_files') || 'Upload files'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_222))
                                  : _createCommentVNode("v-if", true),
                                (can('new-folder'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 1,
                                      type: "button",
                                      class: "btn btn-outline-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('new-folder')),
                                      "data-testid": "empty-create-folder"
                                    }, [
                                      _cache[85] || (_cache[85] = _createElementVNode("i", {
                                        class: "ri-folder-add-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('new_folder') || 'New folder'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_223))
                                  : _createCommentVNode("v-if", true)
                              ]))
                            : _createCommentVNode("v-if", true),
                        (!store.searchQuery && can('upload'))
                          ? (_openBlock(), _createElementBlock("p", _hoisted_224, _toDisplayString(t('empty_dir_hint', 'You can also drag files here to upload them.')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]))
                    : (_openBlock(), _createElementBlock("div", _hoisted_225, [
                        _createElementVNode("div", {
                          class: _normalizeClass([[containerClass, { 'is-selecting': store.selectionMode }], "position-relative"]),
                          role: "grid",
                          "aria-multiselectable": "true",
                          "aria-label": t('files_list_label')
                        }, [
                          _createCommentVNode(" Header for List View "),
                          (store.viewMode === 'list')
                            ? (_openBlock(), _createElementBlock("div", _hoisted_227, [
                                _createElementVNode("div", _hoisted_228, [
                                  _cache[86] || (_cache[86] = _createElementVNode("div", {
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
                                    ], 8 /* PROPS */, _hoisted_230)
                                  ], 8 /* PROPS */, _hoisted_229),
                                  _createElementVNode("div", {
                                    class: "file-meta-col type-col",
                                    role: "columnheader",
                                    "aria-sort": store.sortBy === 'type' ? (store.sortDesc ? 'descending' : 'ascending') : null
                                  }, [
                                    _createElementVNode("button", {
                                      type: "button",
                                      class: "list-sort-btn",
                                      onClick: $event => (setSort('type'))
                                    }, [
                                      _createTextVNode(_toDisplayString(t('type')) + " ", 1 /* TEXT */),
                                      (store.sortBy === 'type')
                                        ? (_openBlock(), _createElementBlock("i", {
                                            key: 0,
                                            class: _normalizeClass(store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'),
                                            "aria-hidden": "true"
                                          }, null, 2 /* CLASS */))
                                        : _createCommentVNode("v-if", true)
                                    ], 8 /* PROPS */, _hoisted_232)
                                  ], 8 /* PROPS */, _hoisted_231),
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
                                    ], 8 /* PROPS */, _hoisted_234)
                                  ], 8 /* PROPS */, _hoisted_233),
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
                                    ], 8 /* PROPS */, _hoisted_236)
                                  ], 8 /* PROPS */, _hoisted_235)
                                ])
                              ]))
                            : _createCommentVNode("v-if", true),
                          _createCommentVNode(" File Loop "),
                          _createElementVNode("div", _hoisted_237, [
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
                                _createElementVNode("div", _hoisted_238, [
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
                                      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_239))
                                    : (_openBlock(), _createElementBlock("i", {
                                        key: 1,
                                        class: _normalizeClass(getIcon(file)),
                                        "aria-hidden": "true"
                                      }, null, 2 /* CLASS */)),
                                  (store.selectionMode)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_240, [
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
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_242, _toDisplayString(t('folder_type')) + ": ", 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (!nameParts(file))
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_243, _toDisplayString(displayName(file)), 1 /* TEXT */))
                                    : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                                        _createElementVNode("span", _hoisted_244, _toDisplayString(displayName(file)), 1 /* TEXT */),
                                        _createElementVNode("span", _hoisted_245, [
                                          _createElementVNode("span", _hoisted_246, _toDisplayString(nameParts(file)[0]), 1 /* TEXT */),
                                          _createElementVNode("span", _hoisted_247, _toDisplayString(nameParts(file)[1]), 1 /* TEXT */)
                                        ])
                                      ], 64 /* STABLE_FRAGMENT */)),
                                  (isCut(file))
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_248, ", " + _toDisplayString(t('entry_is_cut')), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.is_shared)
                                    ? (_openBlock(), _createElementBlock("span", {
                                        key: 4,
                                        class: "shared-pill",
                                        title: t('share_status_shared') || 'Shared'
                                      }, [
                                        _cache[87] || (_cache[87] = _createElementVNode("i", {
                                          class: "ri-share-forward-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_250, _toDisplayString(t('shared_badge_label') || 'Shared'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_249))
                                    : (file.is_shared_by_others)
                                      ? (_openBlock(), _createElementBlock("span", {
                                          key: 5,
                                          class: "shared-pill",
                                          title: t('share_status_others')
                                        }, [
                                          _cache[88] || (_cache[88] = _createElementVNode("i", {
                                            class: "ri-share-forward-line",
                                            "aria-hidden": "true"
                                          }, null, -1 /* CACHED */)),
                                          _createElementVNode("span", _hoisted_252, _toDisplayString(t('share_status_others')), 1 /* TEXT */)
                                        ], 8 /* PROPS */, _hoisted_251))
                                      : _createCommentVNode("v-if", true),
                                  (file.shared_by)
                                    ? (_openBlock(), _createElementBlock("span", {
                                        key: 6,
                                        class: "shared-pill",
                                        title: t('shared_from', { name: file.shared_by })
                                      }, [
                                        _cache[89] || (_cache[89] = _createElementVNode("i", {
                                          class: "ri-user-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_254, _toDisplayString(t('shared_from', { name: file.shared_by })), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_253))
                                    : _createCommentVNode("v-if", true),
                                  (file.share_id && store.sharedFolders[file.path]?.isNew)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_255, _toDisplayString(t('folder_share_new')), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.is_mount && file.is_external)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_256, _toDisplayString(t('mount') || 'Mount'), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.type === 'dir' && !store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 9,
                                        type: "button",
                                        tabindex: "-1",
                                        class: "folder-open-btn d-md-none",
                                        onClick: _withModifiers($event => (open(file)), ["stop"]),
                                        "aria-label": (t('open') || 'Open') + ': ' + displayName(file),
                                        title: t('open') || 'Open'
                                      }, [...(_cache[90] || (_cache[90] = [
                                        _createElementVNode("i", {
                                          class: "ri-arrow-right-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)
                                      ]))], 8 /* PROPS */, _hoisted_257))
                                    : _createCommentVNode("v-if", true),
                                  (store.viewMode === 'list' && !store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_258, _toDisplayString(mobileMetaLine(file)), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (store.activeQuery && file.path)
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 11,
                                        type: "button",
                                        tabindex: "-1",
                                        class: "file-result-path text-muted text-truncate",
                                        title: t('show_in_folder') + ': ' + displayPath(file.path),
                                        onClick: _withModifiers($event => (showInFolder(file)), ["stop"]),
                                        onDblclick: _withModifiers(() => {}, ["stop"]),
                                        "data-testid": "show-in-folder"
                                      }, _toDisplayString(resultFolder(file)), 41 /* TEXT, PROPS, NEED_HYDRATION */, _hoisted_259))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_260, [
                                        _createElementVNode("div", _hoisted_261, _toDisplayString(trashExpiryLabel(file)), 1 /* TEXT */),
                                        _createElementVNode("div", {
                                          class: "text-truncate",
                                          title: displayPath(file.originalPath || file.name)
                                        }, _toDisplayString(displayPath(file.originalPath || file.name)), 9 /* TEXT, PROPS */, _hoisted_262),
                                        (file.deletedAt && store.viewMode === 'grid')
                                          ? (_openBlock(), _createElementBlock("div", {
                                              key: 0,
                                              title: formatDateExact(file.deletedAt)
                                            }, _toDisplayString(formatDate(file.deletedAt)), 9 /* TEXT, PROPS */, _hoisted_263))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode && !store.selectionMode && permitted('restore'))
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 13,
                                        type: "button",
                                        class: "btn btn-link btn-sm p-0 text-success trash-restore-btn",
                                        onClick: _withModifiers($event => (restoreTrashItem(file)), ["stop"]),
                                        "aria-label": (t('restore') || 'Restore') + ': ' + displayName(file),
                                        title: t('restore') || 'Restore'
                                      }, [
                                        _cache[91] || (_cache[91] = _createElementVNode("i", {
                                          class: "ri-restart-line me-1",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_265, _toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_264))
                                    : _createCommentVNode("v-if", true)
                                ], 8 /* PROPS */, _hoisted_241),
                                _createCommentVNode(" List View Meta "),
                                (store.viewMode === 'list')
                                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                      _createElementVNode("div", {
                                        class: "file-meta-col type-col text-truncate",
                                        role: "gridcell",
                                        title: friendlyTypeLabel(file)
                                      }, _toDisplayString(friendlyTypeLabel(file)), 9 /* TEXT, PROPS */, _hoisted_266),
                                      _createElementVNode("div", _hoisted_267, _toDisplayString(file.type === 'dir' ? '' : formatSize(file.size)), 1 /* TEXT */),
                                      _createElementVNode("div", {
                                        class: "file-meta-col date-col tabular-nums",
                                        role: "gridcell",
                                        title: formatDateExact(file.mtime)
                                      }, _toDisplayString(formatDate(file.mtime)), 9 /* TEXT, PROPS */, _hoisted_268)
                                    ], 64 /* STABLE_FRAGMENT */))
                                  : _createCommentVNode("v-if", true),
                                (store.viewMode === 'grid' && !store.isTrashMode && file.type !== 'dir' && file.size != null)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_269, _toDisplayString(formatSize(file.size)), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true)
                              ], 42 /* CLASS, PROPS, NEED_HYDRATION */, ["tabindex", "aria-selected", "data-file-name", "data-file-path", "onDragstart", "onDragend", "onDragover", "onDragleave", "onDrop", "onClick", "onTouchstartPassive", "onTouchmovePassive", "onTouchend", "onTouchcancel", "onDblclick", "onContextmenu", "onFocus", "onKeydown"]))
                              _item.memo = _memo
                              return _item
                            }, _cache, 0), 128 /* KEYED_FRAGMENT */))
                          ])
                        ], 10 /* CLASS, PROPS */, _hoisted_226)
                      ]))
                ]))
        ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_186),
        (detailsPaneOpen && store.isMobile)
          ? (_openBlock(), _createElementBlock("div", {
              key: 1,
              class: "details-backdrop d-lg-none",
              onClick: closeDetailsPane
            }, null, 8 /* PROPS */, _hoisted_270))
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
              _createElementVNode("div", _hoisted_272, [
                _createElementVNode("h2", _hoisted_273, _toDisplayString(t('details')), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeDetailsPane,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_274)
              ]),
              (!detailsItem)
                ? (_openBlock(), _createElementBlock("div", _hoisted_275, [
                    _cache[92] || (_cache[92] = _createElementVNode("i", {
                      class: "ri-information-line d-block fs-2 mb-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t(touchOnly ? 'touch_select_hint' : 'details_empty')), 1 /* TEXT */)
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_276, [
                    _createElementVNode("div", _hoisted_277, [
                      (!detailsItem.isBulk && isImage(detailsItem))
                        ? (_openBlock(), _createElementBlock("img", {
                            key: 0,
                            src: getThumbUrl(detailsItem),
                            class: "w-100 h-100 object-fit-cover",
                            alt: detailsItem.name
                          }, null, 8 /* PROPS */, _hoisted_278))
                        : (_openBlock(), _createElementBlock("i", {
                            key: 1,
                            class: _normalizeClass([getIcon(detailsItem), "details-preview-icon"]),
                            "aria-hidden": "true"
                          }, null, 2 /* CLASS */))
                    ]),
                    _createElementVNode("div", _hoisted_279, [
                      _createElementVNode("div", _hoisted_280, [
                        _createElementVNode("div", _hoisted_281, _toDisplayString(displayName(detailsItem)), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_282, _toDisplayString(displayPath(detailsItem.path)), 1 /* TEXT */)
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
                          ], 8 /* PROPS */, _hoisted_283))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _createElementVNode("dl", _hoisted_284, [
                      _createElementVNode("dt", _hoisted_285, _toDisplayString(t('type')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-7 text-truncate",
                        title: detailsItem.mime || ''
                      }, _toDisplayString(detailsTypeLabel), 9 /* TEXT, PROPS */, _hoisted_286),
                      (detailsItem.type !== 'dir' && detailsItem.type !== 'multiple')
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                            _createElementVNode("dt", _hoisted_287, _toDisplayString(t('size')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_288, _toDisplayString(detailsItem.type === 'dir' ? '—' : formatSize(detailsItem.size)), 1 /* TEXT */)
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("dt", _hoisted_289, _toDisplayString(t('date')), 1 /* TEXT */),
                      _createElementVNode("dd", _hoisted_290, _toDisplayString(formatDateExact(detailsItem.mtime)), 1 /* TEXT */),
                      _createElementVNode("dt", _hoisted_291, _toDisplayString(t('perms')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-7",
                        title: detailsItem.perms || ''
                      }, _toDisplayString(detailsPermissionsLabel), 9 /* TEXT, PROPS */, _hoisted_292),
                      (!detailsItem.isBulk)
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                            _createElementVNode("dt", _hoisted_293, _toDisplayString(t('share_state')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_294, [
                              _createElementVNode("span", {
                                class: _normalizeClass(["badge", detailsItem.is_shared ? 'text-bg-primary' : 'text-bg-secondary'])
                              }, _toDisplayString(detailsShareLabel), 3 /* TEXT, CLASS */)
                            ])
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (!detailsItem.isBulk && detailsItem.type === 'dir' && detailsItem.path && !store.isTrashMode)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                          _createElementVNode("div", _hoisted_295, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                  ? (_openBlock(), _createElementBlock("i", _hoisted_298))
                                  : _createCommentVNode("v-if", true)
                              ], 10 /* CLASS, PROPS */, _hoisted_297))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_296)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_299, [
                      (can('edit'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            class: "btn btn-primary btn-sm",
                            onClick: $event => (run('edit')),
                            "data-testid": "details-edit"
                          }, [
                            _cache[93] || (_cache[93] = _createElementVNode("i", {
                              class: "ri-file-edit-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_300))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("button", {
                        class: "btn btn-outline-primary btn-sm",
                        onClick: $event => (run('properties')),
                        disabled: !can('properties')
                      }, [
                        _cache[94] || (_cache[94] = _createElementVNode("i", {
                          class: "ri-information-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_301),
                      (can('share'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 1,
                            class: "btn btn-outline-primary btn-sm",
                            onClick: $event => (run('share'))
                          }, [
                            _cache[95] || (_cache[95] = _createElementVNode("i", {
                              class: "ri-share-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_302))
                        : _createCommentVNode("v-if", true)
                    ])
                  ]))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_271))
          : _createCommentVNode("v-if", true)
      ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_147),
      _createCommentVNode(" Footer: selection dock floats above the status bar, so selecting never shifts the file list "),
      _createElementVNode("div", _hoisted_303, [
        _createCommentVNode(" The open details cover a small screen and offer their own actions. "),
        (store.selectedItems.length > 0 && !(detailsPaneOpen && store.isMobile))
          ? (_openBlock(), _createElementBlock("div", {
              key: 0,
              class: "selection-dock",
              role: "region",
              "aria-label": t('selection_bar_label'),
              "data-testid": "selection-dock"
            }, [
              _createElementVNode("div", _hoisted_305, [
                _cache[96] || (_cache[96] = _createElementVNode("i", {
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
                  }, _toDisplayString(t('select_all_pages', { count: store.pagination.total })), 9 /* TEXT, PROPS */, _hoisted_306))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-link btn-sm selection-dock-clear",
                onClick: clearSelection,
                "aria-label": t('clear_selection'),
                title: t('clear_selection')
              }, [
                _cache[97] || (_cache[97] = _createElementVNode("i", {
                  class: "ri-close-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_308, _toDisplayString(t('clear_selection_short') || 'Clear'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_307),
              _cache[107] || (_cache[107] = _createElementVNode("div", {
                class: "selection-dock-divider",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_309, [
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
                            _cache[98] || (_cache[98] = _createElementVNode("i", {
                              class: "ri-restart-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_311, _toDisplayString(t('restore')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_310))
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
                            _cache[99] || (_cache[99] = _createElementVNode("i", {
                              class: "ri-delete-bin-2-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_313, _toDisplayString(t('delete_perm')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_312))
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
                            _cache[100] || (_cache[100] = _createElementVNode("i", {
                              class: "ri-download-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_315, _toDisplayString(t('download')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_314))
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
                            _cache[101] || (_cache[101] = _createElementVNode("i", {
                              class: "ri-file-edit-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_317, _toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_316))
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
                            _cache[102] || (_cache[102] = _createElementVNode("i", {
                              class: "ri-share-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_319, _toDisplayString(t('share')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_318))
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
                            _cache[103] || (_cache[103] = _createElementVNode("i", {
                              class: "ri-edit-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_321, _toDisplayString(t('rename')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_320))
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
                            _cache[104] || (_cache[104] = _createElementVNode("i", {
                              class: "ri-file-copy-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_323, _toDisplayString(t('copy')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_322))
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
                            _cache[105] || (_cache[105] = _createElementVNode("i", {
                              class: "ri-scissors-cut-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_325, _toDisplayString(t('cut')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_324))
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
                            _cache[106] || (_cache[106] = _createElementVNode("i", {
                              class: "ri-delete-bin-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_327, _toDisplayString(t('delete')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_326))
                        : _createCommentVNode("v-if", true)
                    ], 64 /* STABLE_FRAGMENT */))
              ])
            ], 8 /* PROPS */, _hoisted_304))
          : pasteDockVisible
            ? (_openBlock(), _createElementBlock("div", {
                key: 1,
                class: "selection-dock paste-dock",
                role: "region",
                "aria-label": t('clipboard'),
                "data-testid": "paste-dock"
              }, [
                _createElementVNode("div", _hoisted_329, [
                  _createElementVNode("span", null, _toDisplayString(store.clipboard.items.length === 1 ? t('clipboard_count_one') : t('clipboard_count', { count: store.clipboard.items.length })), 1 /* TEXT */)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link btn-sm selection-dock-clear",
                  onClick: clearClipboard,
                  "aria-label": t('clipboard_clear'),
                  title: t('clipboard_clear')
                }, [...(_cache[108] || (_cache[108] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_330),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm btn-icon-label",
                  disabled: !can('paste'),
                  onClick: $event => (run('paste')),
                  "data-testid": "paste-here"
                }, [
                  _cache[109] || (_cache[109] = _createElementVNode("i", {
                    class: "ri-clipboard-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", null, _toDisplayString(t('paste_here')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_331)
              ], 8 /* PROPS */, _hoisted_328))
            : _createCommentVNode("v-if", true),
        (store.progress)
          ? (_openBlock(), _createElementBlock("div", _hoisted_332, [
              _cache[110] || (_cache[110] = _createElementVNode("span", {
                class: "spinner-border spinner-border-sm",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_333, _toDisplayString(store.progress), 1 /* TEXT */)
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
              _cache[111] || (_cache[111] = _createElementVNode("i", {
                class: "ri-checkbox-circle-line text-success-emphasis",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_335, _toDisplayString(store.undoOffer.message), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                onClick: undoLast,
                title: shortcutModifier + '+Z',
                "data-testid": "undo"
              }, _toDisplayString(t('undo')), 9 /* TEXT, PROPS */, _hoisted_336),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                onClick: dismissUndo,
                "aria-label": t('close')
              }, null, 8 /* PROPS */, _hoisted_337)
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_334))
          : _createCommentVNode("v-if", true),
        _createCommentVNode(" Status Bar "),
        _createElementVNode("div", _hoisted_338, [
          _createElementVNode("div", _hoisted_339, [
            _createElementVNode("span", null, _toDisplayString(itemsCountLabel), 1 /* TEXT */),
            (connectionMode !== 'local')
              ? (_openBlock(), _createElementBlock("span", _hoisted_340, "(" + _toDisplayString(connectionMode.toUpperCase()) + ")", 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ]),
          (!store.isTrashMode && !store.activeQuery && store.pagination.total > store.pagination.pageSize)
            ? (_openBlock(), _createElementBlock("div", _hoisted_341, [
                _createElementVNode("nav", { "aria-label": t('file_list_pagination') || 'File list pagination' }, [
                  _createElementVNode("ul", _hoisted_343, [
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
                        _cache[112] || (_cache[112] = _createElementVNode("i", { class: "ri-arrow-left-s-line" }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_345, _toDisplayString(t('prev')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_344)
                    ], 2 /* CLASS */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(paginationPages, (p) => {
                      return (_openBlock(), _createElementBlock("li", {
                        key: p.key,
                        class: _normalizeClass(["page-item", {active: p.type === 'page' && p.number === store.pagination.page, disabled: p.type === 'ellipsis'}])
                      }, [
                        (p.type === 'ellipsis')
                          ? (_openBlock(), _createElementBlock("span", _hoisted_346, "…"))
                          : (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "page-link",
                              "aria-current": p.number === store.pagination.page ? 'page' : null,
                              onClick: $event => (goToPage(p.number))
                            }, _toDisplayString(p.number), 9 /* TEXT, PROPS */, _hoisted_347))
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
                        _createElementVNode("span", _hoisted_349, _toDisplayString(t('next')), 1 /* TEXT */),
                        _cache[113] || (_cache[113] = _createElementVNode("i", { class: "ri-arrow-right-s-line" }, null, -1 /* CACHED */))
                      ], 8 /* PROPS */, _hoisted_348)
                    ], 2 /* CLASS */)
                  ])
                ], 8 /* PROPS */, _hoisted_342),
                _createElementVNode("span", _hoisted_350, _toDisplayString(t('page_info', {current: store.pagination.page, total: totalPages})), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_351, [
            _createElementVNode("label", _hoisted_352, _toDisplayString(t('rows_per_page') || 'Rows per page'), 1 /* TEXT */),
            _createElementVNode("select", {
              id: "pageSizeSelect",
              class: "form-select form-select-sm w-auto",
              "aria-label": t('rows_per_page') || 'Rows per page',
              value: store.pagination.pageSize,
              onChange: $event => (setPageSize($event))
            }, [...(_cache[114] || (_cache[114] = [
              _createElementVNode("option", { value: "25" }, "25", -1 /* CACHED */),
              _createElementVNode("option", { value: "50" }, "50", -1 /* CACHED */),
              _createElementVNode("option", { value: "100" }, "100", -1 /* CACHED */),
              _createElementVNode("option", { value: "200" }, "200", -1 /* CACHED */)
            ]))], 40 /* PROPS, NEED_HYDRATION */, _hoisted_353)
          ])
        ])
      ]),
      _createCommentVNode(" Modals "),
      _createCommentVNode(" Editor Modal "),
      _createElementVNode("div", _hoisted_354, [
        _createElementVNode("div", _hoisted_355, [
          _createElementVNode("div", _hoisted_356, [
            _createElementVNode("div", _hoisted_357, [
              _createElementVNode("h2", _hoisted_358, _toDisplayString(t(editorTab.readOnly ? 'viewing' : 'editing', {name: editorTab.file?.name})), 1 /* TEXT */),
              _createElementVNode("ul", {
                class: "editor-tabs",
                "aria-label": t('editor_tabs'),
                "data-testid": "editor-tabs",
                onWheelPassive: $event => ($event.currentTarget.scrollLeft += $event.deltaY)
              }, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editorTabs, (tab) => {
                  return (_openBlock(), _createElementBlock("li", {
                    key: tab.file.path,
                    class: _normalizeClass(["editor-tab-item", {active: tab === editorTab, dirty: tab.dirty}]),
                    "data-testid": "editor-tab",
                    onAuxclick: _withModifiers($event => (closeTab(tab)), ["middle","prevent"]),
                    onMousedown: _withModifiers(() => {}, ["middle","prevent"])
                  }, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "editor-tab",
                      "aria-current": tab === editorTab ? 'true' : null,
                      title: tab.file.path,
                      onClick: $event => (showTab(tab))
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(getIcon(tab.file)),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createElementVNode("span", _hoisted_362, _toDisplayString(tab.file.name), 1 /* TEXT */),
                      (tabFolder(tab))
                        ? (_openBlock(), _createElementBlock("span", _hoisted_363, _toDisplayString(tabFolder(tab)), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (tab.dirty)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_364, "(" + _toDisplayString(t('unsaved_changes')) + ")", 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_361),
                    _createElementVNode("button", {
                      type: "button",
                      class: "editor-tab-close",
                      "aria-label": t('editor_tab_close', {name: tab.file.name}),
                      title: t(tab.dirty ? 'unsaved_changes' : 'close'),
                      onClick: $event => (closeTab(tab)),
                      "data-testid": "editor-tab-close"
                    }, [...(_cache[115] || (_cache[115] = [
                      _createElementVNode("i", {
                        class: "ri-close-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_365)
                  ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_360))
                }), 128 /* KEYED_FRAGMENT */))
              ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_359),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["editor-tab-add", {active: editorFiles.state.open}]),
                onClick: $event => (editorFiles.toggle()),
                "aria-expanded": editorFiles.state.open,
                "aria-controls": "editorFiles",
                "aria-label": t('editor_tab_add'),
                title: t('editor_tab_add'),
                "data-testid": "editor-tab-add"
              }, [...(_cache[116] || (_cache[116] = [
                _createElementVNode("i", {
                  class: "ri-add-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_366),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close ms-auto",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_367)
            ]),
            _createElementVNode("div", {
              class: "editor-toolbar",
              role: "toolbar",
              "aria-label": t('editor_tools'),
              "data-testid": "editor-toolbar"
            }, [
              (!editorTab.readOnly)
                ? (_openBlock(), _createElementBlock("div", _hoisted_369, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-sm btn-outline-secondary btn-icon-label",
                      onClick: $event => (editorTools.undo()),
                      disabled: editorTab.loading || !editorTools.canUndo,
                      "aria-label": t('editor_undo'),
                      title: t('editor_undo') + ' (' + shortcutModifier + '+Z)',
                      "data-testid": "editor-undo"
                    }, [...(_cache[117] || (_cache[117] = [
                      _createElementVNode("i", {
                        class: "ri-arrow-go-back-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_370),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-sm btn-outline-secondary btn-icon-label",
                      onClick: $event => (editorTools.redo()),
                      disabled: editorTab.loading || !editorTools.canRedo,
                      "aria-label": t('editor_redo'),
                      title: t('editor_redo') + ' (' + shortcutModifier + '+Shift+Z)',
                      "data-testid": "editor-redo"
                    }, [...(_cache[118] || (_cache[118] = [
                      _createElementVNode("i", {
                        class: "ri-arrow-go-forward-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_371)
                  ]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-sm btn-outline-secondary btn-icon-label",
                onClick: findInEditor,
                disabled: editorTab.loading,
                "aria-label": t('editor_search'),
                title: t('editor_search') + ' (' + shortcutModifier + '+F)',
                "data-testid": "editor-find"
              }, [...(_cache[119] || (_cache[119] = [
                _createElementVNode("i", {
                  class: "ri-search-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_372),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-sm btn-outline-secondary btn-icon-label d-none d-sm-inline-flex",
                onClick: $event => (editorTools.askLine()),
                disabled: editorTab.loading,
                title: t('editor_goto') + ' (' + shortcutModifier + '+L)',
                "data-testid": "editor-goto"
              }, [
                _cache[120] || (_cache[120] = _createElementVNode("i", {
                  class: "ri-hashtag",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('editor_goto')), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_373),
              _createElementVNode("div", {
                class: "btn-group",
                role: "group",
                "aria-label": t('editor_font_size')
              }, [
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-sm btn-outline-secondary btn-icon-label",
                  onClick: $event => (editorTools.zoom(-1)),
                  disabled: editorTab.loading || editorTools.view.size <= editorTools.sizes.min,
                  "aria-label": t('editor_font_smaller'),
                  title: t('editor_font_smaller'),
                  "data-testid": "editor-smaller"
                }, [...(_cache[121] || (_cache[121] = [
                  _createElementVNode("i", {
                    class: "ri-subtract-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_375),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-sm btn-outline-secondary tabular-nums d-none d-sm-block",
                  onClick: $event => (editorTools.zoom(0)),
                  disabled: editorTab.loading,
                  title: t('editor_font_reset'),
                  "aria-label": t('editor_font_size') + ': ' + editorTools.view.size + '. ' + t('editor_font_reset'),
                  "data-testid": "editor-size"
                }, _toDisplayString(editorTools.view.size), 9 /* TEXT, PROPS */, _hoisted_376),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-sm btn-outline-secondary btn-icon-label",
                  onClick: $event => (editorTools.zoom(1)),
                  disabled: editorTab.loading || editorTools.view.size >= editorTools.sizes.max,
                  "aria-label": t('editor_font_larger'),
                  title: t('editor_font_larger'),
                  "data-testid": "editor-larger"
                }, [...(_cache[122] || (_cache[122] = [
                  _createElementVNode("i", {
                    class: "ri-add-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_377)
              ], 8 /* PROPS */, _hoisted_374),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["btn btn-sm btn-outline-secondary btn-icon-label", {active: editorWrap}]),
                "aria-pressed": editorWrap,
                onClick: toggleEditorWrap,
                disabled: editorTab.loading,
                "aria-label": t('editor_wrap'),
                title: t('editor_wrap'),
                "data-testid": "editor-wrap"
              }, [...(_cache[123] || (_cache[123] = [
                _createElementVNode("i", {
                  class: "ri-text-wrap",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_378),
              _createElementVNode("div", _hoisted_379, [
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-sm btn-outline-secondary btn-icon-label dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "data-bs-auto-close": "outside",
                  "aria-expanded": "false",
                  disabled: editorTab.loading,
                  "aria-label": t('editor_view'),
                  "data-testid": "editor-view"
                }, [
                  _cache[124] || (_cache[124] = _createElementVNode("i", {
                    class: "ri-settings-3-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_381, _toDisplayString(t('editor_view')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_380),
                _createElementVNode("div", _hoisted_382, [
                  _createElementVNode("label", _hoisted_383, _toDisplayString(t('editor_language')), 1 /* TEXT */),
                  _createElementVNode("select", {
                    id: "editorLanguage",
                    class: "form-select form-select-sm mb-3",
                    value: editorTab.language,
                    onChange: $event => (editorTools.setLanguage($event.target.value))
                  }, [
                    _createElementVNode("option", _hoisted_385, _toDisplayString(t('editor_language_text')), 1 /* TEXT */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editorTools.languages, (name, mode) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: mode,
                        value: mode
                      }, _toDisplayString(name), 9 /* TEXT, PROPS */, _hoisted_386))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_384),
                  (!editorTab.readOnly)
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                        _createElementVNode("label", _hoisted_387, _toDisplayString(t('editor_indent')), 1 /* TEXT */),
                        _createElementVNode("select", {
                          id: "editorIndent",
                          class: "form-select form-select-sm mb-3",
                          value: editorTab.indent,
                          onChange: $event => (editorTools.setIndent($event.target.value))
                        }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(['2', '4', '8'], (count) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: count,
                              value: count
                            }, _toDisplayString(t('editor_indent_spaces', { count })), 9 /* TEXT, PROPS */, _hoisted_389))
                          }), 128 /* KEYED_FRAGMENT */)),
                          _createElementVNode("option", _hoisted_390, _toDisplayString(t('editor_indent_tab')), 1 /* TEXT */)
                        ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_388)
                      ], 64 /* STABLE_FRAGMENT */))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("div", _hoisted_391, [
                    _createElementVNode("input", {
                      class: "form-check-input",
                      type: "checkbox",
                      role: "switch",
                      id: "editorNumbers",
                      checked: editorTools.view.numbers,
                      onChange: $event => (editorTools.changeView('numbers', $event.target.checked))
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_392),
                    _createElementVNode("label", _hoisted_393, _toDisplayString(t('editor_line_numbers')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_394, [
                    _createElementVNode("input", {
                      class: "form-check-input",
                      type: "checkbox",
                      role: "switch",
                      id: "editorInvisibles",
                      checked: editorTools.view.invisibles,
                      onChange: $event => (editorTools.changeView('invisibles', $event.target.checked))
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_395),
                    _createElementVNode("label", _hoisted_396, _toDisplayString(t('editor_invisibles')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_397, [
                    _createElementVNode("input", {
                      class: "form-check-input",
                      type: "checkbox",
                      role: "switch",
                      id: "editorGuide",
                      checked: editorTools.view.guide,
                      onChange: $event => (editorTools.changeView('guide', $event.target.checked))
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_398),
                    _createElementVNode("label", _hoisted_399, _toDisplayString(t('editor_guide')), 1 /* TEXT */)
                  ])
                ])
              ])
            ], 8 /* PROPS */, _hoisted_368),
            (editorTab.encoding === 'binary')
              ? (_openBlock(), _createElementBlock("div", _hoisted_400, _toDisplayString(t('editor_binary')), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_401, [
              (editorFiles.state.open)
                ? (_openBlock(), _createElementBlock("section", {
                    key: 0,
                    id: "editorFiles",
                    class: "editor-files",
                    "aria-label": t('editor_tab_add'),
                    onKeydown: _withKeys(_withModifiers($event => (editorFiles.close()), ["stop","prevent"]), ["esc"]),
                    "data-testid": "editor-files"
                  }, [
                    _createElementVNode("div", _hoisted_403, [
                      _withDirectives(_createElementVNode("input", {
                        type: "search",
                        class: "form-control form-control-sm",
                        ref: (element) => { editorFiles.input = element },
                        "onUpdate:modelValue": $event => ((editorFiles.state.query) = $event),
                        onInput: $event => (editorFiles.search()),
                        onKeydown: _withKeys(_withModifiers($event => (editorFiles.load()), ["prevent"]), ["enter"]),
                        placeholder: t('editor_files_search'),
                        "aria-label": t('editor_files_search'),
                        autocomplete: "off",
                        "data-testid": "editor-files-search"
                      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_404), [
                        [_vModelText, editorFiles.state.query]
                      ]),
                      _createElementVNode("button", {
                        type: "button",
                        class: "editor-tab-close",
                        onClick: $event => (editorFiles.close()),
                        "aria-label": t('editor_files_close'),
                        title: t('editor_files_close'),
                        "data-testid": "editor-files-close"
                      }, [...(_cache[125] || (_cache[125] = [
                        _createElementVNode("i", {
                          class: "ri-close-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)
                      ]))], 8 /* PROPS */, _hoisted_405)
                    ]),
                    (!editorFiles.state.query.trim())
                      ? (_openBlock(), _createElementBlock("nav", {
                          key: 0,
                          class: "editor-files-path",
                          "aria-label": t('path')
                        }, [
                          _createElementVNode("button", {
                            type: "button",
                            onClick: $event => (editorFiles.goTo('')),
                            "aria-label": t('root_folder'),
                            title: t('root_folder'),
                            "data-testid": "editor-files-root"
                          }, [...(_cache[126] || (_cache[126] = [
                            _createElementVNode("i", {
                              class: "ri-hard-drive-2-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)
                          ]))], 8 /* PROPS */, _hoisted_407),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editorFiles.crumbs, (crumb) => {
                            return (_openBlock(), _createElementBlock(_Fragment, { key: crumb.path }, [
                              _cache[127] || (_cache[127] = _createElementVNode("span", { "aria-hidden": "true" }, "/", -1 /* CACHED */)),
                              _createElementVNode("button", {
                                type: "button",
                                "aria-current": crumb.path === editorFiles.state.path ? 'true' : null,
                                onClick: $event => (editorFiles.goTo(crumb.path))
                              }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_408)
                            ], 64 /* STABLE_FRAGMENT */))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 8 /* PROPS */, _hoisted_406))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("ul", {
                      class: "editor-files-list",
                      "aria-busy": editorFiles.state.loading
                    }, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(editorFiles.state.items, (item) => {
                        return (_openBlock(), _createElementBlock("li", { key: item.path }, [
                          _createElementVNode("button", {
                            type: "button",
                            class: _normalizeClass({active: item.path === editorTab.file?.path}),
                            title: item.path,
                            onClick: $event => (editorFiles.choose(item)),
                            "data-testid": "editor-files-item"
                          }, [
                            _createElementVNode("i", {
                              class: _normalizeClass(getIcon(item)),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */),
                            _createElementVNode("span", _hoisted_411, [
                              _createElementVNode("span", null, _toDisplayString(displayName(item)), 1 /* TEXT */),
                              (editorFiles.state.query.trim())
                                ? (_openBlock(), _createElementBlock("small", _hoisted_412, _toDisplayString(editorFiles.place(item)), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ]),
                            (item.type === 'dir')
                              ? (_openBlock(), _createElementBlock("i", _hoisted_413))
                              : _createCommentVNode("v-if", true)
                          ], 10 /* CLASS, PROPS */, _hoisted_410)
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ], 8 /* PROPS */, _hoisted_409),
                    _createElementVNode("p", _hoisted_414, _toDisplayString(editorFiles.state.error || (editorFiles.state.loading ? t('loading') : editorFiles.state.items.length === 0 ? t(editorFiles.state.query.trim() ? 'no_results' : 'editor_files_empty') : editorFiles.state.skipped.length > 0 ? t('search_skipped', {places: editorFiles.state.skipped.join(', ')}) : '')), 1 /* TEXT */)
                  ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_402))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_415, [
                (editorTab.loading)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_416, [
                      _cache[128] || (_cache[128] = _createElementVNode("span", {
                        class: "spinner-border spinner-border-sm",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createElementVNode("span", _hoisted_417, _toDisplayString(t('editor_loading') || 'Loading editor…'), 1 /* TEXT */)
                    ]))
                  : _createCommentVNode("v-if", true),
                _cache[129] || (_cache[129] = _createElementVNode("div", {
                  id: "aceEditor",
                  class: "h-100 w-100"
                }, null, -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_418, _toDisplayString(editorTab.status), 1 /* TEXT */)
              ])
            ]),
            _createElementVNode("div", _hoisted_419, [
              (editorTab.status && !editorTab.dirty)
                ? (_openBlock(), _createElementBlock("span", _hoisted_420, _toDisplayString(editorTab.status), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (editorTab.readOnly)
                ? (_openBlock(), _createElementBlock("span", _hoisted_421, _toDisplayString(t('viewing', {name: editorTab.file?.name})), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (!editorTab.readOnly)
                ? (_openBlock(), _createElementBlock("span", _hoisted_422, _toDisplayString(t('editor_keyboard_hint', { modifier: shortcutModifier })), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (!['UTF-8', 'binary'].includes(editorTab.encoding))
                ? (_openBlock(), _createElementBlock("span", {
                    key: 3,
                    class: "small text-muted",
                    title: t('editor_encoding'),
                    "data-testid": "editor-encoding"
                  }, _toDisplayString(editorTab.encoding), 9 /* TEXT, PROPS */, _hoisted_423))
                : _createCommentVNode("v-if", true),
              (editorTools.selected)
                ? (_openBlock(), _createElementBlock("span", _hoisted_424, _toDisplayString(t('editor_selected', { count: editorTools.selected })), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-sm btn-link text-reset text-decoration-none tabular-nums",
                onClick: $event => (editorTools.askLine()),
                disabled: editorTab.loading,
                title: t('editor_goto') + ' (' + shortcutModifier + '+L)',
                "data-testid": "editor-position"
              }, _toDisplayString(t('editor_position', { line: editorTools.line, column: editorTools.column })), 9 /* TEXT, PROPS */, _hoisted_425),
              (!editorTab.readOnly)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 5,
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    disabled: editorTab.loading || !editorTab.dirty,
                    onClick: saveFile
                  }, _toDisplayString(t('save')), 9 /* TEXT, PROPS */, _hoisted_426))
                : _createCommentVNode("v-if", true)
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Diff Modal "),
      _createElementVNode("div", _hoisted_427, [
        _createElementVNode("div", _hoisted_428, [
          _createElementVNode("div", _hoisted_429, [
            _createElementVNode("div", _hoisted_430, [
              _createElementVNode("h2", _hoisted_431, _toDisplayString(diffNames.title), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_432)
            ]),
            _createElementVNode("div", _hoisted_433, [
              _createElementVNode("div", _hoisted_434, [
                _createElementVNode("div", _hoisted_435, [
                  _cache[130] || (_cache[130] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.left), 1 /* TEXT */)
                ]),
                _createElementVNode("div", _hoisted_436, [
                  _cache[131] || (_cache[131] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.right), 1 /* TEXT */)
                ])
              ]),
              (diffNames.identical)
                ? (_openBlock(), _createElementBlock("p", _hoisted_437, _toDisplayString(t('diff_identical')), 1 /* TEXT */))
                : (diffNames.newlineOnly)
                  ? (_openBlock(), _createElementBlock("p", _hoisted_438, _toDisplayString(t('diff_newline_only')), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true),
              _cache[132] || (_cache[132] = _createElementVNode("div", { id: "diffViewer" }, null, -1 /* CACHED */))
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Preview Modal "),
      _createElementVNode("div", _hoisted_439, [
        _createElementVNode("div", _hoisted_440, [
          _createElementVNode("div", _hoisted_441, [
            _createElementVNode("div", _hoisted_442, [
              _createElementVNode("h2", _hoisted_443, _toDisplayString(previewState.filename), 1 /* TEXT */),
              (previewState.position)
                ? (_openBlock(), _createElementBlock("span", _hoisted_444, _toDisplayString(previewState.position), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _createElementVNode("span", _hoisted_445, _toDisplayString(previewState.filename ? [previewState.filename, previewState.position].filter(Boolean).join(', ') : ''), 1 /* TEXT */),
              (previewState.download)
                ? (_openBlock(), _createElementBlock("a", {
                    key: 1,
                    href: previewState.download,
                    download: "",
                    class: "btn btn-sm btn-outline-light btn-icon-label ms-auto",
                    "data-testid": "preview-download",
                    "aria-label": t('download'),
                    title: t('download')
                  }, [...(_cache[133] || (_cache[133] = [
                    _createElementVNode("i", {
                      class: "ri-download-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_446))
                : _createCommentVNode("v-if", true),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("a", {
                    key: 2,
                    href: previewState.src,
                    target: "_blank",
                    rel: "noopener",
                    class: "btn btn-sm btn-outline-light touch-only ms-2"
                  }, _toDisplayString(t('open_pdf')), 9 /* TEXT, PROPS */, _hoisted_447))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close btn-close-white ms-2",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_448)
            ]),
            _createElementVNode("div", {
              class: _normalizeClass(["modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body", { 'preview-stage': previewState.list.length > 1 }])
            }, [
              _createCommentVNode(" Image "),
              (previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_449, [
                    _cache[134] || (_cache[134] = _createElementVNode("i", {
                      class: "ri-image-line fs-1 d-block mb-3",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("p", _hoisted_450, _toDisplayString(t('preview_failed')), 1 /* TEXT */),
                    (previewState.download)
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          href: previewState.download,
                          download: "",
                          class: "btn btn-outline-light"
                        }, _toDisplayString(t('download')), 9 /* TEXT, PROPS */, _hoisted_451))
                      : _createCommentVNode("v-if", true)
                  ]))
                : (previewState.type === 'image')
                  ? (_openBlock(), _createElementBlock("img", {
                      key: 1,
                      src: previewState.src,
                      class: "img-fluid rounded max-h-90vh",
                      alt: previewState.filename,
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_452))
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
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_453))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Audio "),
              (previewState.type === 'audio' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_454, [
                    _cache[135] || (_cache[135] = _createElementVNode("i", { class: "ri-music-2-line fs-1 text-white-50 d-block mb-3" }, null, -1 /* CACHED */)),
                    _createElementVNode("audio", {
                      src: previewState.src,
                      controls: "",
                      autoplay: "",
                      class: "w-100",
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_455)
                  ]))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" PDF "),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("iframe", {
                    key: 4,
                    src: previewState.src,
                    title: previewState.filename,
                    class: "w-100 preview-pdf-frame"
                  }, null, 8 /* PROPS */, _hoisted_456))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Controls "),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 5,
                    class: "btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle",
                    onClick: _withModifiers(prevPreview, ["stop"]),
                    "aria-disabled": previewState.index <= 0,
                    "aria-label": t('prev') || 'Previous'
                  }, [...(_cache[136] || (_cache[136] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-left-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_457))
                : _createCommentVNode("v-if", true),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 6,
                    class: "btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle",
                    onClick: _withModifiers(nextPreview, ["stop"]),
                    "aria-disabled": previewState.index >= previewState.list.length - 1,
                    "aria-label": t('next') || 'Next'
                  }, [...(_cache[137] || (_cache[137] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-right-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_458))
                : _createCommentVNode("v-if", true)
            ], 2 /* CLASS */)
          ])
        ])
      ]),
      _createCommentVNode(" Properties Modal "),
      _createElementVNode("div", _hoisted_459, [
        _createElementVNode("div", _hoisted_460, [
          _createElementVNode("div", _hoisted_461, [
            _createElementVNode("div", _hoisted_462, [
              _createElementVNode("h2", _hoisted_463, _toDisplayString(t('properties')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_464)
            ]),
            propFile
              ? (_openBlock(), _createElementBlock("div", _hoisted_465, [
                  _createElementVNode("div", _hoisted_466, [
                    _createElementVNode("i", {
                      class: _normalizeClass([getIcon(propFile), "icon-large"])
                    }, null, 2 /* CLASS */),
                    _createElementVNode("h3", _hoisted_467, _toDisplayString(displayName(propFile)), 1 /* TEXT */)
                  ]),
                  _createElementVNode("section", _hoisted_468, [
                    _createElementVNode("h3", _hoisted_469, _toDisplayString(t('properties_metadata')), 1 /* TEXT */),
                    _createElementVNode("table", _hoisted_470, [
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
                              ? (_openBlock(), _createElementBlock("span", _hoisted_471, " (" + _toDisplayString(t('size_without_folders')) + ")", 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (propFile.type === 'dir')
                              ? (_openBlock(), _createElementBlock("button", {
                                  key: 1,
                                  class: "btn btn-link btn-sm p-0 ms-2 text-decoration-none",
                                  onClick: calcDirSize
                                }, [
                                  _cache[138] || (_cache[138] = _createElementVNode("i", {
                                    class: "ri-calculator-line",
                                    "aria-hidden": "true"
                                  }, null, -1 /* CACHED */)),
                                  _createTextVNode(" " + _toDisplayString(t('calculate')), 1 /* TEXT */)
                                ], 8 /* PROPS */, _hoisted_472))
                              : _createCommentVNode("v-if", true)
                          ])
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('type')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.mime || '' }, _toDisplayString(friendlyTypeLabel(propFile)), 9 /* TEXT, PROPS */, _hoisted_473)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('date')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(formatDateExact(propFile.mtime)), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('perms')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.perms || '' }, _toDisplayString(friendlyPermissions(propFile.perms)), 9 /* TEXT, PROPS */, _hoisted_474)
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
                    ? (_openBlock(), _createElementBlock("details", _hoisted_475, [
                        _createElementVNode("summary", _hoisted_476, [
                          _cache[139] || (_cache[139] = _createElementVNode("i", {
                            class: "ri-shield-keyhole-line text-warning-emphasis fs-5",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(t('properties_ownership_actions')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_477, _toDisplayString(t('properties_ownership_desc')), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_478, [
                          _createElementVNode("div", _hoisted_479, [
                            _createElementVNode("label", _hoisted_480, _toDisplayString(t('owner')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propOwner",
                              name: "owner",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.owner) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_481), [
                              [_vModelText, propFile.owner]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_482, [
                            _createElementVNode("label", _hoisted_483, _toDisplayString(t('group')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propGroup",
                              name: "group",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.group) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_484), [
                              [_vModelText, propFile.group]
                            ])
                          ])
                        ]),
                        _createElementVNode("div", _hoisted_485, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "propRecursive",
                            "onUpdate:modelValue": $event => ((propFile.recursive) = $event)
                          }, null, 8 /* PROPS */, _hoisted_486), [
                            [_vModelCheckbox, propFile.recursive]
                          ]),
                          _createElementVNode("label", _hoisted_487, _toDisplayString(t('apply_recursively')), 1 /* TEXT */)
                        ]),
                        (propFile.recursive)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_488, _toDisplayString(t('recursive_owner_warning')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_489, [
                          _createElementVNode("div", _hoisted_490, _toDisplayString(propertiesTargetSummary), 1 /* TEXT */),
                          _createElementVNode("button", {
                            class: "btn btn-warning btn-sm",
                            type: "button",
                            onClick: saveChown
                          }, [
                            _cache[140] || (_cache[140] = _createElementVNode("i", {
                              class: "ri-shield-check-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('apply_owner_group')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_491)
                        ])
                      ]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      _createCommentVNode(" WebDAV Modal "),
      _createElementVNode("div", _hoisted_492, [
        _createElementVNode("div", _hoisted_493, [
          _createElementVNode("div", _hoisted_494, [
            _createElementVNode("div", _hoisted_495, [
              _createElementVNode("h2", _hoisted_496, _toDisplayString(t('webdav_connect')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_497)
            ]),
            _createElementVNode("div", _hoisted_498, [
              _createElementVNode("p", _hoisted_499, _toDisplayString(t('webdav_help')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_500, [
                _createElementVNode("label", _hoisted_501, _toDisplayString(t('webdav_url')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_502, [
                  _createElementVNode("input", {
                    type: "text",
                    class: "form-control",
                    value: webDavUrl,
                    readonly: "",
                    id: "webdav_url_input"
                  }, null, 8 /* PROPS */, _hoisted_503),
                  _createElementVNode("button", {
                    class: "btn btn-outline-secondary",
                    onClick: copyWebDavUrl
                  }, [
                    _cache[141] || (_cache[141] = _createElementVNode("i", {
                      class: "ri-file-copy-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('webdav_copy_url')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_504)
                ])
              ]),
              _createElementVNode("div", _hoisted_505, [
                _createElementVNode("div", _hoisted_506, [
                  _createElementVNode("div", _hoisted_507, [
                    _createElementVNode("div", _hoisted_508, [
                      _cache[142] || (_cache[142] = _createElementVNode("i", {
                        class: "ri-windows-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_windows_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_509, _toDisplayString(t('webdav_windows_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_510, [
                  _createElementVNode("div", _hoisted_511, [
                    _createElementVNode("div", _hoisted_512, [
                      _cache[143] || (_cache[143] = _createElementVNode("i", {
                        class: "ri-apple-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_macos_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_513, _toDisplayString(t('webdav_macos_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_514, [
                  _createElementVNode("div", _hoisted_515, [
                    _createElementVNode("div", _hoisted_516, [
                      _cache[144] || (_cache[144] = _createElementVNode("i", {
                        class: "ri-terminal-box-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_linux_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_517, _toDisplayString(t('webdav_linux_hint')), 1 /* TEXT */)
                  ])
                ])
              ]),
              _createElementVNode("div", _hoisted_518, [
                _cache[145] || (_cache[145] = _createElementVNode("i", {
                  class: "ri-key-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_credentials_note', {username: username})), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_519, [
                _cache[146] || (_cache[146] = _createElementVNode("i", {
                  class: "ri-shield-check-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_https_note')), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_520, [
                _cache[147] || (_cache[147] = _createElementVNode("i", {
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
      (dialogComponents.receiveModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.receiveModal), {
            key: 7,
            ref: "receiveModal",
            onUpload: uploadReceived
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["onUpload"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.transferModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.transferModal), {
            key: 8,
            ref: "transferModal"
          }, null, 512 /* NEED_PATCH */))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Mobile action sheet "),
      mobileActionsOpen
        ? (_openBlock(), _createElementBlock("div", {
            key: 9,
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
              _createElementVNode("div", _hoisted_523, [
                _createElementVNode("h2", _hoisted_524, [
                  _createTextVNode(_toDisplayString(t('more_actions')), 1 /* TEXT */),
                  (store.selectedItems.length)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_525, _toDisplayString(targetSummary()), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeMobileActions,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_526)
              ]),
              _createElementVNode("div", _hoisted_527, [
                (store.undoOffer)
                  ? (_openBlock(), _createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "btn btn-outline-secondary btn-icon-label w-100 mb-3",
                      onClick: $event => {closeMobileActions(); undoLast()},
                      "data-testid": "mobile-undo"
                    }, [
                      _cache[148] || (_cache[148] = _createElementVNode("i", {
                        class: "ri-arrow-go-back-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createElementVNode("span", _hoisted_529, _toDisplayString(t('undo')) + ": " + _toDisplayString(store.undoOffer.message), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_528))
                  : _createCommentVNode("v-if", true),
                (!store.isTrashMode)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                      _createElementVNode("div", _hoisted_530, [
                        (can('download'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('download'))
                            }, [
                              _cache[149] || (_cache[149] = _createElementVNode("i", {
                                class: "ri-download-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('download')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_531))
                          : _createCommentVNode("v-if", true),
                        (can('edit'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('edit')),
                              "data-testid": "mobile-edit"
                            }, [
                              _cache[150] || (_cache[150] = _createElementVNode("i", {
                                class: "ri-file-edit-line act-ic act-ic--purple",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_532))
                          : _createCommentVNode("v-if", true),
                        (can('share'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 2,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('share'))
                            }, [
                              _cache[151] || (_cache[151] = _createElementVNode("i", {
                                class: "ri-share-line act-ic act-ic--teal",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_533))
                          : _createCommentVNode("v-if", true),
                        (can('rename'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 3,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('rename'))
                            }, [
                              _cache[152] || (_cache[152] = _createElementVNode("i", {
                                class: "ri-edit-line act-ic act-ic--orange",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('rename')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_534))
                          : _createCommentVNode("v-if", true),
                        (can('delete'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 4,
                              type: "button",
                              class: "btn btn-outline-danger btn-sm btn-icon-label",
                              onClick: $event => (run('delete'))
                            }, [
                              _cache[153] || (_cache[153] = _createElementVNode("i", {
                                class: "ri-delete-bin-line",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('delete')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_535))
                          : _createCommentVNode("v-if", true),
                        (can('new-folder'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 5,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('new-folder'))
                            }, [
                              _cache[154] || (_cache[154] = _createElementVNode("i", {
                                class: "ri-folder-add-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_536))
                          : _createCommentVNode("v-if", true),
                        (can('new-file'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 6,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('new-file'))
                            }, [
                              _cache[155] || (_cache[155] = _createElementVNode("i", {
                                class: "ri-file-add-line act-ic act-ic--purple",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_text_file')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_537))
                          : _createCommentVNode("v-if", true),
                        (can('paste'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 7,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('paste'))
                            }, [
                              _cache[156] || (_cache[156] = _createElementVNode("i", {
                                class: "ri-clipboard-line act-ic act-ic--green",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('paste')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_538))
                          : _createCommentVNode("v-if", true)
                      ]),
                      (store.selectedItems.length === 1 && store.selectedItems[0].type === 'dir' && store.selectedItems[0].path)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_539, [
                            _createElementVNode("div", _hoisted_540, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                    ? (_openBlock(), _createElementBlock("i", _hoisted_543))
                                    : _createCommentVNode("v-if", true)
                                ], 10 /* CLASS, PROPS */, _hoisted_542))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_541)
                          ]))
                        : _createCommentVNode("v-if", true),
                      (store.selectedItems.length === 0)
                        ? (_openBlock(), _createElementBlock("p", _hoisted_544, _toDisplayString(t(touchOnly ? 'touch_select_hint' : 'mobile_actions_select_hint')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (['properties', 'perms', 'leave-share', 'diff', 'history'].some(can))
                        ? (_openBlock(), _createElementBlock("details", _hoisted_545, [
                            _createElementVNode("summary", null, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_546, [
                              (can('properties'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('properties'))
                                  }, [
                                    _cache[157] || (_cache[157] = _createElementVNode("i", {
                                      class: "ri-information-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_547))
                                : _createCommentVNode("v-if", true),
                              (can('leave-share'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('leave-share'))
                                  }, [
                                    _cache[158] || (_cache[158] = _createElementVNode("i", {
                                      class: "ri-link-unlink",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('folder_share_leave')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_548))
                                : _createCommentVNode("v-if", true),
                              (can('perms'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 2,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('perms'))
                                  }, [
                                    _cache[159] || (_cache[159] = _createElementVNode("i", {
                                      class: "ri-lock-2-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('perms')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_549))
                                : _createCommentVNode("v-if", true),
                              (can('diff'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 3,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('diff'))
                                  }, [
                                    _cache[160] || (_cache[160] = _createElementVNode("i", {
                                      class: "ri-git-merge-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_550))
                                : _createCommentVNode("v-if", true),
                              (can('history'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 4,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('history'))
                                  }, [
                                    _cache[161] || (_cache[161] = _createElementVNode("i", {
                                      class: "ri-history-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('version_history')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_551))
                                : _createCommentVNode("v-if", true)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true),
                      (can('archive') || can('extract'))
                        ? (_openBlock(), _createElementBlock("details", _hoisted_552, [
                            _createElementVNode("summary", null, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */),
                            _createElementVNode("div", _hoisted_553, [
                              (can('archive'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('archive'))
                                  }, [
                                    _cache[162] || (_cache[162] = _createElementVNode("i", {
                                      class: "ri-file-zip-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('archive')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_554))
                                : _createCommentVNode("v-if", true),
                              (can('extract'))
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    onClick: $event => (run('extract'))
                                  }, [
                                    _cache[163] || (_cache[163] = _createElementVNode("i", {
                                      class: "ri-folder-zip-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('extract')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_555))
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
                  _createElementVNode("div", _hoisted_557, [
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
                        ? (_openBlock(), _createElementBlock("i", _hoisted_559))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_558),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      "aria-pressed": store.viewMode === 'grid' ? 'true' : 'false',
                      onClick: $event => (store.toggleViewMode('grid'))
                    }, [
                      _cache[164] || (_cache[164] = _createElementVNode("i", {
                        class: "ri-grid-fill",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('grid_view') || 'Grid view'), 1 /* TEXT */),
                      (store.viewMode === 'grid')
                        ? (_openBlock(), _createElementBlock("i", _hoisted_561))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_560),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      "aria-pressed": store.viewMode === 'list' ? 'true' : 'false',
                      onClick: $event => (store.toggleViewMode('list'))
                    }, [
                      _cache[165] || (_cache[165] = _createElementVNode("i", {
                        class: "ri-list-check",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('list_view') || 'List view'), 1 /* TEXT */),
                      (store.viewMode === 'list')
                        ? (_openBlock(), _createElementBlock("i", _hoisted_563))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_562)
                  ])
                ], 8 /* PROPS */, _hoisted_556)
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_522)
          ], 8 /* PROPS */, _hoisted_521))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Context Menu "),
      (contextMenu.visible)
        ? (_openBlock(), _createElementBlock("div", {
            key: 10,
            class: "dropdown-menu show context-menu",
            role: "menu",
            tabindex: "-1",
            "aria-label": t('more_actions') + ': ' + (contextMenu.file ? targetSummary() : displayPath(store.cwd)),
            onContextmenu: _withModifiers(() => {}, ["prevent"])
          }, [
            (!contextMenu.file)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _createElementVNode("div", _hoisted_565, _toDisplayString(breadcrumbs[breadcrumbs.length - 1]?.name || t('root_folder')), 1 /* TEXT */),
                  (can('new-folder'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: $event => (run('new-folder'))
                      }, [
                        _cache[166] || (_cache[166] = _createElementVNode("i", {
                          class: "ri-folder-add-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_566))
                    : _createCommentVNode("v-if", true),
                  (can('new-file'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: $event => (run('new-file'))
                      }, [
                        _cache[167] || (_cache[167] = _createElementVNode("i", {
                          class: "ri-file-add-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('new_text_file')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_567))
                    : _createCommentVNode("v-if", true),
                  (can('upload'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: $event => (run('upload'))
                      }, [
                        _cache[168] || (_cache[168] = _createElementVNode("i", {
                          class: "ri-upload-cloud-2-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('upload')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_568))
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
                        _cache[169] || (_cache[169] = _createElementVNode("i", {
                          class: "ri-clipboard-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_570, _toDisplayString(t('paste')), 1 /* TEXT */),
                        _createElementVNode("kbd", _hoisted_571, _toDisplayString(shortcutModifier) + "+V", 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_569))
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
                        _cache[170] || (_cache[170] = _createElementVNode("i", {
                          class: "ri-check-double-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_573, _toDisplayString(t('select_all')), 1 /* TEXT */),
                        _createElementVNode("kbd", _hoisted_574, _toDisplayString(shortcutModifier) + "+A", 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_572))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    type: "button",
                    role: "menuitem",
                    tabindex: "-1",
                    class: "dropdown-item d-flex align-items-center",
                    onClick: $event => {hideContextMenu(); reload()}
                  }, [
                    _cache[171] || (_cache[171] = _createElementVNode("i", {
                      class: "ri-refresh-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('refresh')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_575)
                ], 64 /* STABLE_FRAGMENT */))
              : (!store.isTrashMode)
                ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                    _createElementVNode("div", _hoisted_576, _toDisplayString(store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary()), 1 /* TEXT */),
                    (can('open'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('open'))
                        }, [
                          _cache[172] || (_cache[172] = _createElementVNode("i", {
                            class: "ri-folder-open-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_578, _toDisplayString(t('open') || 'Open'), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_579, _toDisplayString(t('key_enter')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_577))
                      : _createCommentVNode("v-if", true),
                    (contextMenu.touch && !store.selectionMode)
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: startSelecting,
                          "data-testid": "context-select"
                        }, [
                          _cache[173] || (_cache[173] = _createElementVNode("i", {
                            class: "ri-checkbox-multiple-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('select_multiple')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_580))
                      : _createCommentVNode("v-if", true),
                    (can('show-in-folder'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 2,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('show-in-folder'))
                        }, [
                          _cache[174] || (_cache[174] = _createElementVNode("i", {
                            class: "ri-folder-open-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('show_in_folder')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_581))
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
                          _cache[175] || (_cache[175] = _createElementVNode("i", {
                            class: "ri-file-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_583, _toDisplayString(t('edit') || 'Edit'), 1 /* TEXT */),
                          _cache[176] || (_cache[176] = _createElementVNode("kbd", { class: "ms-3" }, "E", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_582))
                      : _createCommentVNode("v-if", true),
                    (can('download'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 4,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('download'))
                        }, [
                          _cache[177] || (_cache[177] = _createElementVNode("i", {
                            class: "ri-download-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('download')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_584))
                      : _createCommentVNode("v-if", true),
                    (can('share'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 5,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('share'))
                        }, [
                          _cache[178] || (_cache[178] = _createElementVNode("i", {
                            class: "ri-share-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('share_title') || 'Share'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_585))
                      : _createCommentVNode("v-if", true),
                    _cache[193] || (_cache[193] = _createElementVNode("div", {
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
                          _cache[179] || (_cache[179] = _createElementVNode("i", {
                            class: "ri-file-copy-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_587, _toDisplayString(t('copy')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_588, _toDisplayString(shortcutModifier) + "+C", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_586))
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
                          _cache[180] || (_cache[180] = _createElementVNode("i", {
                            class: "ri-scissors-cut-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_590, _toDisplayString(t('cut')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_591, _toDisplayString(shortcutModifier) + "+X", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_589))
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
                          _cache[181] || (_cache[181] = _createElementVNode("i", {
                            class: "ri-clipboard-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_593, _toDisplayString(t('paste')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_594, _toDisplayString(shortcutModifier) + "+V", 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_592))
                      : _createCommentVNode("v-if", true),
                    _cache[194] || (_cache[194] = _createElementVNode("div", {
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
                          _cache[182] || (_cache[182] = _createElementVNode("i", {
                            class: "ri-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_596, _toDisplayString(t('rename')), 1 /* TEXT */),
                          _cache[183] || (_cache[183] = _createElementVNode("kbd", { class: "ms-3" }, "F2", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_595))
                      : _createCommentVNode("v-if", true),
                    (can('archive'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 10,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('archive'))
                        }, [
                          _cache[184] || (_cache[184] = _createElementVNode("i", {
                            class: "ri-file-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('archive')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_597))
                      : _createCommentVNode("v-if", true),
                    (can('extract'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 11,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('extract'))
                        }, [
                          _cache[185] || (_cache[185] = _createElementVNode("i", {
                            class: "ri-folder-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('extract')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_598))
                      : _createCommentVNode("v-if", true),
                    (can('diff'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 12,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('diff'))
                        }, [
                          _cache[186] || (_cache[186] = _createElementVNode("i", {
                            class: "ri-git-merge-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('compare')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_599))
                      : _createCommentVNode("v-if", true),
                    (can('leave-share'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 13,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('leave-share')),
                          "data-testid": "context-leave-share"
                        }, [
                          _cache[187] || (_cache[187] = _createElementVNode("i", {
                            class: "ri-link-unlink me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('folder_share_leave')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_600))
                      : _createCommentVNode("v-if", true),
                    (can('perms'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 14,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('perms'))
                        }, [
                          _cache[188] || (_cache[188] = _createElementVNode("i", {
                            class: "ri-lock-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('perms')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_601))
                      : _createCommentVNode("v-if", true),
                    (can('properties'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 15,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('properties'))
                        }, [
                          _cache[189] || (_cache[189] = _createElementVNode("i", {
                            class: "ri-information-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_602))
                      : _createCommentVNode("v-if", true),
                    (can('history'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 16,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('history'))
                        }, [
                          _cache[190] || (_cache[190] = _createElementVNode("i", {
                            class: "ri-history-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('version_history') || 'Version History'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_603))
                      : _createCommentVNode("v-if", true),
                    (contextMenu.file && contextMenu.file.type === 'dir' && contextMenu.file.path)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 17 }, [
                          _cache[191] || (_cache[191] = _createElementVNode("div", {
                            class: "dropdown-divider",
                            role: "separator"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("div", _hoisted_604, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                  ? (_openBlock(), _createElementBlock("i", _hoisted_607))
                                  : _createCommentVNode("v-if", true)
                              ], 10 /* CLASS, PROPS */, _hoisted_606))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_605)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true),
                    _cache[195] || (_cache[195] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('delete'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 18,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center text-danger",
                          onClick: $event => (run('delete'))
                        }, [
                          _cache[192] || (_cache[192] = _createElementVNode("i", {
                            class: "ri-delete-bin-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_609, _toDisplayString(t('delete')), 1 /* TEXT */),
                          _createElementVNode("kbd", _hoisted_610, _toDisplayString(t('key_delete')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_608))
                      : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */))
                : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                    _createElementVNode("div", _hoisted_611, _toDisplayString(store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary()), 1 /* TEXT */),
                    (can('restore'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 0,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center text-success",
                          onClick: $event => (run('restore'))
                        }, [
                          _cache[196] || (_cache[196] = _createElementVNode("i", {
                            class: "ri-restart-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_612))
                      : _createCommentVNode("v-if", true),
                    (can('properties'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center",
                          onClick: $event => (run('properties'))
                        }, [
                          _cache[197] || (_cache[197] = _createElementVNode("i", {
                            class: "ri-information-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_613))
                      : _createCommentVNode("v-if", true),
                    _cache[199] || (_cache[199] = _createElementVNode("div", {
                      class: "dropdown-divider",
                      role: "separator"
                    }, null, -1 /* CACHED */)),
                    (can('delete-permanent'))
                      ? (_openBlock(), _createElementBlock("button", {
                          key: 2,
                          type: "button",
                          role: "menuitem",
                          tabindex: "-1",
                          class: "dropdown-item d-flex align-items-center text-danger",
                          onClick: $event => (run('delete-permanent'))
                        }, [
                          _cache[198] || (_cache[198] = _createElementVNode("i", {
                            class: "ri-delete-bin-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(_toDisplayString(t('delete_perm') || 'Delete Permanently'), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_614))
                      : _createCommentVNode("v-if", true)
                  ], 64 /* STABLE_FRAGMENT */))
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_564))
        : _createCommentVNode("v-if", true)
    ], 64 /* STABLE_FRAGMENT */))
  }
}
})(Vue);
