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
  class: "d-flex align-items-center text-white me-3 desktop-path",
  "data-testid": "current-path"
}
const _hoisted_11 = { class: "me-2 text-white-50" }
const _hoisted_12 = {
  "aria-label": "breadcrumb",
  class: "path-breadcrumb"
}
const _hoisted_13 = { class: "breadcrumb mb-0" }
const _hoisted_14 = { class: "breadcrumb-item" }
const _hoisted_15 = ["onClick", "aria-label", "title"]
const _hoisted_16 = ["aria-current", "onClick"]
const _hoisted_17 = {
  key: 0,
  class: "me-3 navbar-search"
}
const _hoisted_18 = { class: "input-group input-group-sm" }
const _hoisted_19 = ["placeholder", "aria-label", "onUpdate:modelValue", "onInput", "onKeyup"]
const _hoisted_20 = ["onClick", "aria-label", "title"]
const _hoisted_21 = ["onClick", "aria-label"]
const _hoisted_22 = { class: "d-flex align-items-center gap-2 navbar-nav-tools" }
const _hoisted_23 = ["onClick", "disabled", "aria-label", "title"]
const _hoisted_24 = { class: "d-none d-lg-inline" }
const _hoisted_25 = ["onClick", "aria-label", "title"]
const _hoisted_26 = ["onClick", "aria-label", "title"]
const _hoisted_27 = ["onClick", "aria-label", "title"]
const _hoisted_28 = ["aria-label"]
const _hoisted_29 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_30 = ["onClick", "aria-label", "aria-pressed"]
const _hoisted_31 = { class: "dropdown" }
const _hoisted_32 = ["aria-label"]
const _hoisted_33 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_34 = ["href", "onClick"]
const _hoisted_35 = { key: 0 }
const _hoisted_36 = ["href"]
const _hoisted_37 = ["onClick"]
const _hoisted_38 = ["onClick"]
const _hoisted_39 = { class: "flex-grow-1" }
const _hoisted_40 = { class: "dropdown-header" }
const _hoisted_41 = ["onClick"]
const _hoisted_42 = ["onClick"]
const _hoisted_43 = ["onClick"]
const _hoisted_44 = { key: 1 }
const _hoisted_45 = ["onClick"]
const _hoisted_46 = ["onClick"]
const _hoisted_47 = {
  id: "mobileBreadcrumbPanel",
  class: "mobile-breadcrumb-panel d-lg-none border-bottom bg-body px-3 py-2"
}
const _hoisted_48 = ["aria-label"]
const _hoisted_49 = { class: "breadcrumb mb-0 flex-wrap" }
const _hoisted_50 = { class: "breadcrumb-item" }
const _hoisted_51 = ["onClick"]
const _hoisted_52 = ["aria-current", "onClick"]
const _hoisted_53 = ["onMousedown"]
const _hoisted_54 = ["aria-label"]
const _hoisted_55 = { class: "command-palette-search input-group input-group-lg" }
const _hoisted_56 = ["onUpdate:modelValue", "placeholder", "aria-label", "aria-activedescendant", "onKeydown"]
const _hoisted_57 = ["onClick", "aria-label"]
const _hoisted_58 = {
  id: "commandPaletteList",
  class: "command-palette-list py-1",
  role: "listbox"
}
const _hoisted_59 = ["id", "aria-selected", "disabled", "onMouseenter", "onClick"]
const _hoisted_60 = { class: "command-palette-icon" }
const _hoisted_61 = { class: "flex-grow-1" }
const _hoisted_62 = { class: "d-block fw-semibold" }
const _hoisted_63 = {
  key: 0,
  class: "d-block small text-muted"
}
const _hoisted_64 = {
  key: 0,
  class: "command-palette-shortcut"
}
const _hoisted_65 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_66 = {
  key: 0,
  class: "command-palette-footnote small text-muted border-top px-3 py-2"
}
const _hoisted_67 = { class: "bg-body-tertiary border-bottom p-2 d-flex gap-1 gap-md-2 align-items-center flex-wrap app-toolbar" }
const _hoisted_68 = ["onClick", "disabled", "title"]
const _hoisted_69 = { class: "d-none d-md-inline" }
const _hoisted_70 = ["onClick", "disabled", "title"]
const _hoisted_71 = ["onClick", "aria-pressed", "title"]
const _hoisted_72 = { class: "d-none d-md-inline" }
const _hoisted_73 = ["onClick", "disabled", "title"]
const _hoisted_74 = { class: "d-none d-md-inline" }
const _hoisted_75 = {
  key: 0,
  class: "badge bg-success"
}
const _hoisted_76 = { class: "dropdown" }
const _hoisted_77 = ["aria-label", "title"]
const _hoisted_78 = { class: "d-none d-xl-inline" }
const _hoisted_79 = { class: "dropdown-menu shadow" }
const _hoisted_80 = ["aria-current", "onClick"]
const _hoisted_81 = { class: "flex-grow-1" }
const _hoisted_82 = {
  key: 1,
  class: "visually-hidden"
}
const _hoisted_83 = ["onClick", "aria-pressed", "title"]
const _hoisted_84 = { class: "d-none d-xl-inline" }
const _hoisted_85 = { class: "dropdown app-toolbar-overflow d-none d-sm-inline-flex" }
const _hoisted_86 = ["aria-label"]
const _hoisted_87 = { class: "d-none" }
const _hoisted_88 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_89 = {
  key: 0,
  class: "d-sm-none"
}
const _hoisted_90 = ["onClick", "disabled"]
const _hoisted_91 = {
  key: 1,
  class: "d-sm-none"
}
const _hoisted_92 = ["onClick", "disabled"]
const _hoisted_93 = { class: "dropdown-header" }
const _hoisted_94 = ["disabled", "onClick"]
const _hoisted_95 = { key: 2 }
const _hoisted_96 = ["disabled", "onClick"]
const _hoisted_97 = { class: "flex-grow-1" }
const _hoisted_98 = ["disabled", "onClick"]
const _hoisted_99 = { key: 3 }
const _hoisted_100 = ["disabled", "onClick"]
const _hoisted_101 = ["disabled", "onClick"]
const _hoisted_102 = { key: 4 }
const _hoisted_103 = { class: "dropdown-header" }
const _hoisted_104 = { key: 5 }
const _hoisted_105 = ["disabled", "onClick"]
const _hoisted_106 = { key: 6 }
const _hoisted_107 = ["disabled", "onClick"]
const _hoisted_108 = { class: "dropdown-header" }
const _hoisted_109 = ["disabled", "onClick"]
const _hoisted_110 = ["disabled", "onClick"]
const _hoisted_111 = { class: "dropdown-header" }
const _hoisted_112 = ["aria-checked", "onClick"]
const _hoisted_113 = { class: "flex-grow-1" }
const _hoisted_114 = {
  key: 0,
  class: "ri-check-line ms-2",
  "aria-hidden": "true"
}
const _hoisted_115 = ["onClick", "aria-label"]
const _hoisted_116 = { class: "d-flex align-items-center text-danger-emphasis fw-bold me-auto" }
const _hoisted_117 = ["onClick", "disabled"]
const _hoisted_118 = ["aria-label"]
const _hoisted_119 = { class: "upload-tray-text" }
const _hoisted_120 = ["aria-label", "aria-valuenow"]
const _hoisted_121 = {
  key: 1,
  class: "upload-tray-text text-danger-emphasis me-auto",
  role: "alert"
}
const _hoisted_122 = ["onClick"]
const _hoisted_123 = ["onClick"]
const _hoisted_124 = ["onClick", "onContextmenu", "onDragover", "onDragleave", "onDrop"]
const _hoisted_125 = {
  key: 0,
  class: "drag-operation-indicator drag-operation-indicator-copy"
}
const _hoisted_126 = ["aria-label"]
const _hoisted_127 = { class: "offcanvas-header d-lg-none" }
const _hoisted_128 = { class: "h5 offcanvas-title" }
const _hoisted_129 = ["aria-label"]
const _hoisted_130 = { class: "offcanvas-body d-flex flex-column p-0" }
const _hoisted_131 = {
  key: 0,
  class: "mb-4 px-2 d-flex gap-2"
}
const _hoisted_132 = ["onClick"]
const _hoisted_133 = ["onClick", "title", "aria-label"]
const _hoisted_134 = {
  key: 0,
  class: "ms-1"
}
const _hoisted_135 = {
  key: 1,
  class: "small text-muted px-2 mb-3 d-flex align-items-start gap-2"
}
const _hoisted_136 = { class: "mb-1" }
const _hoisted_137 = ["href"]
const _hoisted_138 = ["onClick", "aria-label", "title"]
const _hoisted_139 = { class: "mb-4" }
const _hoisted_140 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_141 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_142 = ["onClick", "aria-label", "title"]
const _hoisted_143 = {
  key: 0,
  class: "small text-muted px-2"
}
const _hoisted_144 = ["onClick"]
const _hoisted_145 = { class: "text-truncate" }
const _hoisted_146 = ["onClick", "aria-label", "title"]
const _hoisted_147 = {
  key: 2,
  class: "mb-4"
}
const _hoisted_148 = { class: "d-flex justify-content-between align-items-center mb-2 px-2" }
const _hoisted_149 = { class: "h6 small fw-bold text-uppercase text-muted mb-0" }
const _hoisted_150 = ["onClick", "aria-label", "title"]
const _hoisted_151 = ["onClick"]
const _hoisted_152 = { class: "text-truncate" }
const _hoisted_153 = { class: "h6 small fw-bold text-uppercase text-muted mb-2 px-2" }
const _hoisted_154 = ["aria-label"]
const _hoisted_155 = { class: "mt-4 px-2 d-grid gap-1" }
const _hoisted_156 = ["onClick"]
const _hoisted_157 = ["onClick"]
const _hoisted_158 = ["onClick"]
const _hoisted_159 = ["onClick"]
const _hoisted_160 = {
  class: "visually-hidden",
  tabindex: "-1"
}
const _hoisted_161 = {
  key: 0,
  class: "mobile-search-panel d-lg-none border-bottom bg-body p-2",
  role: "search"
}
const _hoisted_162 = { class: "d-flex align-items-center gap-2" }
const _hoisted_163 = { class: "input-group input-group-sm flex-grow-1" }
const _hoisted_164 = ["placeholder", "aria-label", "onUpdate:modelValue", "onInput", "onKeyup"]
const _hoisted_165 = ["onClick", "aria-label", "title"]
const _hoisted_166 = ["onClick", "aria-label"]
const _hoisted_167 = ["onClick", "aria-label", "title"]
const _hoisted_168 = {
  key: 1,
  class: "d-flex flex-wrap align-items-center gap-2 px-3 pt-2 small text-muted"
}
const _hoisted_169 = { role: "status" }
const _hoisted_170 = ["aria-label"]
const _hoisted_171 = ["aria-pressed", "onClick"]
const _hoisted_172 = ["aria-pressed", "onClick"]
const _hoisted_173 = ["onClick"]
const _hoisted_174 = {
  key: 2,
  class: "position-absolute top-50 start-50 translate-middle"
}
const _hoisted_175 = ["aria-label"]
const _hoisted_176 = {
  key: 3,
  class: "alert alert-danger m-3 d-flex flex-wrap align-items-center gap-2",
  role: "alert"
}
const _hoisted_177 = { class: "me-auto" }
const _hoisted_178 = ["onClick"]
const _hoisted_179 = ["onClick"]
const _hoisted_180 = { key: 4 }
const _hoisted_181 = {
  key: 0,
  class: "d-flex flex-column align-items-center justify-content-center w-100 text-muted py-5 my-5 empty-state"
}
const _hoisted_182 = { class: "bg-body-secondary rounded-circle d-flex align-items-center justify-content-center mb-4 empty-state-icon" }
const _hoisted_183 = { class: "h4 fw-normal mb-3" }
const _hoisted_184 = { class: "mb-5 text-center px-4 empty-state-text" }
const _hoisted_185 = ["onClick"]
const _hoisted_186 = {
  key: 1,
  class: "d-flex flex-wrap justify-content-center gap-2"
}
const _hoisted_187 = ["onClick"]
const _hoisted_188 = ["onClick"]
const _hoisted_189 = {
  key: 2,
  class: "small text-muted mt-3 mb-0"
}
const _hoisted_190 = { key: 1 }
const _hoisted_191 = {
  key: 0,
  class: "d-flex d-sm-none mobile-up-row"
}
const _hoisted_192 = ["onClick", "title", "aria-label"]
const _hoisted_193 = ["aria-label"]
const _hoisted_194 = {
  key: 0,
  class: "list-view-header-table",
  role: "rowgroup"
}
const _hoisted_195 = {
  class: "list-view-header text-muted border-bottom px-3 py-2 small fw-bold user-select-none w-100",
  role: "row"
}
const _hoisted_196 = ["aria-sort"]
const _hoisted_197 = ["onClick"]
const _hoisted_198 = ["aria-sort"]
const _hoisted_199 = ["onClick"]
const _hoisted_200 = ["aria-sort"]
const _hoisted_201 = ["onClick"]
const _hoisted_202 = {
  class: "file-items",
  role: "rowgroup"
}
const _hoisted_203 = {
  class: "file-icon position-relative",
  "aria-hidden": "true"
}
const _hoisted_204 = ["src", "onError"]
const _hoisted_205 = {
  key: 2,
  class: "file-select-mark",
  "aria-hidden": "true"
}
const _hoisted_206 = ["title"]
const _hoisted_207 = { class: "file-name-text" }
const _hoisted_208 = ["title"]
const _hoisted_209 = { class: "shared-pill-label" }
const _hoisted_210 = {
  key: 1,
  class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle ms-1 mount-badge"
}
const _hoisted_211 = ["onClick", "aria-label", "title"]
const _hoisted_212 = {
  key: 3,
  class: "file-meta-line d-md-none tabular-nums"
}
const _hoisted_213 = ["title"]
const _hoisted_214 = {
  key: 5,
  class: "trash-item-meta small text-muted"
}
const _hoisted_215 = { class: "fw-semibold" }
const _hoisted_216 = ["title"]
const _hoisted_217 = { key: 0 }
const _hoisted_218 = ["onClick", "aria-label", "title"]
const _hoisted_219 = { class: "trash-restore-label" }
const _hoisted_220 = {
  class: "file-meta-col size-col tabular-nums",
  role: "gridcell"
}
const _hoisted_221 = {
  class: "file-meta-col date-col tabular-nums",
  role: "gridcell"
}
const _hoisted_222 = {
  key: 1,
  class: "grid-file-meta small text-muted tabular-nums",
  role: "gridcell"
}
const _hoisted_223 = ["onClick"]
const _hoisted_224 = ["onClick"]
const _hoisted_225 = { class: "d-flex align-items-center justify-content-between gap-2 mb-3" }
const _hoisted_226 = {
  id: "detailsPaneTitle",
  class: "h6 mb-0"
}
const _hoisted_227 = ["onClick", "aria-label"]
const _hoisted_228 = {
  key: 0,
  class: "text-center text-muted small py-4"
}
const _hoisted_229 = { key: 1 }
const _hoisted_230 = { class: "details-preview rounded d-flex align-items-center justify-content-center mb-3 overflow-hidden" }
const _hoisted_231 = ["src", "alt"]
const _hoisted_232 = { class: "d-flex align-items-start justify-content-between gap-2 mb-3" }
const _hoisted_233 = { class: "min-w-0" }
const _hoisted_234 = { class: "fw-semibold text-break" }
const _hoisted_235 = { class: "small text-muted text-break" }
const _hoisted_236 = ["onClick", "aria-label", "title"]
const _hoisted_237 = { class: "row small mb-3" }
const _hoisted_238 = { class: "col-4" }
const _hoisted_239 = ["title"]
const _hoisted_240 = { class: "col-4" }
const _hoisted_241 = { class: "col-8" }
const _hoisted_242 = { class: "col-4" }
const _hoisted_243 = { class: "col-8" }
const _hoisted_244 = { class: "col-4" }
const _hoisted_245 = ["title"]
const _hoisted_246 = { class: "col-4" }
const _hoisted_247 = { class: "col-8" }
const _hoisted_248 = { class: "details-section-label" }
const _hoisted_249 = ["aria-label"]
const _hoisted_250 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_251 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_252 = { class: "d-grid gap-2" }
const _hoisted_253 = ["onClick"]
const _hoisted_254 = ["onClick", "disabled"]
const _hoisted_255 = ["onClick"]
const _hoisted_256 = { class: "app-footer" }
const _hoisted_257 = ["aria-label"]
const _hoisted_258 = {
  class: "selection-dock-count",
  "aria-live": "polite"
}
const _hoisted_259 = ["onClick", "aria-label", "title"]
const _hoisted_260 = { class: "selection-dock-clear-label" }
const _hoisted_261 = { class: "selection-dock-actions" }
const _hoisted_262 = ["onClick", "aria-label"]
const _hoisted_263 = { class: "selection-dock-label" }
const _hoisted_264 = ["onClick", "aria-label"]
const _hoisted_265 = { class: "selection-dock-label" }
const _hoisted_266 = ["onClick", "aria-label"]
const _hoisted_267 = { class: "selection-dock-label" }
const _hoisted_268 = ["onClick", "aria-label"]
const _hoisted_269 = { class: "selection-dock-label" }
const _hoisted_270 = ["onClick", "aria-label"]
const _hoisted_271 = { class: "selection-dock-label" }
const _hoisted_272 = ["onClick", "aria-label"]
const _hoisted_273 = { class: "selection-dock-label" }
const _hoisted_274 = ["onClick", "disabled", "aria-label"]
const _hoisted_275 = { class: "selection-dock-label" }
const _hoisted_276 = ["aria-label"]
const _hoisted_277 = { class: "selection-dock-count" }
const _hoisted_278 = ["onClick", "aria-label", "title"]
const _hoisted_279 = ["disabled", "onClick"]
const _hoisted_280 = { class: "bg-body-tertiary border-top px-3 py-2 small text-muted d-flex flex-wrap align-items-center gap-2 app-statusbar" }
const _hoisted_281 = { class: "d-flex align-items-center me-auto app-statusbar-summary" }
const _hoisted_282 = { class: "me-2 fw-bold text-primary version-label" }
const _hoisted_283 = { class: "ms-2 connection-label" }
const _hoisted_284 = {
  key: 0,
  class: "d-flex align-items-center gap-2 mx-auto order-2 order-md-1 app-statusbar-pagination"
}
const _hoisted_285 = ["aria-label"]
const _hoisted_286 = { class: "pagination mb-0 flex-wrap gap-1" }
const _hoisted_287 = ["onClick", "aria-label"]
const _hoisted_288 = { class: "d-none d-sm-inline ms-1" }
const _hoisted_289 = {
  key: 0,
  class: "page-link"
}
const _hoisted_290 = ["aria-current", "onClick"]
const _hoisted_291 = ["onClick", "aria-label"]
const _hoisted_292 = { class: "d-none d-sm-inline me-1" }
const _hoisted_293 = { class: "text-muted small d-none d-md-inline" }
const _hoisted_294 = { class: "d-flex align-items-center gap-2 ms-auto order-1 order-md-2 app-statusbar-pagesize" }
const _hoisted_295 = {
  for: "pageSizeSelect",
  class: "small text-muted mb-0"
}
const _hoisted_296 = ["aria-label", "value", "onChange"]
const _hoisted_297 = {
  class: "modal fade",
  id: "editorModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "editorModalTitle"
}
const _hoisted_298 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_299 = { class: "modal-content h-100" }
const _hoisted_300 = { class: "modal-header py-2" }
const _hoisted_301 = {
  class: "h5 modal-title fs-6",
  id: "editorModalTitle"
}
const _hoisted_302 = { class: "text-truncate" }
const _hoisted_303 = {
  key: 1,
  class: "badge text-bg-warning ms-2"
}
const _hoisted_304 = {
  key: 2,
  class: "badge text-bg-success ms-2",
  "data-testid": "editor-saved"
}
const _hoisted_305 = ["aria-label"]
const _hoisted_306 = { class: "modal-body p-0 overflow-hidden position-relative" }
const _hoisted_307 = {
  key: 0,
  class: "d-flex position-absolute top-50 start-50 translate-middle align-items-center gap-2 bg-body px-3 py-2 rounded shadow-sm z-3",
  role: "status"
}
const _hoisted_308 = { class: "small text-muted" }
const _hoisted_309 = {
  class: "visually-hidden",
  role: "status",
  "aria-live": "polite"
}
const _hoisted_310 = {
  key: 0,
  class: "modal-footer py-2"
}
const _hoisted_311 = ["disabled", "onClick"]
const _hoisted_312 = {
  class: "modal fade",
  id: "diffModal",
  tabindex: "-1",
  "aria-labelledby": "diffModalTitle"
}
const _hoisted_313 = { class: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh" }
const _hoisted_314 = { class: "modal-content h-100" }
const _hoisted_315 = { class: "modal-header py-2" }
const _hoisted_316 = {
  class: "h5 modal-title fs-6",
  id: "diffModalTitle"
}
const _hoisted_317 = ["aria-label"]
const _hoisted_318 = { class: "modal-body overflow-auto" }
const _hoisted_319 = {
  class: "row small fw-semibold text-break mb-2",
  "data-testid": "diff-names"
}
const _hoisted_320 = { class: "col-6" }
const _hoisted_321 = { class: "col-6" }
const _hoisted_322 = {
  key: 0,
  class: "text-muted text-center py-4 mb-0"
}
const _hoisted_323 = {
  class: "modal fade",
  id: "previewModal",
  tabindex: "-1",
  "aria-labelledby": "previewModalTitle"
}
const _hoisted_324 = { class: "modal-dialog modal-xl modal-dialog-centered" }
const _hoisted_325 = { class: "modal-content bg-dark border-0 shadow-lg" }
const _hoisted_326 = { class: "modal-header border-0 py-2" }
const _hoisted_327 = {
  class: "h6 modal-title text-white",
  id: "previewModalTitle"
}
const _hoisted_328 = ["aria-label"]
const _hoisted_329 = { class: "modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body" }
const _hoisted_330 = ["src", "alt"]
const _hoisted_331 = ["src"]
const _hoisted_332 = {
  key: 2,
  class: "preview-audio py-5 w-100"
}
const _hoisted_333 = ["src"]
const _hoisted_334 = ["src", "title"]
const _hoisted_335 = ["onClick", "disabled", "aria-label"]
const _hoisted_336 = ["onClick", "disabled", "aria-label"]
const _hoisted_337 = {
  class: "modal fade",
  id: "propModal",
  tabindex: "-1",
  "aria-labelledby": "propModalTitle"
}
const _hoisted_338 = { class: "modal-dialog modal-dialog-scrollable" }
const _hoisted_339 = { class: "modal-content" }
const _hoisted_340 = { class: "modal-header py-2" }
const _hoisted_341 = {
  class: "h5 modal-title fs-6",
  id: "propModalTitle"
}
const _hoisted_342 = ["aria-label"]
const _hoisted_343 = {
  key: 0,
  class: "modal-body"
}
const _hoisted_344 = { class: "text-center mb-3" }
const _hoisted_345 = { class: "h6 mt-2" }
const _hoisted_346 = { "aria-labelledby": "propertiesMetadataHeading" }
const _hoisted_347 = {
  id: "propertiesMetadataHeading",
  class: "text-uppercase text-muted small fw-bold mb-2"
}
const _hoisted_348 = { class: "table table-sm small mb-0" }
const _hoisted_349 = ["onClick"]
const _hoisted_350 = ["title"]
const _hoisted_351 = ["title"]
const _hoisted_352 = {
  key: 0,
  class: "border border-warning-subtle rounded bg-warning-subtle p-3 mt-3"
}
const _hoisted_353 = { class: "d-flex align-items-center gap-2 fw-semibold" }
const _hoisted_354 = {
  id: "propertiesOwnershipHelp",
  class: "small text-warning-emphasis mt-2 mb-3"
}
const _hoisted_355 = { class: "row g-2" }
const _hoisted_356 = { class: "col-sm-6" }
const _hoisted_357 = {
  class: "form-label small",
  for: "propOwner"
}
const _hoisted_358 = ["onUpdate:modelValue"]
const _hoisted_359 = { class: "col-sm-6" }
const _hoisted_360 = {
  class: "form-label small",
  for: "propGroup"
}
const _hoisted_361 = ["onUpdate:modelValue"]
const _hoisted_362 = { class: "form-check small mt-3" }
const _hoisted_363 = ["onUpdate:modelValue"]
const _hoisted_364 = {
  class: "form-check-label",
  for: "propRecursive"
}
const _hoisted_365 = {
  key: 0,
  class: "alert alert-warning small py-2 mt-2 mb-0"
}
const _hoisted_366 = { class: "d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3" }
const _hoisted_367 = { class: "small text-muted" }
const _hoisted_368 = ["onClick"]
const _hoisted_369 = {
  class: "modal fade",
  id: "webdavModal",
  tabindex: "-1",
  "aria-labelledby": "webdavModalTitle"
}
const _hoisted_370 = { class: "modal-dialog modal-lg modal-dialog-centered" }
const _hoisted_371 = { class: "modal-content" }
const _hoisted_372 = { class: "modal-header py-2" }
const _hoisted_373 = {
  class: "h5 modal-title fs-6",
  id: "webdavModalTitle"
}
const _hoisted_374 = ["aria-label"]
const _hoisted_375 = { class: "modal-body" }
const _hoisted_376 = { class: "small text-muted" }
const _hoisted_377 = { class: "mb-3" }
const _hoisted_378 = {
  class: "form-label small fw-bold",
  for: "webdav_url_input"
}
const _hoisted_379 = { class: "input-group input-group-sm" }
const _hoisted_380 = ["value"]
const _hoisted_381 = ["onClick"]
const _hoisted_382 = { class: "row g-3 mb-3" }
const _hoisted_383 = { class: "col-md-4" }
const _hoisted_384 = { class: "border rounded p-3 h-100" }
const _hoisted_385 = { class: "fw-bold small mb-2" }
const _hoisted_386 = { class: "small text-muted" }
const _hoisted_387 = { class: "col-md-4" }
const _hoisted_388 = { class: "border rounded p-3 h-100" }
const _hoisted_389 = { class: "fw-bold small mb-2" }
const _hoisted_390 = { class: "small text-muted" }
const _hoisted_391 = { class: "col-md-4" }
const _hoisted_392 = { class: "border rounded p-3 h-100" }
const _hoisted_393 = { class: "fw-bold small mb-2" }
const _hoisted_394 = { class: "small text-muted" }
const _hoisted_395 = { class: "alert alert-info py-2 small mb-2" }
const _hoisted_396 = { class: "alert alert-warning py-2 small mb-2" }
const _hoisted_397 = { class: "alert alert-light border py-2 small mb-0" }
const _hoisted_398 = ["onClick"]
const _hoisted_399 = ["onKeydown", "aria-label"]
const _hoisted_400 = { class: "mobile-actions-header" }
const _hoisted_401 = { class: "h6 mb-0" }
const _hoisted_402 = ["onClick", "aria-label"]
const _hoisted_403 = { class: "mobile-actions-body" }
const _hoisted_404 = { class: "mobile-actions-grid mobile-actions-quick" }
const _hoisted_405 = ["onClick"]
const _hoisted_406 = ["onClick"]
const _hoisted_407 = ["onClick"]
const _hoisted_408 = ["onClick"]
const _hoisted_409 = ["onClick"]
const _hoisted_410 = ["onClick"]
const _hoisted_411 = ["onClick"]
const _hoisted_412 = {
  key: 0,
  class: "mobile-actions-color"
}
const _hoisted_413 = { class: "details-section-label" }
const _hoisted_414 = ["aria-label"]
const _hoisted_415 = ["aria-pressed", "aria-label", "title", "onClick"]
const _hoisted_416 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_417 = {
  key: 1,
  class: "small text-muted mt-2 mb-0"
}
const _hoisted_418 = { class: "mobile-actions-group" }
const _hoisted_419 = { class: "mobile-actions-grid" }
const _hoisted_420 = ["onClick"]
const _hoisted_421 = ["onClick"]
const _hoisted_422 = ["onClick"]
const _hoisted_423 = ["onClick"]
const _hoisted_424 = { class: "mobile-actions-group" }
const _hoisted_425 = { class: "mobile-actions-grid" }
const _hoisted_426 = ["onClick"]
const _hoisted_427 = ["onClick"]
const _hoisted_428 = ["open"]
const _hoisted_429 = { class: "mobile-actions-grid" }
const _hoisted_430 = ["onClick"]
const _hoisted_431 = ["onClick"]
const _hoisted_432 = ["onClick"]
const _hoisted_433 = ["aria-label", "onContextmenu"]
const _hoisted_434 = ["onClick"]
const _hoisted_435 = ["onClick"]
const _hoisted_436 = { class: "flex-grow-1 ms-1" }
const _hoisted_437 = ["onClick"]
const _hoisted_438 = ["onClick"]
const _hoisted_439 = ["onClick"]
const _hoisted_440 = ["onClick"]
const _hoisted_441 = ["onClick"]
const _hoisted_442 = ["onClick"]
const _hoisted_443 = ["onClick"]
const _hoisted_444 = ["onClick"]
const _hoisted_445 = ["onClick"]
const _hoisted_446 = { class: "dropdown-header" }
const _hoisted_447 = ["aria-label"]
const _hoisted_448 = ["aria-checked", "aria-label", "title", "onClick"]
const _hoisted_449 = {
  key: 0,
  class: "ri-check-line",
  "aria-hidden": "true"
}
const _hoisted_450 = ["onClick"]
const _hoisted_451 = ["onClick"]
const _hoisted_452 = ["onClick"]
const _hoisted_453 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, withModifiers: _withModifiers, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, normalizeClass: _normalizeClass, vModelText: _vModelText, withKeys: _withKeys, withDirectives: _withDirectives, createTextVNode: _createTextVNode, vShow: _vShow, resolveComponent: _resolveComponent, createVNode: _createVNode, isMemoSame: _isMemoSame, withMemo: _withMemo, vModelCheckbox: _vModelCheckbox, resolveDynamicComponent: _resolveDynamicComponent, createBlock: _createBlock } = _Vue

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
            _createElementVNode("span", _hoisted_9, _toDisplayString(store.isTrashMode ? (t('trash') || 'Recycle Bin') : (store.cwd || '/')), 1 /* TEXT */),
            _cache[3] || (_cache[3] = _createElementVNode("i", {
              class: "ri-arrow-down-s-line ms-1",
              "aria-hidden": "true"
            }, null, -1 /* CACHED */))
          ], 8 /* PROPS */, _hoisted_8),
          _createElementVNode("div", _hoisted_10, [
            _createElementVNode("span", _hoisted_11, _toDisplayString(t('path')), 1 /* TEXT */),
            _createElementVNode("nav", _hoisted_12, [
              _createElementVNode("ol", _hoisted_13, [
                _createElementVNode("li", _hoisted_14, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "link-light text-decoration-none breadcrumb-btn",
                    onClick: $event => (goToPath('')),
                    "aria-label": t('root_folder'),
                    title: t('root_folder')
                  }, [...(_cache[4] || (_cache[4] = [
                    _createElementVNode("i", {
                      class: "ri-hard-drive-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_15)
                ]),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(breadcrumbs, (crumb, idx) => {
                  return (_openBlock(), _createElementBlock("li", {
                    key: crumb.path,
                    class: _normalizeClass(["breadcrumb-item", {active: idx === breadcrumbs.length - 1}])
                  }, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "link-light text-decoration-none breadcrumb-btn",
                      "aria-current": idx === breadcrumbs.length - 1 ? 'location' : null,
                      onClick: $event => (goToPath(crumb.path))
                    }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_16)
                  ], 2 /* CLASS */))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ])
          ]),
          (!store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_17, [
                _createElementVNode("div", _hoisted_18, [
                  _withDirectives(_createElementVNode("input", {
                    id: "navbarSearchInput",
                    type: "text",
                    class: "form-control bg-body-tertiary text-body border-secondary-subtle",
                    placeholder: t('search_placeholder') || 'Search files...',
                    "aria-label": t('search_files') || 'Search files',
                    "onUpdate:modelValue": $event => ((store.searchQuery) = $event),
                    onInput: onSearchInput,
                    onKeyup: _withKeys(runSearch, ["enter"])
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_19), [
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
                      }, [...(_cache[5] || (_cache[5] = [
                        _createElementVNode("i", {
                          class: "ri-close-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)
                      ]))], 8 /* PROPS */, _hoisted_20))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("button", {
                    class: "btn btn-outline-secondary",
                    type: "button",
                    onClick: runSearch,
                    "aria-label": t('search_files') || 'Search files'
                  }, [...(_cache[6] || (_cache[6] = [
                    _createElementVNode("i", {
                      class: "ri-search-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_21)
                ])
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_22, [
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm btn-icon-label d-none d-sm-inline-flex",
              onClick: goUp,
              disabled: store.isLoading || !store.cwd,
              "aria-label": t('up'),
              title: t('up'),
              "data-testid": "go-up"
            }, [
              _cache[7] || (_cache[7] = _createElementVNode("i", {
                class: "ri-arrow-up-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_24, _toDisplayString(t('up')), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_23),
            (!store.isTrashMode)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 0,
                  class: "btn btn-outline-light btn-sm d-inline-flex d-lg-none align-items-center",
                  type: "button",
                  onClick: openMobileSearch,
                  "aria-label": t('search_files') || 'Search files',
                  title: t('search_files') || 'Search files'
                }, [...(_cache[8] || (_cache[8] = [
                  _createElementVNode("i", {
                    class: "ri-search-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_25))
              : _createCommentVNode("v-if", true),
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center",
              onClick: reload,
              "aria-label": t('refresh') || 'Refresh',
              title: t('refresh') || 'Refresh'
            }, [...(_cache[9] || (_cache[9] = [
              _createElementVNode("i", {
                class: "ri-refresh-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_26),
            _createElementVNode("button", {
              class: "btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center",
              onClick: openCommandPalette,
              "aria-label": t('command_palette'),
              title: commandPaletteTooltip
            }, [...(_cache[10] || (_cache[10] = [
              _createElementVNode("i", {
                class: "ri-command-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_27),
            _createElementVNode("div", {
              class: "btn-group btn-group-sm d-none d-sm-flex",
              role: "group",
              "aria-label": t('view_mode') || 'View mode'
            }, [
              _createElementVNode("button", {
                class: _normalizeClass(["btn btn-outline-light", {active: store.viewMode === 'grid'}]),
                onClick: $event => (store.toggleViewMode('grid')),
                "aria-label": t('grid_view') || 'Grid view',
                "aria-pressed": store.viewMode === 'grid'
              }, [...(_cache[11] || (_cache[11] = [
                _createElementVNode("i", {
                  class: "ri-grid-fill",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_29),
              _createElementVNode("button", {
                class: _normalizeClass(["btn btn-outline-light", {active: store.viewMode === 'list'}]),
                onClick: $event => (store.toggleViewMode('list')),
                "aria-label": t('list_view') || 'List view',
                "aria-pressed": store.viewMode === 'list'
              }, [...(_cache[12] || (_cache[12] = [
                _createElementVNode("i", {
                  class: "ri-list-check",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 10 /* CLASS, PROPS */, _hoisted_30)
            ], 8 /* PROPS */, _hoisted_28),
            _createElementVNode("div", _hoisted_31, [
              _createElementVNode("button", {
                class: "btn btn-outline-light btn-sm ms-2 dropdown-toggle",
                type: "button",
                "data-bs-toggle": "dropdown",
                "aria-label": t('user_menu') || 'User menu',
                "data-testid": "user-menu"
              }, [...(_cache[13] || (_cache[13] = [
                _createElementVNode("i", {
                  class: "ri-user-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_32),
              _createElementVNode("ul", _hoisted_33, [
                _createElementVNode("li", null, [
                  _createElementVNode("a", {
                    class: "dropdown-item",
                    href: routeBaseUrl + '?open=profile',
                    onClick: _withModifiers(openProfile, ["prevent"])
                  }, [
                    _cache[14] || (_cache[14] = _createElementVNode("i", { class: "ri-user-settings-line me-2" }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('profile_settings') || 'Profile & Settings'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_34)
                ]),
                isAdmin
                  ? (_openBlock(), _createElementBlock("li", _hoisted_35, [
                      _createElementVNode("a", {
                        class: "dropdown-item",
                        href: routeBaseUrl + 'admin'
                      }, [
                        _cache[15] || (_cache[15] = _createElementVNode("i", { class: "ri-settings-3-line me-2" }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('admin_console') || 'Admin Console'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_36)
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item",
                    onClick: openSharedLinks,
                    "data-testid": "open-shared-links"
                  }, [
                    _cache[16] || (_cache[16] = _createElementVNode("i", {
                      class: "ri-links-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('shared_links') || 'Shared links'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_37)
                ]),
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
                    _createElementVNode("span", _hoisted_39, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */),
                    _cache[18] || (_cache[18] = _createElementVNode("kbd", null, "?", -1 /* CACHED */))
                  ], 8 /* PROPS */, _hoisted_38)
                ]),
                _cache[25] || (_cache[25] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("div", _hoisted_40, _toDisplayString(t('appearance') || 'Appearance'), 1 /* TEXT */)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item", {active: theme === 'light'}]),
                    onClick: $event => (setTheme('light'))
                  }, [
                    _cache[19] || (_cache[19] = _createElementVNode("i", {
                      class: "ri-sun-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('theme_light')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_41)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item", {active: theme === 'dark'}]),
                    onClick: $event => (setTheme('dark'))
                  }, [
                    _cache[20] || (_cache[20] = _createElementVNode("i", {
                      class: "ri-moon-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('theme_dark')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_42)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item", {active: theme === 'auto'}]),
                    onClick: $event => (setTheme('auto'))
                  }, [
                    _cache[21] || (_cache[21] = _createElementVNode("i", {
                      class: "ri-computer-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('theme_auto')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_43)
                ]),
                _cache[26] || (_cache[26] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                externalLogoutEnabled
                  ? (_openBlock(), _createElementBlock("li", _hoisted_44, [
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
                      ], 8 /* PROPS */, _hoisted_45)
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
                  ], 8 /* PROPS */, _hoisted_46)
                ])
              ])
            ])
          ])
        ])
      ], 8 /* PROPS */, _hoisted_3),
      _withDirectives(_createElementVNode("div", _hoisted_47, [
        _createElementVNode("nav", { "aria-label": t('path') || 'Path' }, [
          _createElementVNode("ol", _hoisted_49, [
            _createElementVNode("li", _hoisted_50, [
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
              ], 8 /* PROPS */, _hoisted_51)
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
                }, _toDisplayString(crumb.name), 9 /* TEXT, PROPS */, _hoisted_52)
              ], 2 /* CLASS */))
            }), 128 /* KEYED_FRAGMENT */))
          ])
        ], 8 /* PROPS */, _hoisted_48)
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
              _createElementVNode("div", _hoisted_55, [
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
                  "aria-activedescendant": commandPaletteActiveId,
                  onKeydown: [
                    _withKeys(_withModifiers($event => (moveCommandSelection(1)), ["prevent"]), ["down"]),
                    _withKeys(_withModifiers($event => (moveCommandSelection(-1)), ["prevent"]), ["up"]),
                    _withKeys(_withModifiers(runSelectedCommand, ["prevent"]), ["enter"]),
                    _withKeys(_withModifiers($event => (closeCommandPalette()), ["prevent"]), ["esc"])
                  ]
                }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_56), [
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
                ]))], 8 /* PROPS */, _hoisted_57)
              ]),
              _createElementVNode("div", _hoisted_58, [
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
                    _createElementVNode("span", _hoisted_60, [
                      _createElementVNode("i", {
                        class: _normalizeClass(command.icon),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */)
                    ]),
                    _createElementVNode("span", _hoisted_61, [
                      _createElementVNode("span", _hoisted_62, _toDisplayString(command.label), 1 /* TEXT */),
                      (!command.enabled && command.reason)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_63, _toDisplayString(command.reason), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (command.shortcut)
                      ? (_openBlock(), _createElementBlock("kbd", _hoisted_64, _toDisplayString(command.shortcut), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_59))
                }), 128 /* KEYED_FRAGMENT */)),
                (filteredCommandActions.length === 0)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_65, _toDisplayString(t('command_no_results')), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ]),
              (commandPaletteHiddenUnavailable > 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_66, _toDisplayString(t('command_unavailable_hidden', { count: commandPaletteHiddenUnavailable }) || (commandPaletteHiddenUnavailable + ' unavailable commands hidden — type to search all')), 1 /* TEXT */))
                : _createCommentVNode("v-if", true)
            ], 8 /* PROPS */, _hoisted_54)
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_53))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Toolbar "),
      _createElementVNode("div", _hoisted_67, [
        (!store.isTrashMode)
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
              (permitted('new-folder'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    class: "btn btn-outline-secondary btn-sm btn-icon-label d-none d-sm-inline-flex",
                    onClick: $event => (run('new-folder')),
                    disabled: !can('new-folder'),
                    title: store.cwd ? t('new_folder') : t('new_folder_select_target'),
                    "data-testid": "create-folder"
                  }, [
                    _cache[30] || (_cache[30] = _createElementVNode("i", {
                      class: "ri-folder-add-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_69, _toDisplayString(t('new_folder')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_68))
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
                    _cache[31] || (_cache[31] = _createElementVNode("i", {
                      class: "ri-upload-cloud-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('upload')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_70))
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
                _createElementVNode("span", _hoisted_72, _toDisplayString(store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_71),
              _cache[53] || (_cache[53] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              (permitted('paste'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 2,
                    class: "btn btn-outline-success btn-sm btn-icon-label d-none d-sm-inline-flex",
                    onClick: $event => (run('paste')),
                    disabled: !can('paste'),
                    title: t('paste')
                  }, [
                    _cache[32] || (_cache[32] = _createElementVNode("i", {
                      class: "ri-clipboard-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_74, _toDisplayString(t('paste')), 1 /* TEXT */),
                    (store.clipboard.items.length > 0)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_75, _toDisplayString(store.clipboard.items.length), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_73))
                : _createCommentVNode("v-if", true),
              _cache[54] || (_cache[54] = _createElementVNode("div", { class: "vr mx-1 d-none d-sm-block" }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_76, [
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
                  _createElementVNode("span", _hoisted_78, _toDisplayString(t('sort_by')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_77),
                _createElementVNode("ul", _hoisted_79, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(sortOptions, (option) => {
                    return (_openBlock(), _createElementBlock("li", { key: option.key }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "dropdown-item d-flex align-items-center",
                        "aria-current": store.sortBy === option.key ? 'true' : null,
                        onClick: $event => (setSort(option.key))
                      }, [
                        _createElementVNode("span", _hoisted_81, _toDisplayString(t(option.label)), 1 /* TEXT */),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("i", {
                              key: 0,
                              class: _normalizeClass(["ms-3", store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill']),
                              "aria-hidden": "true"
                            }, null, 2 /* CLASS */))
                          : _createCommentVNode("v-if", true),
                        (store.sortBy === option.key)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_82, _toDisplayString(t(store.sortDesc ? 'sort_descending' : 'sort_ascending')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_80)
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
                _cache[33] || (_cache[33] = _createElementVNode("i", {
                  class: "ri-layout-right-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _cache[34] || (_cache[34] = _createTextVNode(" ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_84, _toDisplayString(t('details')), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_83),
              _createCommentVNode(" Overflow Menu "),
              _createElementVNode("div", _hoisted_85, [
                _createElementVNode("button", {
                  class: "btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle",
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "data-testid": "toolbar-more-actions",
                  "aria-label": t('more_actions') || 'More actions'
                }, [
                  _cache[35] || (_cache[35] = _createElementVNode("i", {
                    class: "ri-more-2-fill",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_87, _toDisplayString(t('more_actions')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_86),
                _createElementVNode("ul", _hoisted_88, [
                  (permitted('new-folder'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_89, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('new-folder')),
                          disabled: !can('new-folder')
                        }, [
                          _cache[36] || (_cache[36] = _createElementVNode("i", {
                            class: "ri-folder-add-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('new_folder')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_90)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('paste'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_91, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          onClick: $event => (run('paste')),
                          disabled: !can('paste')
                        }, [
                          _cache[37] || (_cache[37] = _createElementVNode("i", {
                            class: "ri-clipboard-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('paste')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_92)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _cache[48] || (_cache[48] = _createElementVNode("li", { class: "d-sm-none" }, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_93, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('download'),
                      onClick: $event => (run('download'))
                    }, [
                      _cache[38] || (_cache[38] = _createElementVNode("i", {
                        class: "ri-download-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('download')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_94)
                  ]),
                  (permitted('rename'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_95, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item d-flex align-items-center",
                          disabled: !can('rename'),
                          onClick: $event => (run('rename')),
                          "data-testid": "toolbar-rename"
                        }, [
                          _cache[39] || (_cache[39] = _createElementVNode("i", {
                            class: "ri-edit-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", _hoisted_97, _toDisplayString(t('rename')), 1 /* TEXT */),
                          _cache[40] || (_cache[40] = _createElementVNode("kbd", { class: "d-none d-sm-inline" }, "F2", -1 /* CACHED */))
                        ], 8 /* PROPS */, _hoisted_96)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('share'),
                      onClick: $event => (run('share'))
                    }, [
                      _cache[41] || (_cache[41] = _createElementVNode("i", {
                        class: "ri-share-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('share')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_98)
                  ]),
                  (permitted('perms'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_99, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('perms'),
                          onClick: $event => (run('perms'))
                        }, [
                          _cache[42] || (_cache[42] = _createElementVNode("i", {
                            class: "ri-lock-2-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('perms')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_100)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('properties'),
                      onClick: $event => (run('properties'))
                    }, [
                      _cache[43] || (_cache[43] = _createElementVNode("i", {
                        class: "ri-information-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_101)
                  ]),
                  _cache[49] || (_cache[49] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  (permitted('archive') || permitted('extract'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_102, [
                        _createElementVNode("div", _hoisted_103, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('archive'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_104, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('archive'),
                          onClick: $event => (run('archive'))
                        }, [
                          _cache[44] || (_cache[44] = _createElementVNode("i", {
                            class: "ri-file-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('archive')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_105)
                      ]))
                    : _createCommentVNode("v-if", true),
                  (permitted('extract'))
                    ? (_openBlock(), _createElementBlock("li", _hoisted_106, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "dropdown-item",
                          disabled: !can('extract'),
                          onClick: $event => (run('extract'))
                        }, [
                          _cache[45] || (_cache[45] = _createElementVNode("i", {
                            class: "ri-folder-zip-line me-2",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createTextVNode(" " + _toDisplayString(t('extract')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_107)
                      ]))
                    : _createCommentVNode("v-if", true),
                  _cache[50] || (_cache[50] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_108, _toDisplayString(t('section_versions')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('diff'),
                      onClick: $event => (run('diff'))
                    }, [
                      _cache[46] || (_cache[46] = _createElementVNode("i", {
                        class: "ri-git-merge-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_109)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item",
                      disabled: !can('history'),
                      onClick: $event => (run('history'))
                    }, [
                      _cache[47] || (_cache[47] = _createElementVNode("i", {
                        class: "ri-history-line me-2",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('version_history')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_110)
                  ]),
                  _cache[51] || (_cache[51] = _createElementVNode("li", null, [
                    _createElementVNode("hr", { class: "dropdown-divider" })
                  ], -1 /* CACHED */)),
                  _createElementVNode("li", null, [
                    _createElementVNode("div", _hoisted_111, _toDisplayString(t('section_view') || 'View'), 1 /* TEXT */)
                  ]),
                  _createElementVNode("li", null, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "dropdown-item d-flex align-items-center",
                      role: "menuitemcheckbox",
                      "aria-checked": store.showHidden ? 'true' : 'false',
                      onClick: $event => (store.toggleHidden())
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(["me-2", store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line']),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createElementVNode("span", _hoisted_113, _toDisplayString(t('show_hidden')), 1 /* TEXT */),
                      (store.showHidden)
                        ? (_openBlock(), _createElementBlock("i", _hoisted_114))
                        : _createCommentVNode("v-if", true)
                    ], 8 /* PROPS */, _hoisted_112)
                  ])
                ])
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-outline-secondary btn-sm btn-icon-label d-sm-none",
                onClick: openMobileActions,
                "data-testid": "toolbar-more-actions-mobile",
                "aria-label": t('more_actions') || 'More actions'
              }, [...(_cache[52] || (_cache[52] = [
                _createElementVNode("i", {
                  class: "ri-more-2-fill",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_115)
            ], 64 /* STABLE_FRAGMENT */))
          : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
              _createElementVNode("div", _hoisted_116, [
                _cache[55] || (_cache[55] = _createElementVNode("i", {
                  class: "ri-delete-bin-line me-2",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('trash') || 'Recycle Bin'), 1 /* TEXT */)
              ]),
              (permitted('delete'))
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    class: "btn btn-outline-danger btn-sm btn-icon-label",
                    onClick: emptyTrash,
                    disabled: store.trashItems.length === 0,
                    "data-testid": "empty-trash"
                  }, [
                    _cache[56] || (_cache[56] = _createElementVNode("i", {
                      class: "ri-delete-bin-2-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('empty_trash') || 'Empty Trash'), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_117))
                : _createCommentVNode("v-if", true)
            ], 64 /* STABLE_FRAGMENT */))
      ]),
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
                  _createElementVNode("span", _hoisted_119, [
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
                  ], 8 /* PROPS */, _hoisted_120)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock("span", _hoisted_121, [
                  _cache[57] || (_cache[57] = _createElementVNode("i", {
                    class: "ri-error-warning-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('upload_summary', { done: store.uploadQueue.done, failed: store.uploadQueue.failed })), 1 /* TEXT */)
                ])),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: uploadFile
            }, _toDisplayString(t('details')), 9 /* TEXT, PROPS */, _hoisted_122),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary btn-sm",
              onClick: cancelUpload
            }, _toDisplayString(store.uploadQueue.active ? t('cancel') : t('close')), 9 /* TEXT, PROPS */, _hoisted_123)
          ], 8 /* PROPS */, _hoisted_118))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Main "),
      _createElementVNode("div", {
        class: _normalizeClass(["main-container", {'drag-over': store.isDraggingOver}]),
        onClick: $event => {store.clearSelection(); hideContextMenu()},
        onContextmenu: _withModifiers($event => (hideContextMenu()), ["prevent"]),
        onDragover: _withModifiers($event => (onDragOver($event, null)), ["prevent"]),
        onDragleave: $event => (onDragLeave(null)),
        onDrop: _withModifiers($event => (onDrop($event, null)), ["prevent"])
      }, [
        (dragIndicatorMode === 'copy')
          ? (_openBlock(), _createElementBlock("div", _hoisted_125, [
              _cache[58] || (_cache[58] = _createElementVNode("span", { class: "drag-operation-indicator-icon" }, [
                _createElementVNode("i", { class: "ri-file-copy-line" })
              ], -1 /* CACHED */)),
              _createElementVNode("span", null, _toDisplayString(t('copy')), 1 /* TEXT */)
            ]))
          : _createCommentVNode("v-if", true),
        _createCommentVNode(" Sidebar "),
        _createElementVNode("div", {
          class: "sidebar offcanvas-lg offcanvas-start p-2",
          id: "sidebarOffcanvas",
          tabindex: "-1",
          "aria-label": t('menu') || 'Menu'
        }, [
          _createElementVNode("div", _hoisted_127, [
            _createElementVNode("h2", _hoisted_128, _toDisplayString(t('menu') || 'Menu'), 1 /* TEXT */),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "offcanvas",
              "data-bs-target": "#sidebarOffcanvas",
              "aria-label": t('close') || 'Close'
            }, null, 8 /* PROPS */, _hoisted_129)
          ]),
          _createElementVNode("div", _hoisted_130, [
            _createCommentVNode(" Connect "),
            (transferAvailable || webdavEnabled)
              ? (_openBlock(), _createElementBlock("div", _hoisted_131, [
                  transferAvailable
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        class: "btn btn-primary btn-sm flex-fill",
                        type: "button",
                        onClick: openTransfer
                      }, [
                        _cache[59] || (_cache[59] = _createElementVNode("i", {
                          class: "ri-send-plane-fill me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('send_files')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_132))
                    : _createCommentVNode("v-if", true),
                  webdavEnabled
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        class: "btn btn-outline-primary btn-sm",
                        onClick: showWebDav,
                        title: t('webdav_connect') || 'WebDAV Connect',
                        "aria-label": t('webdav_connect') || 'WebDAV Connect'
                      }, [
                        _cache[60] || (_cache[60] = _createElementVNode("i", {
                          class: "ri-link",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        (!transferAvailable)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_134, _toDisplayString(t('webdav_connect')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_133))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true),
            showTransferHint
              ? (_openBlock(), _createElementBlock("div", _hoisted_135, [
                  _createElementVNode("div", null, [
                    _createElementVNode("p", _hoisted_136, _toDisplayString(t('transfer_email_unavailable')), 1 /* TEXT */),
                    _createElementVNode("a", { href: transferSettingsUrl }, _toDisplayString(t('transfer_email_configure')), 9 /* TEXT, PROPS */, _hoisted_137)
                  ]),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn-close flex-shrink-0",
                    onClick: dismissTransferHint,
                    "aria-label": t('hide_hint'),
                    title: t('hide_hint')
                  }, null, 8 /* PROPS */, _hoisted_138)
                ]))
              : _createCommentVNode("v-if", true),
            _createCommentVNode(" Bookmarks "),
            _createElementVNode("div", _hoisted_139, [
              _createElementVNode("div", _hoisted_140, [
                _createElementVNode("div", _hoisted_141, _toDisplayString(t('bookmarks')), 1 /* TEXT */),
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
                ], 8 /* PROPS */, _hoisted_142)
              ]),
              (store.bookmarks.length === 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_143, _toDisplayString(t('bookmarks_empty')), 1 /* TEXT */))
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
                    _createElementVNode("span", _hoisted_145, _toDisplayString(bookmark.name), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_144),
                  _createElementVNode("button", {
                    class: "btn btn-link btn-sm p-0 text-muted bookmark-item-action",
                    onClick: _withModifiers($event => (store.removeBookmark(bookmark.path)), ["stop"]),
                    "aria-label": t('remove_bookmark') + ': ' + bookmark.name,
                    title: t('remove_bookmark')
                  }, [...(_cache[61] || (_cache[61] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_146)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createCommentVNode(" Recent Files "),
            (store.recentFiles.length > 0)
              ? (_openBlock(), _createElementBlock("div", _hoisted_147, [
                  _createElementVNode("div", _hoisted_148, [
                    _createElementVNode("div", _hoisted_149, _toDisplayString(t('recent_files')), 1 /* TEXT */),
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
                    ]))], 8 /* PROPS */, _hoisted_150)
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
                        _createElementVNode("span", _hoisted_152, _toDisplayString(file.name), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_151)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_153, _toDisplayString(t('explorer') || 'Explorer'), 1 /* TEXT */),
            _createElementVNode("div", {
              role: "tree",
              "aria-label": t('folders')
            }, [
              _createVNode(_component_file_tree, {
                path: "",
                name: t('root_folder_short'),
                root: true,
                onClick: $event => (store.isMobile ? closeOffcanvas() : null)
              }, null, 8 /* PROPS */, ["name", "root", "onClick"])
            ], 8 /* PROPS */, _hoisted_154),
            _createElementVNode("div", _hoisted_155, [
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openSharedLinks,
                "data-testid": "shared-links-toggle"
              }, [
                _cache[63] || (_cache[63] = _createElementVNode("i", {
                  class: "ri-links-line me-2 nav-chip nav-chip--teal",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('shared_links') || 'Shared links'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_156),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent", {'bg-danger-subtle text-danger-emphasis': store.isTrashMode}]),
                onClick: toggleTrash,
                "data-testid": "trash-toggle",
                "data-bs-dismiss": "offcanvas",
                "data-bs-target": "#sidebarOffcanvas"
              }, [
                _cache[64] || (_cache[64] = _createElementVNode("i", {
                  class: "ri-delete-bin-line me-2 nav-chip nav-chip--red",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('trash') || 'Recycle Bin'), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_157),
              _createElementVNode("button", {
                type: "button",
                class: "file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent",
                onClick: openHelp
              }, [
                _cache[65] || (_cache[65] = _createElementVNode("i", {
                  class: "ri-question-line me-2 nav-chip nav-chip--purple",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('help') || 'Help') + " & " + _toDisplayString(t('keyboard_shortcuts') || 'Keyboard shortcuts'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_158)
            ])
          ])
        ], 8 /* PROPS */, _hoisted_126),
        _createCommentVNode(" Content "),
        _createElementVNode("main", {
          id: "contentArea",
          class: _normalizeClass(["content-area position-relative", {'has-selection-dock': store.selectedItems.length > 0}]),
          onClick: _withModifiers($event => {store.clearSelection(); hideContextMenu()}, ["stop"])
        }, [
          _createElementVNode("h1", _hoisted_160, _toDisplayString(breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder')), 1 /* TEXT */),
          (mobileSearchOpen && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_161, [
                _createElementVNode("div", _hoisted_162, [
                  _createElementVNode("div", _hoisted_163, [
                    _withDirectives(_createElementVNode("input", {
                      id: "mobileSearchInput",
                      type: "text",
                      class: "form-control",
                      placeholder: t('search_placeholder') || 'Search files...',
                      "aria-label": t('search_files') || 'Search files',
                      "onUpdate:modelValue": $event => ((store.searchQuery) = $event),
                      onInput: onSearchInput,
                      onKeyup: _withKeys(runSearch, ["enter"])
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_164), [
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
                        }, [...(_cache[66] || (_cache[66] = [
                          _createElementVNode("i", {
                            class: "ri-close-circle-line",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)
                        ]))], 8 /* PROPS */, _hoisted_165))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("button", {
                      class: "btn btn-outline-secondary",
                      type: "button",
                      onClick: runSearch,
                      "aria-label": t('search_files') || 'Search files'
                    }, [...(_cache[67] || (_cache[67] = [
                      _createElementVNode("i", {
                        class: "ri-search-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_166)
                  ]),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-outline-secondary btn-sm",
                    onClick: closeMobileSearch,
                    "aria-label": t('close') || 'Close',
                    title: t('close') || 'Close'
                  }, [...(_cache[68] || (_cache[68] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_167)
                ])
              ]))
            : _createCommentVNode("v-if", true),
          (store.activeQuery && !store.isTrashMode)
            ? (_openBlock(), _createElementBlock("div", _hoisted_168, [
                _cache[69] || (_cache[69] = _createElementVNode("i", {
                  class: "ri-search-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_169, _toDisplayString(t('search_results_count', { query: store.activeQuery, count: store.isLoading ? '…' : store.pagination.total })), 1 /* TEXT */),
                (store.cwd)
                  ? (_openBlock(), _createElementBlock("div", {
                      key: 0,
                      class: "btn-group btn-group-sm",
                      role: "group",
                      "aria-label": t('search_scope')
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: _normalizeClass(["btn btn-outline-secondary", { active: store.searchScope === 'all' }]),
                        "aria-pressed": store.searchScope === 'all' ? 'true' : 'false',
                        onClick: $event => (store.setSearchScope('all'))
                      }, _toDisplayString(t('search_scope_all')), 11 /* TEXT, CLASS, PROPS */, _hoisted_171),
                      _createElementVNode("button", {
                        type: "button",
                        class: _normalizeClass(["btn btn-outline-secondary", { active: store.searchScope === 'folder' }]),
                        "aria-pressed": store.searchScope === 'folder' ? 'true' : 'false',
                        onClick: $event => (store.setSearchScope('folder'))
                      }, _toDisplayString(t('search_scope_folder', { name: breadcrumbs[breadcrumbs.length - 1]?.name })), 11 /* TEXT, CLASS, PROPS */, _hoisted_172)
                    ], 8 /* PROPS */, _hoisted_170))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link btn-sm p-0",
                  onClick: clearSearch
                }, _toDisplayString(t('clear_search') || 'Clear search'), 9 /* TEXT, PROPS */, _hoisted_173)
              ]))
            : _createCommentVNode("v-if", true),
          (store.isLoading)
            ? (_openBlock(), _createElementBlock("div", _hoisted_174, [
                _createElementVNode("div", {
                  class: "spinner-border text-primary",
                  role: "status",
                  "aria-label": t('loading')
                }, null, 8 /* PROPS */, _hoisted_175)
              ]))
            : (store.error)
              ? (_openBlock(), _createElementBlock("div", _hoisted_176, [
                  _cache[72] || (_cache[72] = _createElementVNode("i", {
                    class: "ri-error-warning-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_177, _toDisplayString(store.error), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-danger btn-sm btn-icon-label",
                    onClick: reload
                  }, [
                    _cache[70] || (_cache[70] = _createElementVNode("i", {
                      class: "ri-refresh-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('try_again')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_178),
                  (store.cwd)
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "btn btn-outline-danger btn-sm btn-icon-label",
                        onClick: $event => (goToPath(''))
                      }, [
                        _cache[71] || (_cache[71] = _createElementVNode("i", {
                          class: "ri-home-4-line",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("span", null, _toDisplayString(t('open_root_folder')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_179))
                    : _createCommentVNode("v-if", true)
                ]))
              : (_openBlock(), _createElementBlock("div", _hoisted_180, [
                  (filteredFiles.length === 0)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_181, [
                        _createCommentVNode(" Icon with background circle "),
                        _createElementVNode("div", _hoisted_182, [
                          _createElementVNode("i", {
                            class: _normalizeClass([emptyStateIcon, "empty-state-icon-glyph"])
                          }, null, 2 /* CLASS */)
                        ]),
                        _createCommentVNode(" Title "),
                        _createElementVNode("h2", _hoisted_183, _toDisplayString(emptyStateTitle), 1 /* TEXT */),
                        _createCommentVNode(" Subtitle/Description "),
                        _createElementVNode("p", _hoisted_184, _toDisplayString(emptyStateDescription), 1 /* TEXT */),
                        _createCommentVNode(" CTA for Search (Clear) or first-run / empty folder actions "),
                        (store.searchQuery)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              class: "btn btn-outline-primary btn-sm px-3",
                              onClick: clearSearch
                            }, [
                              _cache[73] || (_cache[73] = _createElementVNode("i", { class: "ri-close-circle-line me-1" }, null, -1 /* CACHED */)),
                              _createTextVNode(" " + _toDisplayString(t('clear_search') || 'Clear search'), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_185))
                          : (!store.isTrashMode)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_186, [
                                (can('upload'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 0,
                                      type: "button",
                                      class: "btn btn-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('upload')),
                                      "data-testid": "empty-upload"
                                    }, [
                                      _cache[74] || (_cache[74] = _createElementVNode("i", {
                                        class: "ri-upload-cloud-2-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('upload_files') || 'Upload files'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_187))
                                  : _createCommentVNode("v-if", true),
                                (can('new-folder'))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 1,
                                      type: "button",
                                      class: "btn btn-outline-primary btn-sm btn-icon-label",
                                      onClick: $event => (run('new-folder')),
                                      "data-testid": "empty-create-folder"
                                    }, [
                                      _cache[75] || (_cache[75] = _createElementVNode("i", {
                                        class: "ri-folder-add-line",
                                        "aria-hidden": "true"
                                      }, null, -1 /* CACHED */)),
                                      _createElementVNode("span", null, _toDisplayString(t('new_folder') || 'New folder'), 1 /* TEXT */)
                                    ], 8 /* PROPS */, _hoisted_188))
                                  : _createCommentVNode("v-if", true)
                              ]))
                            : _createCommentVNode("v-if", true),
                        (!store.searchQuery && can('upload'))
                          ? (_openBlock(), _createElementBlock("p", _hoisted_189, _toDisplayString(t('empty_dir_hint', 'You can also drag files here to upload them.')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ]))
                    : (_openBlock(), _createElementBlock("div", _hoisted_190, [
                        (store.cwd)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_191, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-sm btn-icon-label mobile-up-btn",
                                onClick: goUp,
                                title: t('up_one_level') || 'Up one level',
                                "aria-label": t('up_one_level') || 'Up one level'
                              }, [
                                _cache[76] || (_cache[76] = _createElementVNode("i", {
                                  class: "ri-arrow-left-s-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createElementVNode("span", null, _toDisplayString(t('up_one_level') || 'Up one level'), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_192)
                            ]))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", {
                          class: _normalizeClass([containerClass, "position-relative"]),
                          role: "grid",
                          "aria-multiselectable": "true",
                          "aria-label": t('files_list_label')
                        }, [
                          _createCommentVNode(" Header for List View "),
                          (store.viewMode === 'list')
                            ? (_openBlock(), _createElementBlock("div", _hoisted_194, [
                                _createElementVNode("div", _hoisted_195, [
                                  _cache[77] || (_cache[77] = _createElementVNode("div", {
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
                                    ], 8 /* PROPS */, _hoisted_197)
                                  ], 8 /* PROPS */, _hoisted_196),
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
                                    ], 8 /* PROPS */, _hoisted_199)
                                  ], 8 /* PROPS */, _hoisted_198),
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
                                    ], 8 /* PROPS */, _hoisted_201)
                                  ], 8 /* PROPS */, _hoisted_200)
                                ])
                              ]))
                            : _createCommentVNode("v-if", true),
                          _createCommentVNode(" File Loop "),
                          _createElementVNode("div", _hoisted_202, [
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
                                _createElementVNode("div", _hoisted_203, [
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
                                      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_204))
                                    : (_openBlock(), _createElementBlock("i", {
                                        key: 1,
                                        class: _normalizeClass(getIcon(file)),
                                        "aria-hidden": "true"
                                      }, null, 2 /* CLASS */)),
                                  (store.selectionMode)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_205, [
                                        _createElementVNode("i", {
                                          class: _normalizeClass(isSelected(file) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-blank-circle-line')
                                        }, null, 2 /* CLASS */)
                                      ]))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createElementVNode("div", {
                                  class: "file-name",
                                  role: "gridcell",
                                  title: file.name
                                }, [
                                  _createElementVNode("span", _hoisted_207, _toDisplayString(file.name), 1 /* TEXT */),
                                  (file.is_shared)
                                    ? (_openBlock(), _createElementBlock("span", {
                                        key: 0,
                                        class: "shared-pill",
                                        title: t('share_status_shared') || 'Shared'
                                      }, [
                                        _cache[78] || (_cache[78] = _createElementVNode("i", {
                                          class: "ri-share-forward-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_209, _toDisplayString(t('shared_badge_label') || 'Shared'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_208))
                                    : _createCommentVNode("v-if", true),
                                  (file.is_mount && file.is_external)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_210, _toDisplayString(t('mount') || 'Mount'), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (file.type === 'dir')
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 2,
                                        type: "button",
                                        class: "folder-open-btn d-md-none",
                                        onClick: _withModifiers($event => (open(file)), ["stop"]),
                                        "aria-label": (t('open') || 'Open') + ': ' + file.name,
                                        title: t('open') || 'Open'
                                      }, [...(_cache[79] || (_cache[79] = [
                                        _createElementVNode("i", {
                                          class: "ri-arrow-right-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)
                                      ]))], 8 /* PROPS */, _hoisted_211))
                                    : _createCommentVNode("v-if", true),
                                  (store.viewMode === 'list' && !store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_212, _toDisplayString(mobileMetaLine(file)), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  (store.searchQuery && file.path)
                                    ? (_openBlock(), _createElementBlock("div", {
                                        key: 4,
                                        class: "file-result-path text-muted text-truncate",
                                        title: '/' + file.path
                                      }, "/" + _toDisplayString(file.path), 9 /* TEXT, PROPS */, _hoisted_213))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_214, [
                                        _createElementVNode("div", _hoisted_215, _toDisplayString(trashExpiryLabel(file)), 1 /* TEXT */),
                                        _createElementVNode("div", {
                                          class: "text-truncate",
                                          title: '/' + (file.originalPath || file.name)
                                        }, "/" + _toDisplayString(file.originalPath || file.name), 9 /* TEXT, PROPS */, _hoisted_216),
                                        (file.deletedAt)
                                          ? (_openBlock(), _createElementBlock("div", _hoisted_217, _toDisplayString(formatDate(file.deletedAt)), 1 /* TEXT */))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    : _createCommentVNode("v-if", true),
                                  (store.isTrashMode && permitted('restore'))
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 6,
                                        type: "button",
                                        class: "btn btn-link btn-sm p-0 text-success trash-restore-btn",
                                        onClick: _withModifiers($event => (restoreTrashItem(file)), ["stop"]),
                                        "aria-label": (t('restore') || 'Restore') + ': ' + file.name,
                                        title: t('restore') || 'Restore'
                                      }, [
                                        _cache[80] || (_cache[80] = _createElementVNode("i", {
                                          class: "ri-restart-line me-1",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)),
                                        _createElementVNode("span", _hoisted_219, _toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_218))
                                    : _createCommentVNode("v-if", true)
                                ], 8 /* PROPS */, _hoisted_206),
                                _createCommentVNode(" List View Meta "),
                                (store.viewMode === 'list')
                                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                      _createElementVNode("div", _hoisted_220, _toDisplayString(formatSize(file.size)), 1 /* TEXT */),
                                      _createElementVNode("div", _hoisted_221, _toDisplayString(formatDate(file.mtime)), 1 /* TEXT */)
                                    ], 64 /* STABLE_FRAGMENT */))
                                  : _createCommentVNode("v-if", true),
                                (store.viewMode === 'grid' && !store.isTrashMode && file.type !== 'dir' && file.size)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_222, _toDisplayString(formatSize(file.size)), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true)
                              ], 42 /* CLASS, PROPS, NEED_HYDRATION */, ["tabindex", "aria-selected", "data-file-name", "data-file-path", "onDragstart", "onDragend", "onDragover", "onDragleave", "onDrop", "onClick", "onTouchstartPassive", "onTouchmovePassive", "onTouchend", "onTouchcancel", "onDblclick", "onContextmenu", "onFocus", "onKeydown"]))
                              _item.memo = _memo
                              return _item
                            }, _cache, 0), 128 /* KEYED_FRAGMENT */))
                          ])
                        ], 10 /* CLASS, PROPS */, _hoisted_193)
                      ]))
                ]))
        ], 10 /* CLASS, PROPS */, _hoisted_159),
        (detailsPaneOpen && store.isMobile)
          ? (_openBlock(), _createElementBlock("div", {
              key: 1,
              class: "details-backdrop d-lg-none",
              onClick: closeDetailsPane
            }, null, 8 /* PROPS */, _hoisted_223))
          : _createCommentVNode("v-if", true),
        detailsPaneOpen
          ? (_openBlock(), _createElementBlock("aside", {
              key: 2,
              class: "details-pane p-3",
              "aria-labelledby": "detailsPaneTitle",
              onClick: _withModifiers(() => {}, ["stop"])
            }, [
              _createElementVNode("div", _hoisted_225, [
                _createElementVNode("h2", _hoisted_226, _toDisplayString(t('details')), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeDetailsPane,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_227)
              ]),
              (!detailsItem)
                ? (_openBlock(), _createElementBlock("div", _hoisted_228, [
                    _cache[81] || (_cache[81] = _createElementVNode("i", {
                      class: "ri-information-line d-block fs-2 mb-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(" " + _toDisplayString(t('details_empty')), 1 /* TEXT */)
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_229, [
                    _createElementVNode("div", _hoisted_230, [
                      (!detailsItem.isBulk && isImage(detailsItem))
                        ? (_openBlock(), _createElementBlock("img", {
                            key: 0,
                            src: getThumbUrl(detailsItem),
                            class: "w-100 h-100 object-fit-cover",
                            alt: detailsItem.name
                          }, null, 8 /* PROPS */, _hoisted_231))
                        : (_openBlock(), _createElementBlock("i", {
                            key: 1,
                            class: _normalizeClass([getIcon(detailsItem), "details-preview-icon"]),
                            "aria-hidden": "true"
                          }, null, 2 /* CLASS */))
                    ]),
                    _createElementVNode("div", _hoisted_232, [
                      _createElementVNode("div", _hoisted_233, [
                        _createElementVNode("div", _hoisted_234, _toDisplayString(detailsItem.name), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_235, "/" + _toDisplayString(detailsItem.path), 1 /* TEXT */)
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
                          ], 8 /* PROPS */, _hoisted_236))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _createElementVNode("dl", _hoisted_237, [
                      _createElementVNode("dt", _hoisted_238, _toDisplayString(t('type')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-8 text-truncate",
                        title: detailsItem.mime || ''
                      }, _toDisplayString(detailsTypeLabel), 9 /* TEXT, PROPS */, _hoisted_239),
                      (detailsItem.type !== 'dir' && detailsItem.type !== 'multiple')
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                            _createElementVNode("dt", _hoisted_240, _toDisplayString(t('size')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_241, _toDisplayString(formatSize(detailsItem.size || 0) || '—'), 1 /* TEXT */)
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("dt", _hoisted_242, _toDisplayString(t('date')), 1 /* TEXT */),
                      _createElementVNode("dd", _hoisted_243, _toDisplayString(detailsItem.mtime ? formatDate(detailsItem.mtime) : '-'), 1 /* TEXT */),
                      _createElementVNode("dt", _hoisted_244, _toDisplayString(t('perms')), 1 /* TEXT */),
                      _createElementVNode("dd", {
                        class: "col-8",
                        title: detailsItem.perms || ''
                      }, _toDisplayString(detailsPermissionsLabel), 9 /* TEXT, PROPS */, _hoisted_245),
                      (!detailsItem.isBulk)
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                            _createElementVNode("dt", _hoisted_246, _toDisplayString(t('share')), 1 /* TEXT */),
                            _createElementVNode("dd", _hoisted_247, [
                              _createElementVNode("span", {
                                class: _normalizeClass(["badge", detailsItem.is_shared ? 'text-bg-primary' : 'text-bg-secondary'])
                              }, _toDisplayString(detailsShareLabel), 3 /* TEXT, CLASS */)
                            ])
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true)
                    ]),
                    (!detailsItem.isBulk && detailsItem.type === 'dir' && detailsItem.path && !store.isTrashMode)
                      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                          _createElementVNode("div", _hoisted_248, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                  ? (_openBlock(), _createElementBlock("i", _hoisted_251))
                                  : _createCommentVNode("v-if", true)
                              ], 10 /* CLASS, PROPS */, _hoisted_250))
                            }), 128 /* KEYED_FRAGMENT */))
                          ], 8 /* PROPS */, _hoisted_249)
                        ], 64 /* STABLE_FRAGMENT */))
                      : _createCommentVNode("v-if", true),
                    _createElementVNode("div", _hoisted_252, [
                      (can('edit'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 0,
                            class: "btn btn-primary btn-sm",
                            onClick: $event => (run('edit')),
                            "data-testid": "details-edit"
                          }, [
                            _cache[82] || (_cache[82] = _createElementVNode("i", {
                              class: "ri-file-edit-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_253))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("button", {
                        class: "btn btn-outline-primary btn-sm",
                        onClick: $event => (run('properties')),
                        disabled: !can('properties')
                      }, [
                        _cache[83] || (_cache[83] = _createElementVNode("i", {
                          class: "ri-information-line me-1",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_254),
                      (can('share'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 1,
                            class: "btn btn-outline-primary btn-sm",
                            onClick: $event => (run('share'))
                          }, [
                            _cache[84] || (_cache[84] = _createElementVNode("i", {
                              class: "ri-share-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_255))
                        : _createCommentVNode("v-if", true)
                    ])
                  ]))
            ], 8 /* PROPS */, _hoisted_224))
          : _createCommentVNode("v-if", true)
      ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_124),
      _createCommentVNode(" Footer: selection dock floats above the status bar, so selecting never shifts the file list "),
      _createElementVNode("div", _hoisted_256, [
        _createCommentVNode(" The open details cover a small screen and offer their own actions. "),
        (store.selectedItems.length > 0 && !(detailsPaneOpen && store.isMobile))
          ? (_openBlock(), _createElementBlock("div", {
              key: 0,
              class: "selection-dock",
              role: "region",
              "aria-label": t('selection_bar_label'),
              "data-testid": "selection-dock"
            }, [
              _createElementVNode("div", _hoisted_258, [
                _cache[85] || (_cache[85] = _createElementVNode("i", {
                  class: "ri-checkbox-multiple-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(t('selected_count', {count: store.selectedItems.length})), 1 /* TEXT */)
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-link btn-sm selection-dock-clear",
                onClick: $event => (store.clearSelection()),
                "aria-label": t('clear_selection'),
                title: t('clear_selection')
              }, [
                _cache[86] || (_cache[86] = _createElementVNode("i", {
                  class: "ri-close-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_260, _toDisplayString(t('clear_selection_short') || 'Clear'), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_259),
              _cache[94] || (_cache[94] = _createElementVNode("div", {
                class: "selection-dock-divider",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_261, [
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
                            _cache[87] || (_cache[87] = _createElementVNode("i", {
                              class: "ri-restart-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_263, _toDisplayString(t('restore')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_262))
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
                            _cache[88] || (_cache[88] = _createElementVNode("i", {
                              class: "ri-delete-bin-2-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_265, _toDisplayString(t('delete_perm')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_264))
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
                            _cache[89] || (_cache[89] = _createElementVNode("i", {
                              class: "ri-download-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_267, _toDisplayString(t('download')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_266))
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
                            _cache[90] || (_cache[90] = _createElementVNode("i", {
                              class: "ri-file-edit-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_269, _toDisplayString(t('edit')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_268))
                        : _createCommentVNode("v-if", true),
                      (can('copy'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 2,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label",
                            onClick: $event => (run('copy')),
                            "aria-label": t('copy'),
                            "data-testid": "selection-copy"
                          }, [
                            _cache[91] || (_cache[91] = _createElementVNode("i", {
                              class: "ri-file-copy-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_271, _toDisplayString(t('copy')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_270))
                        : _createCommentVNode("v-if", true),
                      (can('cut'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 3,
                            type: "button",
                            class: "btn btn-outline-secondary btn-sm btn-icon-label",
                            onClick: $event => (run('cut')),
                            "aria-label": t('cut')
                          }, [
                            _cache[92] || (_cache[92] = _createElementVNode("i", {
                              class: "ri-scissors-cut-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_273, _toDisplayString(t('cut')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_272))
                        : _createCommentVNode("v-if", true),
                      (permitted('delete'))
                        ? (_openBlock(), _createElementBlock("button", {
                            key: 4,
                            type: "button",
                            class: "btn btn-outline-danger btn-sm btn-icon-label",
                            onClick: $event => (run('delete')),
                            disabled: !can('delete'),
                            "aria-label": t('delete'),
                            "data-testid": "selection-delete"
                          }, [
                            _cache[93] || (_cache[93] = _createElementVNode("i", {
                              class: "ri-delete-bin-line",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createElementVNode("span", _hoisted_275, _toDisplayString(t('delete')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_274))
                        : _createCommentVNode("v-if", true)
                    ], 64 /* STABLE_FRAGMENT */))
              ])
            ], 8 /* PROPS */, _hoisted_257))
          : (store.isMobile && !detailsPaneOpen && !store.isTrashMode && permitted('paste') && store.clipboard.items.length > 0)
            ? (_openBlock(), _createElementBlock("div", {
                key: 1,
                class: "selection-dock paste-dock",
                role: "region",
                "aria-label": t('clipboard'),
                "data-testid": "paste-dock"
              }, [
                _createElementVNode("div", _hoisted_277, [
                  _createElementVNode("span", null, _toDisplayString(store.clipboard.items.length === 1 ? t('clipboard_count_one') : t('clipboard_count', { count: store.clipboard.items.length })), 1 /* TEXT */)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-link btn-sm selection-dock-clear",
                  onClick: clearClipboard,
                  "aria-label": t('clipboard_clear'),
                  title: t('clipboard_clear')
                }, [...(_cache[95] || (_cache[95] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_278),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm btn-icon-label",
                  disabled: !can('paste'),
                  onClick: $event => (run('paste')),
                  "data-testid": "paste-here"
                }, [
                  _cache[96] || (_cache[96] = _createElementVNode("i", {
                    class: "ri-clipboard-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", null, _toDisplayString(t('paste_here')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_279)
              ], 8 /* PROPS */, _hoisted_276))
            : _createCommentVNode("v-if", true),
        _createCommentVNode(" Status Bar "),
        _createElementVNode("div", _hoisted_280, [
          _createElementVNode("div", _hoisted_281, [
            _createElementVNode("span", _hoisted_282, "v" + _toDisplayString(appVersion), 1 /* TEXT */),
            _createElementVNode("span", null, _toDisplayString(itemsCountLabel), 1 /* TEXT */),
            _createElementVNode("span", _hoisted_283, "(" + _toDisplayString(connectionMode === 'local' ? t('local_fs') : connectionMode.toUpperCase()) + ")", 1 /* TEXT */)
          ]),
          (!store.isTrashMode && !store.activeQuery && store.pagination.total > store.pagination.pageSize)
            ? (_openBlock(), _createElementBlock("div", _hoisted_284, [
                _createElementVNode("nav", { "aria-label": t('file_list_pagination') || 'File list pagination' }, [
                  _createElementVNode("ul", _hoisted_286, [
                    _createElementVNode("li", {
                      class: _normalizeClass(["page-item", {disabled: store.pagination.page <= 1}])
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "page-link d-flex align-items-center",
                        onClick: $event => (changePage(-1)),
                        "aria-label": t('previous_page') || 'Previous page'
                      }, [
                        _cache[97] || (_cache[97] = _createElementVNode("i", { class: "ri-arrow-left-s-line" }, null, -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_288, _toDisplayString(t('prev')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_287)
                    ], 2 /* CLASS */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(paginationPages, (p) => {
                      return (_openBlock(), _createElementBlock("li", {
                        key: p.key,
                        class: _normalizeClass(["page-item", {active: p.type === 'page' && p.number === store.pagination.page, disabled: p.type === 'ellipsis'}])
                      }, [
                        (p.type === 'ellipsis')
                          ? (_openBlock(), _createElementBlock("span", _hoisted_289, "…"))
                          : (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "page-link",
                              "aria-current": p.number === store.pagination.page ? 'page' : null,
                              onClick: $event => (goToPage(p.number))
                            }, _toDisplayString(p.number), 9 /* TEXT, PROPS */, _hoisted_290))
                      ], 2 /* CLASS */))
                    }), 128 /* KEYED_FRAGMENT */)),
                    _createElementVNode("li", {
                      class: _normalizeClass(["page-item", {disabled: store.pagination.page >= totalPages}])
                    }, [
                      _createElementVNode("button", {
                        type: "button",
                        class: "page-link d-flex align-items-center",
                        onClick: $event => (changePage(1)),
                        "aria-label": t('next_page') || 'Next page'
                      }, [
                        _createElementVNode("span", _hoisted_292, _toDisplayString(t('next')), 1 /* TEXT */),
                        _cache[98] || (_cache[98] = _createElementVNode("i", { class: "ri-arrow-right-s-line" }, null, -1 /* CACHED */))
                      ], 8 /* PROPS */, _hoisted_291)
                    ], 2 /* CLASS */)
                  ])
                ], 8 /* PROPS */, _hoisted_285),
                _createElementVNode("span", _hoisted_293, _toDisplayString(t('page_info', {current: store.pagination.page, total: totalPages})), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_294, [
            _createElementVNode("label", _hoisted_295, _toDisplayString(t('rows_per_page') || 'Rows per page'), 1 /* TEXT */),
            _createElementVNode("select", {
              id: "pageSizeSelect",
              class: "form-select form-select-sm w-auto",
              "aria-label": t('rows_per_page') || 'Rows per page',
              value: store.pagination.pageSize,
              onChange: $event => (setPageSize($event))
            }, [...(_cache[99] || (_cache[99] = [
              _createElementVNode("option", { value: "25" }, "25", -1 /* CACHED */),
              _createElementVNode("option", { value: "50" }, "50", -1 /* CACHED */),
              _createElementVNode("option", { value: "100" }, "100", -1 /* CACHED */),
              _createElementVNode("option", { value: "200" }, "200", -1 /* CACHED */)
            ]))], 40 /* PROPS, NEED_HYDRATION */, _hoisted_296)
          ])
        ])
      ]),
      _createCommentVNode(" Modals "),
      _createCommentVNode(" Editor Modal "),
      _createElementVNode("div", _hoisted_297, [
        _createElementVNode("div", _hoisted_298, [
          _createElementVNode("div", _hoisted_299, [
            _createElementVNode("div", _hoisted_300, [
              _createElementVNode("h2", _hoisted_301, [
                editorFile
                  ? (_openBlock(), _createElementBlock("i", {
                      key: 0,
                      class: _normalizeClass(getIcon(editorFile)),
                      "aria-hidden": "true"
                    }, null, 2 /* CLASS */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("span", _hoisted_302, _toDisplayString(t(editorReadOnly ? 'viewing' : 'editing', {name: editorFile?.name})), 1 /* TEXT */),
                _cache[100] || (_cache[100] = _createTextVNode(" ", -1 /* CACHED */)),
                editorDirty
                  ? (_openBlock(), _createElementBlock("span", _hoisted_303, _toDisplayString(t('unsaved_changes') || 'Unsaved changes'), 1 /* TEXT */))
                  : editorSaveStatus
                    ? (_openBlock(), _createElementBlock("span", _hoisted_304, _toDisplayString(editorSaveStatus), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_305)
            ]),
            _createElementVNode("div", _hoisted_306, [
              editorLoading
                ? (_openBlock(), _createElementBlock("div", _hoisted_307, [
                    _cache[101] || (_cache[101] = _createElementVNode("span", {
                      class: "spinner-border spinner-border-sm",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", _hoisted_308, _toDisplayString(t('editor_loading') || 'Loading editor…'), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true),
              _cache[102] || (_cache[102] = _createElementVNode("div", {
                id: "aceEditor",
                class: "h-100 w-100"
              }, null, -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_309, _toDisplayString(editorSaveStatus), 1 /* TEXT */)
            ]),
            (!editorReadOnly)
              ? (_openBlock(), _createElementBlock("div", _hoisted_310, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    disabled: editorLoading || !editorDirty,
                    onClick: saveFile
                  }, _toDisplayString(t('save')), 9 /* TEXT, PROPS */, _hoisted_311)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      _createCommentVNode(" Diff Modal "),
      _createElementVNode("div", _hoisted_312, [
        _createElementVNode("div", _hoisted_313, [
          _createElementVNode("div", _hoisted_314, [
            _createElementVNode("div", _hoisted_315, [
              _createElementVNode("h2", _hoisted_316, _toDisplayString(t('compare_files_title') || 'Compare Files'), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_317)
            ]),
            _createElementVNode("div", _hoisted_318, [
              _createElementVNode("div", _hoisted_319, [
                _createElementVNode("div", _hoisted_320, [
                  _cache[103] || (_cache[103] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.left), 1 /* TEXT */)
                ]),
                _createElementVNode("div", _hoisted_321, [
                  _cache[104] || (_cache[104] = _createElementVNode("i", {
                    class: "ri-file-text-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(diffNames.right), 1 /* TEXT */)
                ])
              ]),
              (diffNames.identical)
                ? (_openBlock(), _createElementBlock("p", _hoisted_322, _toDisplayString(t('diff_identical')), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _cache[105] || (_cache[105] = _createElementVNode("div", { id: "diffViewer" }, null, -1 /* CACHED */))
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Preview Modal "),
      _createElementVNode("div", _hoisted_323, [
        _createElementVNode("div", _hoisted_324, [
          _createElementVNode("div", _hoisted_325, [
            _createElementVNode("div", _hoisted_326, [
              _createElementVNode("h2", _hoisted_327, _toDisplayString(previewState.filename), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close btn-close-white",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_328)
            ]),
            _createElementVNode("div", _hoisted_329, [
              _createCommentVNode(" Image "),
              (previewState.type === 'image')
                ? (_openBlock(), _createElementBlock("img", {
                    key: 0,
                    src: previewState.src,
                    class: "img-fluid rounded max-h-90vh",
                    alt: previewState.filename
                  }, null, 8 /* PROPS */, _hoisted_330))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Video "),
              (previewState.type === 'video')
                ? (_openBlock(), _createElementBlock("video", {
                    key: 1,
                    src: previewState.src,
                    controls: "",
                    autoplay: "",
                    class: "w-100 max-h-90vh"
                  }, null, 8 /* PROPS */, _hoisted_331))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Audio "),
              (previewState.type === 'audio')
                ? (_openBlock(), _createElementBlock("div", _hoisted_332, [
                    _cache[106] || (_cache[106] = _createElementVNode("i", { class: "ri-music-2-line fs-1 text-white-50 d-block mb-3" }, null, -1 /* CACHED */)),
                    _createElementVNode("audio", {
                      src: previewState.src,
                      controls: "",
                      autoplay: "",
                      class: "w-100"
                    }, null, 8 /* PROPS */, _hoisted_333)
                  ]))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" PDF "),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("iframe", {
                    key: 3,
                    src: previewState.src,
                    title: previewState.filename,
                    class: "w-100 preview-pdf-frame"
                  }, null, 8 /* PROPS */, _hoisted_334))
                : _createCommentVNode("v-if", true),
              _createCommentVNode(" Controls "),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 4,
                    class: "btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle",
                    onClick: _withModifiers(prevPreview, ["stop"]),
                    disabled: previewState.index <= 0,
                    "aria-label": t('prev') || 'Previous'
                  }, [...(_cache[107] || (_cache[107] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-left-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_335))
                : _createCommentVNode("v-if", true),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 5,
                    class: "btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle",
                    onClick: _withModifiers(nextPreview, ["stop"]),
                    disabled: previewState.index >= previewState.list.length - 1,
                    "aria-label": t('next') || 'Next'
                  }, [...(_cache[108] || (_cache[108] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-right-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_336))
                : _createCommentVNode("v-if", true)
            ])
          ])
        ])
      ]),
      _createCommentVNode(" Properties Modal "),
      _createElementVNode("div", _hoisted_337, [
        _createElementVNode("div", _hoisted_338, [
          _createElementVNode("div", _hoisted_339, [
            _createElementVNode("div", _hoisted_340, [
              _createElementVNode("h2", _hoisted_341, _toDisplayString(t('properties')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_342)
            ]),
            propFile
              ? (_openBlock(), _createElementBlock("div", _hoisted_343, [
                  _createElementVNode("div", _hoisted_344, [
                    _createElementVNode("i", {
                      class: _normalizeClass([getIcon(propFile), "icon-large"])
                    }, null, 2 /* CLASS */),
                    _createElementVNode("h3", _hoisted_345, _toDisplayString(propFile.name), 1 /* TEXT */)
                  ]),
                  _createElementVNode("section", _hoisted_346, [
                    _createElementVNode("h3", _hoisted_347, _toDisplayString(t('properties_metadata')), 1 /* TEXT */),
                    _createElementVNode("table", _hoisted_348, [
                      _createElementVNode("tbody", null, [
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('name')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(propFile.name), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('location')), 1 /* TEXT */),
                          _createElementVNode("td", null, "/" + _toDisplayString(propFile.path || propFile.originalPath || ''), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('size')), 1 /* TEXT */),
                          _createElementVNode("td", null, [
                            _createTextVNode(_toDisplayString(formatSize(propFile.size)) + " ", 1 /* TEXT */),
                            (propFile.type === 'dir')
                              ? (_openBlock(), _createElementBlock("button", {
                                  key: 0,
                                  class: "btn btn-link btn-sm p-0 ms-2 text-decoration-none",
                                  onClick: calcDirSize
                                }, [
                                  _cache[109] || (_cache[109] = _createElementVNode("i", {
                                    class: "ri-calculator-line",
                                    "aria-hidden": "true"
                                  }, null, -1 /* CACHED */)),
                                  _createTextVNode(" " + _toDisplayString(t('calculate')), 1 /* TEXT */)
                                ], 8 /* PROPS */, _hoisted_349))
                              : _createCommentVNode("v-if", true)
                          ])
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('type')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.mime || '' }, _toDisplayString(friendlyTypeLabel(propFile)), 9 /* TEXT, PROPS */, _hoisted_350)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('date')), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(formatDate(propFile.mtime)), 1 /* TEXT */)
                        ]),
                        _createElementVNode("tr", null, [
                          _createElementVNode("th", null, _toDisplayString(t('perms')), 1 /* TEXT */),
                          _createElementVNode("td", { title: propFile.perms || '' }, _toDisplayString(friendlyPermissions(propFile.perms)), 9 /* TEXT, PROPS */, _hoisted_351)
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
                    ? (_openBlock(), _createElementBlock("details", _hoisted_352, [
                        _createElementVNode("summary", _hoisted_353, [
                          _cache[110] || (_cache[110] = _createElementVNode("i", {
                            class: "ri-shield-keyhole-line text-warning-emphasis fs-5",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(t('properties_ownership_actions')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("div", _hoisted_354, _toDisplayString(t('properties_ownership_desc')), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_355, [
                          _createElementVNode("div", _hoisted_356, [
                            _createElementVNode("label", _hoisted_357, _toDisplayString(t('owner')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propOwner",
                              name: "owner",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.owner) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_358), [
                              [_vModelText, propFile.owner]
                            ])
                          ]),
                          _createElementVNode("div", _hoisted_359, [
                            _createElementVNode("label", _hoisted_360, _toDisplayString(t('group')), 1 /* TEXT */),
                            _withDirectives(_createElementVNode("input", {
                              id: "propGroup",
                              name: "group",
                              type: "text",
                              class: "form-control form-control-sm",
                              "onUpdate:modelValue": $event => ((propFile.group) = $event),
                              autocomplete: "off",
                              "aria-describedby": "propertiesOwnershipHelp"
                            }, null, 8 /* PROPS */, _hoisted_361), [
                              [_vModelText, propFile.group]
                            ])
                          ])
                        ]),
                        _createElementVNode("div", _hoisted_362, [
                          _withDirectives(_createElementVNode("input", {
                            class: "form-check-input",
                            type: "checkbox",
                            id: "propRecursive",
                            "onUpdate:modelValue": $event => ((propFile.recursive) = $event)
                          }, null, 8 /* PROPS */, _hoisted_363), [
                            [_vModelCheckbox, propFile.recursive]
                          ]),
                          _createElementVNode("label", _hoisted_364, _toDisplayString(t('apply_recursively')), 1 /* TEXT */)
                        ]),
                        (propFile.recursive)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_365, _toDisplayString(t('recursive_owner_warning')), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("div", _hoisted_366, [
                          _createElementVNode("div", _hoisted_367, _toDisplayString(propertiesTargetSummary), 1 /* TEXT */),
                          _createElementVNode("button", {
                            class: "btn btn-warning btn-sm",
                            type: "button",
                            onClick: saveChown
                          }, [
                            _cache[111] || (_cache[111] = _createElementVNode("i", {
                              class: "ri-shield-check-line me-1",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _createTextVNode(_toDisplayString(t('apply_owner_group')), 1 /* TEXT */)
                          ], 8 /* PROPS */, _hoisted_368)
                        ])
                      ]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ]),
      _createCommentVNode(" WebDAV Modal "),
      _createElementVNode("div", _hoisted_369, [
        _createElementVNode("div", _hoisted_370, [
          _createElementVNode("div", _hoisted_371, [
            _createElementVNode("div", _hoisted_372, [
              _createElementVNode("h2", _hoisted_373, _toDisplayString(t('webdav_connect')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                "aria-label": t('close') || 'Close'
              }, null, 8 /* PROPS */, _hoisted_374)
            ]),
            _createElementVNode("div", _hoisted_375, [
              _createElementVNode("p", _hoisted_376, _toDisplayString(t('webdav_help')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_377, [
                _createElementVNode("label", _hoisted_378, _toDisplayString(t('webdav_url')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_379, [
                  _createElementVNode("input", {
                    type: "text",
                    class: "form-control",
                    value: webDavUrl,
                    readonly: "",
                    id: "webdav_url_input"
                  }, null, 8 /* PROPS */, _hoisted_380),
                  _createElementVNode("button", {
                    class: "btn btn-outline-secondary",
                    onClick: copyWebDavUrl
                  }, [
                    _cache[112] || (_cache[112] = _createElementVNode("i", {
                      class: "ri-file-copy-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("span", null, _toDisplayString(t('webdav_copy_url')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_381)
                ])
              ]),
              _createElementVNode("div", _hoisted_382, [
                _createElementVNode("div", _hoisted_383, [
                  _createElementVNode("div", _hoisted_384, [
                    _createElementVNode("div", _hoisted_385, [
                      _cache[113] || (_cache[113] = _createElementVNode("i", {
                        class: "ri-windows-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_windows_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_386, _toDisplayString(t('webdav_windows_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_387, [
                  _createElementVNode("div", _hoisted_388, [
                    _createElementVNode("div", _hoisted_389, [
                      _cache[114] || (_cache[114] = _createElementVNode("i", {
                        class: "ri-apple-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_macos_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_390, _toDisplayString(t('webdav_macos_hint')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_391, [
                  _createElementVNode("div", _hoisted_392, [
                    _createElementVNode("div", _hoisted_393, [
                      _cache[115] || (_cache[115] = _createElementVNode("i", {
                        class: "ri-terminal-box-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('webdav_linux_title')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", _hoisted_394, _toDisplayString(t('webdav_linux_hint')), 1 /* TEXT */)
                  ])
                ])
              ]),
              _createElementVNode("div", _hoisted_395, [
                _cache[116] || (_cache[116] = _createElementVNode("i", {
                  class: "ri-key-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_credentials_note', {username: username})), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_396, [
                _cache[117] || (_cache[117] = _createElementVNode("i", {
                  class: "ri-shield-check-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(" " + _toDisplayString(t('webdav_https_note')), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_397, [
                _cache[118] || (_cache[118] = _createElementVNode("i", {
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
            ref: "userProfile"
          }, null, 512 /* NEED_PATCH */))
        : _createCommentVNode("v-if", true),
      (dialogComponents.shareModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.shareModal), {
            key: 3,
            ref: "shareModal",
            "transfer-available": transferAvailable,
            onTransfer: openTransferWithFile
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["transfer-available", "onTransfer"]))
        : _createCommentVNode("v-if", true),
      (dialogComponents.sharedLinksModal)
        ? (_openBlock(), _createBlock(_resolveDynamicComponent(dialogComponents.sharedLinksModal), {
            key: 4,
            ref: "sharedLinksModal",
            onEditShare: openShareFromRecord
          }, null, 40 /* PROPS, NEED_HYDRATION */, ["onEditShare"]))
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
              "aria-label": t('more_actions') || 'More actions'
            }, [
              _createElementVNode("div", _hoisted_400, [
                _createElementVNode("h2", _hoisted_401, _toDisplayString(t('more_actions') || 'More actions'), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn-close",
                  onClick: closeMobileActions,
                  "aria-label": t('close') || 'Close'
                }, null, 8 /* PROPS */, _hoisted_402)
              ]),
              _createElementVNode("div", _hoisted_403, [
                (!store.isTrashMode)
                  ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                      _createElementVNode("div", _hoisted_404, [
                        (can('download'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('download'))
                            }, [
                              _cache[119] || (_cache[119] = _createElementVNode("i", {
                                class: "ri-download-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('download')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_405))
                          : _createCommentVNode("v-if", true),
                        (can('edit'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 1,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('edit')),
                              "data-testid": "mobile-edit"
                            }, [
                              _cache[120] || (_cache[120] = _createElementVNode("i", {
                                class: "ri-file-edit-line act-ic act-ic--purple",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('edit')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_406))
                          : _createCommentVNode("v-if", true),
                        (can('share'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 2,
                              type: "button",
                              class: "btn btn-outline-primary btn-sm btn-icon-label",
                              onClick: $event => (run('share'))
                            }, [
                              _cache[121] || (_cache[121] = _createElementVNode("i", {
                                class: "ri-share-line act-ic act-ic--teal",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('share')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_407))
                          : _createCommentVNode("v-if", true),
                        (can('rename'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 3,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('rename'))
                            }, [
                              _cache[122] || (_cache[122] = _createElementVNode("i", {
                                class: "ri-edit-line act-ic act-ic--orange",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('rename')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_408))
                          : _createCommentVNode("v-if", true),
                        (can('delete'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 4,
                              type: "button",
                              class: "btn btn-outline-danger btn-sm btn-icon-label",
                              onClick: $event => (run('delete'))
                            }, [
                              _cache[123] || (_cache[123] = _createElementVNode("i", {
                                class: "ri-delete-bin-line",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('delete')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_409))
                          : _createCommentVNode("v-if", true),
                        (can('new-folder'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 5,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('new-folder'))
                            }, [
                              _cache[124] || (_cache[124] = _createElementVNode("i", {
                                class: "ri-folder-add-line act-ic act-ic--blue",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('new_folder')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_410))
                          : _createCommentVNode("v-if", true),
                        (can('paste'))
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 6,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              onClick: $event => (run('paste'))
                            }, [
                              _cache[125] || (_cache[125] = _createElementVNode("i", {
                                class: "ri-clipboard-line act-ic act-ic--green",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('paste')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_411))
                          : _createCommentVNode("v-if", true)
                      ]),
                      (store.selectedItems.length === 1 && store.selectedItems[0].type === 'dir' && store.selectedItems[0].path)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_412, [
                            _createElementVNode("div", _hoisted_413, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                    ? (_openBlock(), _createElementBlock("i", _hoisted_416))
                                    : _createCommentVNode("v-if", true)
                                ], 10 /* CLASS, PROPS */, _hoisted_415))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_414)
                          ]))
                        : _createCommentVNode("v-if", true),
                      (store.selectedItems.length === 0)
                        ? (_openBlock(), _createElementBlock("p", _hoisted_417, _toDisplayString(t('mobile_actions_select_hint', 'Select a file for more actions, or use the groups below.')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("details", _hoisted_418, [
                        _createElementVNode("summary", null, _toDisplayString(t('section_file') || 'File'), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_419, [
                          (can('properties'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('properties'))
                              }, [
                                _cache[126] || (_cache[126] = _createElementVNode("i", {
                                  class: "ri-information-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('properties')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_420))
                            : _createCommentVNode("v-if", true),
                          (can('perms'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 1,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('perms'))
                              }, [
                                _cache[127] || (_cache[127] = _createElementVNode("i", {
                                  class: "ri-lock-2-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('perms')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_421))
                            : _createCommentVNode("v-if", true),
                          (can('diff'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 2,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('diff'))
                              }, [
                                _cache[128] || (_cache[128] = _createElementVNode("i", {
                                  class: "ri-git-merge-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('compare') || 'Compare'), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_422))
                            : _createCommentVNode("v-if", true),
                          (can('history'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 3,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('history'))
                              }, [
                                _cache[129] || (_cache[129] = _createElementVNode("i", {
                                  class: "ri-history-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('version_history')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_423))
                            : _createCommentVNode("v-if", true)
                        ])
                      ]),
                      _createElementVNode("details", _hoisted_424, [
                        _createElementVNode("summary", null, _toDisplayString(t('section_archive') || 'Archive'), 1 /* TEXT */),
                        _createElementVNode("div", _hoisted_425, [
                          (can('archive'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('archive'))
                              }, [
                                _cache[130] || (_cache[130] = _createElementVNode("i", {
                                  class: "ri-file-zip-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('archive')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_426))
                            : _createCommentVNode("v-if", true),
                          (can('extract'))
                            ? (_openBlock(), _createElementBlock("button", {
                                key: 1,
                                type: "button",
                                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                onClick: $event => (run('extract'))
                              }, [
                                _cache[131] || (_cache[131] = _createElementVNode("i", {
                                  class: "ri-folder-zip-line",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(t('extract')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_427))
                            : _createCommentVNode("v-if", true)
                        ])
                      ])
                    ], 64 /* STABLE_FRAGMENT */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("details", {
                  class: "mobile-actions-group",
                  open: store.isTrashMode
                }, [
                  _createElementVNode("summary", null, _toDisplayString(t('section_view') || 'View'), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_429, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      onClick: $event => (store.toggleHidden())
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line'),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createTextVNode(_toDisplayString(t('show_hidden')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_430),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      onClick: $event => (store.toggleViewMode('grid'))
                    }, [
                      _cache[132] || (_cache[132] = _createElementVNode("i", {
                        class: "ri-grid-fill",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('grid_view') || 'Grid view'), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_431),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm btn-icon-label",
                      onClick: $event => (store.toggleViewMode('list'))
                    }, [
                      _cache[133] || (_cache[133] = _createElementVNode("i", {
                        class: "ri-list-check",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('list_view') || 'List view'), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_432)
                  ])
                ], 8 /* PROPS */, _hoisted_428)
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_399)
          ], 8 /* PROPS */, _hoisted_398))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Context Menu "),
      (contextMenu.visible)
        ? (_openBlock(), _createElementBlock("div", {
            key: 9,
            class: "dropdown-menu show context-menu",
            role: "menu",
            tabindex: "-1",
            "aria-label": t('more_actions'),
            onContextmenu: _withModifiers(() => {}, ["prevent"])
          }, [
            (!store.isTrashMode)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  (can('open'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('open'))
                      }, [
                        _cache[134] || (_cache[134] = _createElementVNode("i", {
                          class: "ri-folder-open-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('open') || 'Open'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_434))
                    : _createCommentVNode("v-if", true),
                  (can('edit'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 1,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item d-flex align-items-center",
                        onClick: $event => (run('edit')),
                        "data-testid": "context-edit"
                      }, [
                        _cache[135] || (_cache[135] = _createElementVNode("i", {
                          class: "ri-file-edit-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _cache[136] || (_cache[136] = _createTextVNode(" ", -1 /* CACHED */)),
                        _createElementVNode("span", _hoisted_436, _toDisplayString(t('edit') || 'Edit'), 1 /* TEXT */),
                        _cache[137] || (_cache[137] = _createElementVNode("kbd", { class: "ms-3" }, "E", -1 /* CACHED */))
                      ], 8 /* PROPS */, _hoisted_435))
                    : _createCommentVNode("v-if", true),
                  (can('download'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 2,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('download'))
                      }, [
                        _cache[138] || (_cache[138] = _createElementVNode("i", {
                          class: "ri-download-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('download')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_437))
                    : _createCommentVNode("v-if", true),
                  (can('share'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 3,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('share'))
                      }, [
                        _cache[139] || (_cache[139] = _createElementVNode("i", {
                          class: "ri-share-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('share_title') || 'Share'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_438))
                    : _createCommentVNode("v-if", true),
                  _cache[149] || (_cache[149] = _createElementVNode("div", {
                    class: "dropdown-divider",
                    role: "separator"
                  }, null, -1 /* CACHED */)),
                  (can('copy'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 4,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('copy'))
                      }, [
                        _cache[140] || (_cache[140] = _createElementVNode("i", {
                          class: "ri-file-copy-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('copy')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_439))
                    : _createCommentVNode("v-if", true),
                  (can('cut'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 5,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('cut'))
                      }, [
                        _cache[141] || (_cache[141] = _createElementVNode("i", {
                          class: "ri-scissors-cut-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('cut')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_440))
                    : _createCommentVNode("v-if", true),
                  (can('paste'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 6,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('paste'))
                      }, [
                        _cache[142] || (_cache[142] = _createElementVNode("i", {
                          class: "ri-clipboard-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('paste')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_441))
                    : _createCommentVNode("v-if", true),
                  _cache[150] || (_cache[150] = _createElementVNode("div", {
                    class: "dropdown-divider",
                    role: "separator"
                  }, null, -1 /* CACHED */)),
                  (can('rename'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 7,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('rename'))
                      }, [
                        _cache[143] || (_cache[143] = _createElementVNode("i", {
                          class: "ri-edit-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('rename')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_442))
                    : _createCommentVNode("v-if", true),
                  (can('perms'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 8,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('perms'))
                      }, [
                        _cache[144] || (_cache[144] = _createElementVNode("i", {
                          class: "ri-lock-2-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('perms')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_443))
                    : _createCommentVNode("v-if", true),
                  (can('properties'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 9,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('properties'))
                      }, [
                        _cache[145] || (_cache[145] = _createElementVNode("i", {
                          class: "ri-information-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_444))
                    : _createCommentVNode("v-if", true),
                  (can('history'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 10,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item",
                        onClick: $event => (run('history'))
                      }, [
                        _cache[146] || (_cache[146] = _createElementVNode("i", {
                          class: "ri-history-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('version_history') || 'Version History'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_445))
                    : _createCommentVNode("v-if", true),
                  (contextMenu.file && contextMenu.file.type === 'dir' && contextMenu.file.path)
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 11 }, [
                        _cache[147] || (_cache[147] = _createElementVNode("div", {
                          class: "dropdown-divider",
                          role: "separator"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("div", _hoisted_446, _toDisplayString(t('folder_color') || 'Folder colour'), 1 /* TEXT */),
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
                                ? (_openBlock(), _createElementBlock("i", _hoisted_449))
                                : _createCommentVNode("v-if", true)
                            ], 10 /* CLASS, PROPS */, _hoisted_448))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 8 /* PROPS */, _hoisted_447)
                      ], 64 /* STABLE_FRAGMENT */))
                    : _createCommentVNode("v-if", true),
                  _cache[151] || (_cache[151] = _createElementVNode("div", {
                    class: "dropdown-divider",
                    role: "separator"
                  }, null, -1 /* CACHED */)),
                  (can('delete'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 12,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item text-danger",
                        onClick: $event => (run('delete'))
                      }, [
                        _cache[148] || (_cache[148] = _createElementVNode("i", {
                          class: "ri-delete-bin-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('delete')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_450))
                    : _createCommentVNode("v-if", true)
                ], 64 /* STABLE_FRAGMENT */))
              : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                  (can('restore'))
                    ? (_openBlock(), _createElementBlock("button", {
                        key: 0,
                        type: "button",
                        role: "menuitem",
                        tabindex: "-1",
                        class: "dropdown-item text-success",
                        onClick: $event => (run('restore'))
                      }, [
                        _cache[152] || (_cache[152] = _createElementVNode("i", {
                          class: "ri-restart-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('restore') || 'Restore'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_451))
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
                        _cache[153] || (_cache[153] = _createElementVNode("i", {
                          class: "ri-information-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('properties')), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_452))
                    : _createCommentVNode("v-if", true),
                  _cache[155] || (_cache[155] = _createElementVNode("div", {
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
                        _cache[154] || (_cache[154] = _createElementVNode("i", {
                          class: "ri-delete-bin-2-line me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(" " + _toDisplayString(t('delete_perm') || 'Delete Permanently'), 1 /* TEXT */)
                      ], 8 /* PROPS */, _hoisted_453))
                    : _createCommentVNode("v-if", true)
                ], 64 /* STABLE_FRAGMENT */))
          ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_433))
        : _createCommentVNode("v-if", true)
    ], 64 /* STABLE_FRAGMENT */))
  }
}
})(Vue);
