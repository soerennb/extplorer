const sharedAppTemplateRender = ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = { class: "shared-header" }
const _hoisted_2 = { class: "shared-brand" }
const _hoisted_3 = ["src"]
const _hoisted_4 = ["src"]
const _hoisted_5 = { class: "h5 shared-title" }
const _hoisted_6 = { class: "shared-subtitle text-muted small" }
const _hoisted_7 = { class: "shared-meta" }
const _hoisted_8 = { class: "badge shared-meta-pill" }
const _hoisted_9 = {
  key: 0,
  class: "badge shared-meta-pill"
}
const _hoisted_10 = {
  key: 1,
  class: "badge shared-meta-pill"
}
const _hoisted_11 = {
  key: 2,
  class: "badge shared-meta-pill",
  "data-testid": "share-downloads-left"
}
const _hoisted_12 = {
  key: 3,
  class: "badge shared-meta-pill",
  "data-testid": "share-sender"
}
const _hoisted_13 = {
  key: 4,
  class: "badge shared-meta-pill"
}
const _hoisted_14 = {
  key: 0,
  class: "shared-message",
  "data-testid": "share-message"
}
const _hoisted_15 = {
  key: 0,
  class: "shared-actions"
}
const _hoisted_16 = ["href"]
const _hoisted_17 = { class: "file-list" }
const _hoisted_18 = {
  key: 0,
  class: "preview-box file-preview-box"
}
const _hoisted_19 = ["src", "alt"]
const _hoisted_20 = ["src"]
const _hoisted_21 = {
  key: 2,
  class: "file-preview-audio p-4 w-100"
}
const _hoisted_22 = ["src"]
const _hoisted_23 = ["src", "title"]
const _hoisted_24 = {
  key: 0,
  class: "text-center py-4 w-100"
}
const _hoisted_25 = ["aria-label"]
const _hoisted_26 = {
  key: 1,
  class: "file-preview-text"
}
const _hoisted_27 = {
  key: 2,
  class: "ri-file-text-line preview-icon",
  "aria-hidden": "true"
}
const _hoisted_28 = {
  key: 5,
  class: "ri-file-text-line preview-icon",
  "aria-hidden": "true"
}
const _hoisted_29 = { class: "file-preview-facts text-center" }
const _hoisted_30 = { class: "fw-semibold fs-5 mt-3 mb-1 text-break" }
const _hoisted_31 = { class: "text-muted mb-0" }
const _hoisted_32 = ["href"]
const _hoisted_33 = ["href"]
const _hoisted_34 = {
  key: 0,
  class: "text-center mt-5"
}
const _hoisted_35 = ["aria-label"]
const _hoisted_36 = {
  key: 1,
  class: "shared-empty",
  role: "alert"
}
const _hoisted_37 = { class: "fw-semibold text-body mb-1" }
const _hoisted_38 = { class: "small mb-3" }
const _hoisted_39 = ["onClick"]
const _hoisted_40 = { key: 2 }
const _hoisted_41 = {
  key: 0,
  class: "shared-upload-panel"
}
const _hoisted_42 = {
  class: "visually-hidden",
  role: "status"
}
const _hoisted_43 = { class: "small" }
const _hoisted_44 = {
  key: 0,
  class: "shared-upload-panel-note"
}
const _hoisted_45 = {
  key: 1,
  class: "fw-semibold mt-2 mb-0"
}
const _hoisted_46 = ["onDragenter", "onDragover", "onDragleave", "onDrop"]
const _hoisted_47 = { class: "shared-dropzone-title" }
const _hoisted_48 = { class: "shared-dropzone-subtitle" }
const _hoisted_49 = { class: "shared-upload-actions" }
const _hoisted_50 = ["disabled", "onClick"]
const _hoisted_51 = {
  key: 0,
  type: "button",
  class: "btn btn-outline-secondary btn-sm",
  disabled: ""
}
const _hoisted_52 = { class: "shared-upload-limits" }
const _hoisted_53 = { class: "badge shared-upload-limit-pill" }
const _hoisted_54 = {
  key: 0,
  class: "badge shared-upload-limit-pill"
}
const _hoisted_55 = {
  key: 1,
  class: "badge shared-upload-limit-pill"
}
const _hoisted_56 = {
  key: 2,
  class: "badge shared-upload-limit-pill"
}
const _hoisted_57 = {
  key: 0,
  class: "small fw-semibold mt-2 mb-0"
}
const _hoisted_58 = ["onChange"]
const _hoisted_59 = {
  key: 3,
  class: "alert alert-success small mt-2 mb-0 py-2"
}
const _hoisted_60 = {
  key: 4,
  class: "alert alert-danger small mt-2 mb-0 py-2",
  role: "alert"
}
const _hoisted_61 = {
  key: 5,
  class: "shared-upload-queue"
}
const _hoisted_62 = { class: "d-flex justify-content-between align-items-center mb-2" }
const _hoisted_63 = { class: "small text-muted" }
const _hoisted_64 = ["onClick"]
const _hoisted_65 = { class: "d-flex justify-content-between gap-3" }
const _hoisted_66 = { class: "flex-grow-1" }
const _hoisted_67 = { class: "shared-upload-queue-name" }
const _hoisted_68 = { class: "shared-upload-queue-meta" }
const _hoisted_69 = { class: "shared-upload-queue-status" }
const _hoisted_70 = { class: "shared-upload-queue-progress" }
const _hoisted_71 = ["aria-label", "aria-valuenow", "aria-valuetext"]
const _hoisted_72 = {
  key: 0,
  class: "small text-danger mt-1"
}
const _hoisted_73 = { class: "shared-breadcrumbs" }
const _hoisted_74 = ["onClick"]
const _hoisted_75 = {
  key: 0,
  class: "ri-home-5-line me-1"
}
const _hoisted_76 = {
  key: 0,
  class: "text-muted small"
}
const _hoisted_77 = { class: "shared-toolbar" }
const _hoisted_78 = { class: "shared-toolbar-left" }
const _hoisted_79 = { class: "input-group input-group-sm" }
const _hoisted_80 = ["onUpdate:modelValue", "placeholder", "aria-label"]
const _hoisted_81 = { class: "shared-toolbar-right" }
const _hoisted_82 = { class: "small text-muted" }
const _hoisted_83 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_84 = { value: "type_name" }
const _hoisted_85 = { value: "name" }
const _hoisted_86 = { value: "mtime_desc" }
const _hoisted_87 = { value: "mtime_asc" }
const _hoisted_88 = { value: "size_desc" }
const _hoisted_89 = { value: "size_asc" }
const _hoisted_90 = {
  class: "small text-muted",
  role: "status"
}
const _hoisted_91 = ["onClick", "title", "aria-label"]
const _hoisted_92 = { class: "file-item-name" }
const _hoisted_93 = { class: "file-name" }
const _hoisted_94 = { class: "file-submeta" }
const _hoisted_95 = {
  key: 0,
  class: "file-meta me-3"
}
const _hoisted_96 = ["title"]
const _hoisted_97 = { class: "file-actions" }
const _hoisted_98 = ["onClick", "title", "aria-label"]
const _hoisted_99 = ["onClick", "title", "aria-label"]
const _hoisted_100 = {
  key: 0,
  class: "shared-empty"
}
const _hoisted_101 = {
  key: 0,
  class: "mb-0"
}
const _hoisted_102 = {
  key: 1,
  class: "mb-0"
}
const _hoisted_103 = {
  class: "modal fade",
  id: "previewModal",
  tabindex: "-1",
  "aria-labelledby": "sharedPreviewModalTitle"
}
const _hoisted_104 = { class: "modal-dialog modal-xl modal-dialog-centered" }
const _hoisted_105 = { class: "modal-content bg-dark border-0 shadow-lg" }
const _hoisted_106 = { class: "modal-header border-0 py-2" }
const _hoisted_107 = {
  class: "h6 modal-title text-white",
  id: "sharedPreviewModalTitle"
}
const _hoisted_108 = {
  key: 0,
  class: "small text-white-50 ms-3 text-nowrap"
}
const _hoisted_109 = ["href", "aria-label", "title"]
const _hoisted_110 = ["href"]
const _hoisted_111 = ["aria-label"]
const _hoisted_112 = {
  key: 0,
  class: "preview-failed text-white p-5",
  role: "alert"
}
const _hoisted_113 = { class: "mb-3" }
const _hoisted_114 = ["href"]
const _hoisted_115 = ["src", "alt", "onError"]
const _hoisted_116 = ["src", "onError"]
const _hoisted_117 = {
  key: 3,
  class: "preview-audio py-5 w-100"
}
const _hoisted_118 = ["src", "onError"]
const _hoisted_119 = {
  key: 4,
  class: "preview-text",
  tabindex: "0"
}
const _hoisted_120 = ["src", "title"]
const _hoisted_121 = ["onClick", "aria-disabled", "aria-label"]
const _hoisted_122 = ["onClick", "aria-disabled", "aria-label"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, Fragment: _Fragment, withModifiers: _withModifiers, normalizeClass: _normalizeClass, renderList: _renderList, vModelText: _vModelText, withDirectives: _withDirectives, vModelSelect: _vModelSelect } = _Vue

    return (_openBlock(), _createElementBlock(_Fragment, null, [
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("div", null, [
          _createElementVNode("div", _hoisted_2, [
            _createElementVNode("img", {
              src: baseUrl + 'logo-compact.svg',
              width: "140",
              height: "35",
              alt: "eXtplorer 3",
              class: "shared-logo shared-logo-light"
            }, null, 8 /* PROPS */, _hoisted_3),
            _createElementVNode("img", {
              src: baseUrl + 'logo-compact-dark.svg',
              width: "140",
              height: "35",
              alt: "eXtplorer 3",
              class: "shared-logo shared-logo-dark"
            }, null, 8 /* PROPS */, _hoisted_4),
            _createElementVNode("div", null, [
              _createElementVNode("h1", _hoisted_5, _toDisplayString(shareTitle), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_6, _toDisplayString(t('shared_via', 'Shared via eXtplorer')), 1 /* TEXT */)
            ])
          ]),
          _createElementVNode("div", _hoisted_7, [
            _createElementVNode("span", _hoisted_8, [
              _cache[0] || (_cache[0] = _createElementVNode("i", { class: "ri-shield-check-line me-1" }, null, -1 /* CACHED */)),
              _createTextVNode(_toDisplayString(shareModeLabel), 1 /* TEXT */)
            ]),
            shareExpiresAt
              ? (_openBlock(), _createElementBlock("span", _hoisted_9, [
                  _cache[1] || (_cache[1] = _createElementVNode("i", { class: "ri-timer-line me-1" }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('shared_expires', 'Expires')) + " " + _toDisplayString(formatDate(shareExpiresDate)), 1 /* TEXT */)
                ]))
              : (_openBlock(), _createElementBlock("span", _hoisted_10, [
                  _cache[2] || (_cache[2] = _createElementVNode("i", { class: "ri-infinity-line me-1" }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('shared_no_expiry', 'No expiry')), 1 /* TEXT */)
                ])),
            (typeof share.downloads_left === 'number')
              ? (_openBlock(), _createElementBlock("span", _hoisted_11, [
                  _cache[3] || (_cache[3] = _createElementVNode("i", {
                    class: "ri-download-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(share.downloads_left === 1 ? t('shared_downloads_left_one', '1 download left') : t('shared_downloads_left', '{count} downloads left', { count: share.downloads_left })), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            shareSender
              ? (_openBlock(), _createElementBlock("span", _hoisted_12, [
                  _cache[4] || (_cache[4] = _createElementVNode("i", {
                    class: "ri-user-3-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('shared_from', 'From {name}', { name: shareSender })), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            (summaryText && !loading)
              ? (_openBlock(), _createElementBlock("span", _hoisted_13, [
                  _cache[5] || (_cache[5] = _createElementVNode("i", { class: "ri-folders-line me-1" }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(summaryText), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true)
          ]),
          shareMessage
            ? (_openBlock(), _createElementBlock("p", _hoisted_14, _toDisplayString(shareMessage), 1 /* TEXT */))
            : _createCommentVNode("v-if", true)
        ]),
        (!isFile)
          ? (_openBlock(), _createElementBlock("div", _hoisted_15, [
              (!uploadMode && (loading || files.length > 0 || breadcrumbs.length > 1))
                ? (_openBlock(), _createElementBlock("a", {
                    key: 0,
                    href: baseUrl + 's/' + hash + '/download',
                    class: "btn btn-primary btn-sm"
                  }, [
                    _cache[6] || (_cache[6] = _createElementVNode("i", { class: "ri-download-2-line me-1" }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('shared_download_all', 'Download All')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_16))
                : _createCommentVNode("v-if", true)
            ]))
          : _createCommentVNode("v-if", true)
      ]),
      _createElementVNode("div", _hoisted_17, [
        isFile
          ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
              (filePreviewKind === 'image')
                ? (_openBlock(), _createElementBlock("img", {
                    key: 0,
                    src: filePreviewUrl,
                    alt: filename,
                    class: "file-preview-media"
                  }, null, 8 /* PROPS */, _hoisted_19))
                : (filePreviewKind === 'video')
                  ? (_openBlock(), _createElementBlock("video", {
                      key: 1,
                      src: filePreviewUrl,
                      controls: "",
                      class: "file-preview-media"
                    }, null, 8 /* PROPS */, _hoisted_20))
                  : (filePreviewKind === 'audio')
                    ? (_openBlock(), _createElementBlock("div", _hoisted_21, [
                        _cache[7] || (_cache[7] = _createElementVNode("i", {
                          class: "ri-music-2-line fs-1 text-primary d-block mb-3",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createElementVNode("audio", {
                          src: filePreviewUrl,
                          controls: "",
                          class: "w-100"
                        }, null, 8 /* PROPS */, _hoisted_22)
                      ]))
                    : (filePreviewKind === 'pdf')
                      ? (_openBlock(), _createElementBlock("iframe", {
                          key: 3,
                          src: filePreviewUrl,
                          class: "file-preview-pdf",
                          title: filename
                        }, null, 8 /* PROPS */, _hoisted_23))
                      : (filePreviewKind === 'text')
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 4 }, [
                            textPreviewLoading
                              ? (_openBlock(), _createElementBlock("div", _hoisted_24, [
                                  _createElementVNode("div", {
                                    class: "spinner-border text-primary",
                                    role: "status",
                                    "aria-label": t('loading', 'Loading')
                                  }, null, 8 /* PROPS */, _hoisted_25)
                                ]))
                              : textPreviewLoaded
                                ? (_openBlock(), _createElementBlock("pre", _hoisted_26, _toDisplayString(textPreview), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("i", _hoisted_27))
                          ], 64 /* STABLE_FRAGMENT */))
                        : (_openBlock(), _createElementBlock("i", _hoisted_28)),
              _createElementVNode("div", _hoisted_29, [
                _createElementVNode("p", _hoisted_30, _toDisplayString(filename), 1 /* TEXT */),
                _createElementVNode("p", _hoisted_31, _toDisplayString(formatSize(size)) + " · " + _toDisplayString(fileExtLabel(filename)), 1 /* TEXT */),
                (filePreviewKind === 'pdf')
                  ? (_openBlock(), _createElementBlock("a", {
                      key: 0,
                      href: filePreviewUrl,
                      target: "_blank",
                      rel: "noopener",
                      class: "btn btn-outline-primary mt-3 me-2 touch-only"
                    }, _toDisplayString(t('open_pdf', 'Open PDF')), 9 /* TEXT, PROPS */, _hoisted_32))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("a", {
                  href: baseUrl + 's/' + hash + '/download',
                  class: "btn btn-primary mt-3"
                }, [
                  _cache[8] || (_cache[8] = _createElementVNode("i", {
                    class: "ri-download-2-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('shared_download_file', 'Download File')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_33)
              ])
            ]))
          : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
              loading
                ? (_openBlock(), _createElementBlock("div", _hoisted_34, [
                    _createElementVNode("div", {
                      class: "spinner-border text-primary",
                      role: "status",
                      "aria-label": t('loading', 'Loading')
                    }, null, 8 /* PROPS */, _hoisted_35)
                  ]))
                : loadError
                  ? (_openBlock(), _createElementBlock("div", _hoisted_36, [
                      _cache[9] || (_cache[9] = _createElementVNode("i", {
                        class: "ri-error-warning-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createElementVNode("p", _hoisted_37, _toDisplayString(t('shared_load_failed', 'The files could not be loaded.')), 1 /* TEXT */),
                      _createElementVNode("p", _hoisted_38, _toDisplayString(loadError), 1 /* TEXT */),
                      _createElementVNode("button", {
                        type: "button",
                        class: "btn btn-primary btn-sm",
                        "data-testid": "shared-retry",
                        onClick: retryLoad
                      }, _toDisplayString(t('try_again', 'Try again')), 9 /* TEXT, PROPS */, _hoisted_39)
                    ]))
                  : (_openBlock(), _createElementBlock("div", _hoisted_40, [
                      uploadMode
                        ? (_openBlock(), _createElementBlock("div", _hoisted_41, [
                            _createElementVNode("div", _hoisted_42, _toDisplayString(uploadAnnouncement), 1 /* TEXT */),
                            _cache[11] || (_cache[11] = _createElementVNode("div", { class: "shared-upload-panel-icon" }, [
                              _createElementVNode("i", { class: "ri-upload-cloud-2-line" })
                            ], -1 /* CACHED */)),
                            _createElementVNode("div", null, [
                              _createElementVNode("div", _hoisted_43, _toDisplayString(t('shared_upload_panel_desc', 'You can upload files to this share. Files already stored here are not shown; only your uploads from this page are listed.')), 1 /* TEXT */),
                              (acceptsUploads && !uploadFull)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_44, _toDisplayString(t('shared_upload_panel_note', 'You can drag and drop files here.')), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true),
                              (!acceptsUploads)
                                ? (_openBlock(), _createElementBlock("p", _hoisted_45, _toDisplayString(t('shared_not_accepting', 'This share is not accepting files at the moment.')) + " " + _toDisplayString(t('shared_not_accepting_help', 'Contact the person who sent you the link.')), 1 /* TEXT */))
                                : (_openBlock(), _createElementBlock("div", {
                                    key: 2,
                                    class: _normalizeClass(["shared-dropzone", { active: dropzoneActive }]),
                                    onDragenter: _withModifiers(onDragEnter, ["prevent"]),
                                    onDragover: _withModifiers(onDragOver, ["prevent"]),
                                    onDragleave: _withModifiers(onDragLeave, ["prevent"]),
                                    onDrop: _withModifiers(onDrop, ["prevent"])
                                  }, [
                                    _createElementVNode("div", _hoisted_47, _toDisplayString(t('shared_dropzone_title', 'Drop files to upload')), 1 /* TEXT */),
                                    _createElementVNode("div", _hoisted_48, _toDisplayString(t('shared_dropzone_subtitle', 'or choose files from your device')), 1 /* TEXT */),
                                    _createElementVNode("div", _hoisted_49, [
                                      _createElementVNode("button", {
                                        type: "button",
                                        class: "btn btn-primary btn-sm",
                                        disabled: uploadFull,
                                        onClick: openFilePicker
                                      }, [
                                        _cache[10] || (_cache[10] = _createElementVNode("i", { class: "ri-upload-2-line me-1" }, null, -1 /* CACHED */)),
                                        _createTextVNode(_toDisplayString(uploading ? t('shared_uploading', 'Uploading...') : t('shared_upload_button', 'Upload Files')), 1 /* TEXT */)
                                      ], 8 /* PROPS */, _hoisted_50),
                                      uploading
                                        ? (_openBlock(), _createElementBlock("button", _hoisted_51, _toDisplayString(overallProgress) + "% ", 1 /* TEXT */))
                                        : _createCommentVNode("v-if", true)
                                    ]),
                                    _createElementVNode("div", _hoisted_52, [
                                      _createElementVNode("span", _hoisted_53, [
                                        (policyMaxFileBytes > 0)
                                          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                              _createTextVNode(_toDisplayString(t('shared_upload_limit', 'Max file size: {size}', { size: formatSize(policyMaxFileBytes) })), 1 /* TEXT */)
                                            ], 64 /* STABLE_FRAGMENT */))
                                          : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                                              _createTextVNode(_toDisplayString(t('shared_upload_limit_unlimited', 'No file size limit configured')), 1 /* TEXT */)
                                            ], 64 /* STABLE_FRAGMENT */))
                                      ]),
                                      hasAllowedExtensions
                                        ? (_openBlock(), _createElementBlock("span", _hoisted_54, _toDisplayString(t('shared_allowed_types', 'Allowed types: {types}', { types: allowedExtensionsLabel })), 1 /* TEXT */))
                                        : _createCommentVNode("v-if", true),
                                      hasQuotaLimit
                                        ? (_openBlock(), _createElementBlock("span", _hoisted_55, _toDisplayString(t('shared_quota_remaining', 'Remaining quota: {remaining}', { remaining: formatBytes(quotaRemainingBytes, locale) })), 1 /* TEXT */))
                                        : _createCommentVNode("v-if", true),
                                      hasFileCountLimit
                                        ? (_openBlock(), _createElementBlock("span", _hoisted_56, _toDisplayString(t('shared_files_remaining', 'Remaining files: {count}', { count: filesRemaining })), 1 /* TEXT */))
                                        : _createCommentVNode("v-if", true)
                                    ]),
                                    uploadFull
                                      ? (_openBlock(), _createElementBlock("p", _hoisted_57, _toDisplayString(t('error_share_full', 'This share cannot take any more files. Contact the person who sent you the link.')), 1 /* TEXT */))
                                      : _createCommentVNode("v-if", true),
                                    _createElementVNode("input", {
                                      ref: "fileInput",
                                      type: "file",
                                      class: "d-none",
                                      multiple: "",
                                      onChange: onFileInputChange
                                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_58)
                                  ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_46)),
                              uploadMessage
                                ? (_openBlock(), _createElementBlock("div", _hoisted_59, _toDisplayString(uploadMessage), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true),
                              uploadError
                                ? (_openBlock(), _createElementBlock("div", _hoisted_60, _toDisplayString(uploadError), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true),
                              (uploadQueue.length > 0)
                                ? (_openBlock(), _createElementBlock("div", _hoisted_61, [
                                    _createElementVNode("div", _hoisted_62, [
                                      _createElementVNode("div", _hoisted_63, _toDisplayString(queueSummaryText), 1 /* TEXT */),
                                      hasCompletedUploads
                                        ? (_openBlock(), _createElementBlock("button", {
                                            key: 0,
                                            type: "button",
                                            class: "btn btn-link btn-sm text-decoration-none p-0",
                                            onClick: clearCompleted
                                          }, _toDisplayString(t('shared_clear_completed', 'Clear completed')), 9 /* TEXT, PROPS */, _hoisted_64))
                                        : _createCommentVNode("v-if", true)
                                    ]),
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(uploadQueue, (item) => {
                                      return (_openBlock(), _createElementBlock("div", {
                                        key: item.id,
                                        class: "shared-upload-queue-item"
                                      }, [
                                        _createElementVNode("div", _hoisted_65, [
                                          _createElementVNode("div", _hoisted_66, [
                                            _createElementVNode("div", _hoisted_67, _toDisplayString(item.name), 1 /* TEXT */),
                                            _createElementVNode("div", _hoisted_68, _toDisplayString(formatSize(item.size)), 1 /* TEXT */)
                                          ]),
                                          _createElementVNode("div", _hoisted_69, [
                                            _createElementVNode("span", {
                                              class: _normalizeClass(["badge", queueStatusBadgeClass(item)])
                                            }, _toDisplayString(queueStatusLabel(item)), 3 /* TEXT, CLASS */)
                                          ])
                                        ]),
                                        _createElementVNode("div", _hoisted_70, [
                                          _createElementVNode("div", {
                                            class: "progress progress-compact",
                                            role: "progressbar",
                                            "aria-label": item.name,
                                            "aria-valuenow": Math.round(item.progress || 0),
                                            "aria-valuetext": queueStatusLabel(item),
                                            "aria-valuemin": "0",
                                            "aria-valuemax": "100"
                                          }, [
                                            _createElementVNode("div", {
                                              class: _normalizeClass(["progress-bar", queueProgressBarClass(item)])
                                            }, null, 2 /* CLASS */)
                                          ], 8 /* PROPS */, _hoisted_71)
                                        ]),
                                        (item.error)
                                          ? (_openBlock(), _createElementBlock("div", _hoisted_72, _toDisplayString(item.error), 1 /* TEXT */))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ]))
                                : _createCommentVNode("v-if", true)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true),
                      _createCommentVNode(" Upload-mode shares are blind drop boxes: no existing content is listed. "),
                      (!uploadMode)
                        ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                            _createElementVNode("div", _hoisted_73, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(breadcrumbs, (crumb, idx) => {
                                return (_openBlock(), _createElementBlock(_Fragment, { key: crumb.path || 'root' }, [
                                  _createElementVNode("button", {
                                    type: "button",
                                    class: "btn btn-link btn-sm text-decoration-none",
                                    onClick: $event => (navigateTo(crumb.path))
                                  }, [
                                    (idx === 0)
                                      ? (_openBlock(), _createElementBlock("i", _hoisted_75))
                                      : _createCommentVNode("v-if", true),
                                    _createTextVNode(_toDisplayString(crumb.label), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_74),
                                  (idx < breadcrumbs.length - 1)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_76, "/"))
                                    : _createCommentVNode("v-if", true)
                                ], 64 /* STABLE_FRAGMENT */))
                              }), 128 /* KEYED_FRAGMENT */))
                            ]),
                            _createElementVNode("div", _hoisted_77, [
                              _createElementVNode("div", _hoisted_78, [
                                _createElementVNode("div", _hoisted_79, [
                                  _cache[12] || (_cache[12] = _createElementVNode("span", { class: "input-group-text" }, [
                                    _createElementVNode("i", {
                                      class: "ri-search-line",
                                      "aria-hidden": "true"
                                    })
                                  ], -1 /* CACHED */)),
                                  _withDirectives(_createElementVNode("input", {
                                    "onUpdate:modelValue": $event => ((searchQuery) = $event),
                                    type: "search",
                                    class: "form-control",
                                    placeholder: t('shared_search_placeholder', 'Search files'),
                                    "aria-label": t('shared_search_placeholder', 'Search files')
                                  }, null, 8 /* PROPS */, _hoisted_80), [
                                    [
                                      _vModelText,
                                      searchQuery,
                                      void 0,
                                      { trim: true }
                                    ]
                                  ])
                                ])
                              ]),
                              _createElementVNode("div", _hoisted_81, [
                                _createElementVNode("label", _hoisted_82, _toDisplayString(t('shared_sort_label', 'Sort')), 1 /* TEXT */),
                                _withDirectives(_createElementVNode("select", {
                                  "onUpdate:modelValue": $event => ((sortKey) = $event),
                                  class: "form-select form-select-sm select-auto-width",
                                  "aria-label": t('shared_sort_aria', 'Sort files')
                                }, [
                                  _createElementVNode("option", _hoisted_84, _toDisplayString(t('shared_sort_type_name', 'Type + Name')), 1 /* TEXT */),
                                  _createElementVNode("option", _hoisted_85, _toDisplayString(t('shared_sort_name', 'Name')), 1 /* TEXT */),
                                  _createElementVNode("option", _hoisted_86, _toDisplayString(t('shared_sort_newest', 'Newest')), 1 /* TEXT */),
                                  _createElementVNode("option", _hoisted_87, _toDisplayString(t('shared_sort_oldest', 'Oldest')), 1 /* TEXT */),
                                  _createElementVNode("option", _hoisted_88, _toDisplayString(t('shared_sort_largest', 'Largest')), 1 /* TEXT */),
                                  _createElementVNode("option", _hoisted_89, _toDisplayString(t('shared_sort_smallest', 'Smallest')), 1 /* TEXT */)
                                ], 8 /* PROPS */, _hoisted_83), [
                                  [_vModelSelect, sortKey]
                                ]),
                                _createElementVNode("span", _hoisted_90, _toDisplayString(filteredFiles.length === 1 ? t('shared_items_count_one', '1 item') : t('shared_items_count', '{count} items', { count: filteredFiles.length })), 1 /* TEXT */)
                              ])
                            ]),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filteredFiles, (file) => {
                              return (_openBlock(), _createElementBlock("div", {
                                key: file.name,
                                class: "file-item"
                              }, [
                                _createElementVNode("button", {
                                  type: "button",
                                  class: "shared-file-open",
                                  onClick: $event => (open(file)),
                                  title: file.name,
                                  "aria-label": (file.type === 'dir' ? t('shared_folder', 'Folder') + ': ' : '') + file.name
                                }, [
                                  _createElementVNode("i", {
                                    class: _normalizeClass([getIcon(file), "file-icon"]),
                                    "aria-hidden": "true"
                                  }, null, 2 /* CLASS */),
                                  _createElementVNode("div", _hoisted_92, [
                                    _createElementVNode("div", _hoisted_93, _toDisplayString(file.name), 1 /* TEXT */),
                                    _createElementVNode("div", _hoisted_94, _toDisplayString(file.type === 'dir' ? t('shared_folder', 'Folder') : fileExtLabel(file.name)), 1 /* TEXT */)
                                  ]),
                                  (file.type !== 'dir')
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_95, _toDisplayString(formatSize(file.size)), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true),
                                  _createElementVNode("div", {
                                    class: "file-meta",
                                    title: formatDate(file.mtime)
                                  }, _toDisplayString(formatRelativeDate(file.mtime)), 9 /* TEXT, PROPS */, _hoisted_96)
                                ], 8 /* PROPS */, _hoisted_91),
                                _createElementVNode("div", _hoisted_97, [
                                  (!uploadMode && file.type !== 'dir' && isPreviewable(file))
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 0,
                                        type: "button",
                                        class: "btn btn-link btn-sm p-0 text-decoration-none",
                                        onClick: _withModifiers($event => (previewItem(file)), ["stop"]),
                                        title: t('shared_preview', 'Preview'),
                                        "aria-label": t('shared_preview_named', 'Preview {name}', { name: file.name })
                                      }, [...(_cache[13] || (_cache[13] = [
                                        _createElementVNode("i", {
                                          class: "ri-eye-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)
                                      ]))], 8 /* PROPS */, _hoisted_98))
                                    : _createCommentVNode("v-if", true),
                                  (!uploadMode && file.type !== 'dir')
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 1,
                                        type: "button",
                                        class: "btn btn-link btn-sm p-0 text-decoration-none",
                                        onClick: _withModifiers($event => (downloadItem(file)), ["stop"]),
                                        title: t('shared_download', 'Download'),
                                        "aria-label": t('shared_download_named', 'Download {name}', { name: file.name })
                                      }, [...(_cache[14] || (_cache[14] = [
                                        _createElementVNode("i", {
                                          class: "ri-download-line",
                                          "aria-hidden": "true"
                                        }, null, -1 /* CACHED */)
                                      ]))], 8 /* PROPS */, _hoisted_99))
                                    : _createCommentVNode("v-if", true)
                                ])
                              ]))
                            }), 128 /* KEYED_FRAGMENT */)),
                            (filteredFiles.length === 0)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_100, [
                                  _cache[15] || (_cache[15] = _createElementVNode("i", { class: "ri-folder-open-line" }, null, -1 /* CACHED */)),
                                  (files.length > 0)
                                    ? (_openBlock(), _createElementBlock("p", _hoisted_101, _toDisplayString(t('shared_empty_search', 'No files match your search.')), 1 /* TEXT */))
                                    : (_openBlock(), _createElementBlock("p", _hoisted_102, _toDisplayString(t('shared_empty_folder_empty', 'This folder is empty.')), 1 /* TEXT */))
                                ]))
                              : _createCommentVNode("v-if", true)
                          ], 64 /* STABLE_FRAGMENT */))
                        : _createCommentVNode("v-if", true)
                    ]))
            ], 64 /* STABLE_FRAGMENT */))
      ]),
      _createCommentVNode(" Preview Modal "),
      _createElementVNode("div", _hoisted_103, [
        _createElementVNode("div", _hoisted_104, [
          _createElementVNode("div", _hoisted_105, [
            _createElementVNode("div", _hoisted_106, [
              _createElementVNode("h2", _hoisted_107, _toDisplayString(previewState.filename), 1 /* TEXT */),
              (previewState.position)
                ? (_openBlock(), _createElementBlock("span", _hoisted_108, _toDisplayString(previewState.position), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (previewState.download)
                ? (_openBlock(), _createElementBlock("a", {
                    key: 1,
                    href: previewState.download,
                    download: "",
                    class: "btn btn-sm btn-outline-light btn-icon-label ms-auto",
                    "data-testid": "preview-download",
                    "aria-label": t('download', 'Download'),
                    title: t('download', 'Download')
                  }, [...(_cache[16] || (_cache[16] = [
                    _createElementVNode("i", {
                      class: "ri-download-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_109))
                : _createCommentVNode("v-if", true),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("a", {
                    key: 2,
                    href: previewState.src,
                    target: "_blank",
                    rel: "noopener",
                    class: "btn btn-sm btn-outline-light touch-only ms-2"
                  }, _toDisplayString(t('open_pdf', 'Open PDF')), 9 /* TEXT, PROPS */, _hoisted_110))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                class: "btn-close btn-close-white ms-2",
                "data-bs-dismiss": "modal",
                "aria-label": t('close', 'Close')
              }, null, 8 /* PROPS */, _hoisted_111)
            ]),
            _createElementVNode("div", {
              class: _normalizeClass(["modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body", { 'preview-stage': previewState.list.length > 1 }])
            }, [
              (previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_112, [
                    _cache[17] || (_cache[17] = _createElementVNode("i", {
                      class: "ri-image-line fs-1 d-block mb-3",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("p", _hoisted_113, _toDisplayString(t('preview_failed')), 1 /* TEXT */),
                    (previewState.download)
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          href: previewState.download,
                          download: "",
                          class: "btn btn-outline-light"
                        }, _toDisplayString(t('download', 'Download')), 9 /* TEXT, PROPS */, _hoisted_114))
                      : _createCommentVNode("v-if", true)
                  ]))
                : (previewState.type === 'image')
                  ? (_openBlock(), _createElementBlock("img", {
                      key: 1,
                      src: previewState.src,
                      class: "img-fluid rounded max-h-80vh",
                      alt: previewState.filename,
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_115))
                  : _createCommentVNode("v-if", true),
              (previewState.type === 'video' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("video", {
                    key: 2,
                    src: previewState.src,
                    controls: "",
                    autoplay: "",
                    class: "w-100 max-h-80vh",
                    onError: previewError
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_116))
                : _createCommentVNode("v-if", true),
              (previewState.type === 'audio' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("div", _hoisted_117, [
                    _cache[18] || (_cache[18] = _createElementVNode("i", { class: "ri-music-2-line fs-1 text-white-50 d-block mb-3" }, null, -1 /* CACHED */)),
                    _createElementVNode("audio", {
                      src: previewState.src,
                      controls: "",
                      autoplay: "",
                      class: "w-100",
                      onError: previewError
                    }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_118)
                  ]))
                : _createCommentVNode("v-if", true),
              (previewState.type === 'text' && !previewState.failed)
                ? (_openBlock(), _createElementBlock("pre", _hoisted_119, _toDisplayString(previewState.text), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              (previewState.type === 'pdf')
                ? (_openBlock(), _createElementBlock("iframe", {
                    key: 5,
                    src: previewState.src,
                    title: previewState.filename,
                    class: "w-100 preview-pdf-frame"
                  }, null, 8 /* PROPS */, _hoisted_120))
                : _createCommentVNode("v-if", true),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 6,
                    type: "button",
                    class: "btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle",
                    onClick: prevPreview,
                    "aria-disabled": previewState.index <= 0,
                    "aria-label": t('prev', 'Previous')
                  }, [...(_cache[19] || (_cache[19] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-left-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_121))
                : _createCommentVNode("v-if", true),
              (previewState.list.length > 1)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 7,
                    type: "button",
                    class: "btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle",
                    onClick: nextPreview,
                    "aria-disabled": previewState.index >= previewState.list.length - 1,
                    "aria-label": t('next', 'Next')
                  }, [...(_cache[20] || (_cache[20] = [
                    _createElementVNode("i", {
                      class: "ri-arrow-right-s-line fs-4",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_122))
                : _createCommentVNode("v-if", true)
            ], 2 /* CLASS */)
          ])
        ])
      ])
    ], 64 /* STABLE_FRAGMENT */))
  }
}
})(Vue);
