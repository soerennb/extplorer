/** The files of an upload queue with their state. */
const UploadFileList = {
    props: {
        files: { type: Array, required: true },
        uploading: Boolean,
        /** Second line of an entry, given the entry */
        detail: { type: Function, default: () => '' }
    },
    emits: ['cancel', 'retry', 'remove'],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = { class: "list-group list-group-flush mb-3 upload-list" }
const _hoisted_2 = { class: "d-flex align-items-start justify-content-between gap-3" }
const _hoisted_3 = { class: "d-flex align-items-start text-truncate" }
const _hoisted_4 = { class: "min-w-0" }
const _hoisted_5 = ["title"]
const _hoisted_6 = ["title"]
const _hoisted_7 = { class: "small text-muted" }
const _hoisted_8 = { class: "d-flex align-items-center gap-2 flex-shrink-0" }
const _hoisted_9 = ["onClick"]
const _hoisted_10 = ["onClick", "disabled"]
const _hoisted_11 = ["onClick", "aria-label"]
const _hoisted_12 = ["aria-valuenow", "aria-label"]
const _hoisted_13 = {
  key: 0,
  class: "text-danger small mt-1"
}
const _hoisted_14 = {
  key: 1,
  class: "text-muted small mt-1"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, normalizeClass: _normalizeClass, createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(files, (item) => {
        return (_openBlock(), _createElementBlock("div", {
          key: item.id,
          class: "list-group-item px-0 py-3",
          "data-testid": "upload-item"
        }, [
          _createElementVNode("div", _hoisted_2, [
            _createElementVNode("div", _hoisted_3, [
              _createElementVNode("i", {
                class: _normalizeClass([getFileIcon(item.file.name), "me-2 text-secondary fs-5"]),
                "aria-hidden": "true"
              }, null, 2 /* CLASS */),
              _createElementVNode("div", _hoisted_4, [
                _createElementVNode("div", {
                  class: "text-truncate fw-semibold",
                  title: item.relativePath || item.file.name
                }, _toDisplayString(item.file.name), 9 /* TEXT, PROPS */, _hoisted_5),
                (item.relativePath)
                  ? (_openBlock(), _createElementBlock("div", {
                      key: 0,
                      class: "small text-muted text-truncate",
                      title: item.relativePath
                    }, _toDisplayString(item.relativePath), 9 /* TEXT, PROPS */, _hoisted_6))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_7, [
                  _createTextVNode(_toDisplayString(formatSize(item.file.size)), 1 /* TEXT */),
                  (detail(item))
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                        _createTextVNode(" · " + _toDisplayString(detail(item)), 1 /* TEXT */)
                      ], 64 /* STABLE_FRAGMENT */))
                    : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _createElementVNode("div", _hoisted_8, [
              _createElementVNode("span", {
                class: _normalizeClass(["badge", statusBadgeClass(item)])
              }, _toDisplayString(statusLabel(item)), 3 /* TEXT, CLASS */),
              (item.status === 'uploading')
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    type: "button",
                    class: "btn btn-sm btn-outline-danger",
                    onClick: $event => ($emit('cancel', item))
                  }, [
                    _cache[0] || (_cache[0] = _createElementVNode("i", {
                      class: "ri-stop-circle-line me-1",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('cancel')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_9))
                : _createCommentVNode("v-if", true),
              (item.status === 'error' || item.status === 'canceled')
                ? (_openBlock(), _createElementBlock("button", {
                    key: 1,
                    type: "button",
                    class: "btn btn-sm btn-outline-primary",
                    onClick: $event => ($emit('retry', item)),
                    disabled: uploading
                  }, [
                    _cache[1] || (_cache[1] = _createElementVNode("i", {
                      class: "ri-restart-line me-1",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('upload_retry')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_10))
                : _createCommentVNode("v-if", true),
              (item.status !== 'uploading')
                ? (_openBlock(), _createElementBlock("button", {
                    key: 2,
                    type: "button",
                    class: "btn btn-link btn-sm text-secondary",
                    onClick: $event => ($emit('remove', item)),
                    "aria-label": t('upload_remove_file') + ': ' + item.file.name
                  }, [...(_cache[2] || (_cache[2] = [
                    _createElementVNode("i", {
                      class: "ri-close-line",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_11))
                : _createCommentVNode("v-if", true)
            ])
          ]),
          _createElementVNode("div", {
            class: "progress progress-compact mt-2",
            role: "progressbar",
            "aria-valuemin": "0",
            "aria-valuemax": "100",
            "aria-valuenow": item.progress,
            "aria-label": t('upload_file_progress') + ': ' + item.file.name
          }, [
            _createElementVNode("div", {
              class: _normalizeClass(["progress-bar", progressClass(item.progress)])
            }, null, 2 /* CLASS */)
          ], 8 /* PROPS */, _hoisted_12),
          (item.errorMessage)
            ? (_openBlock(), _createElementBlock("div", _hoisted_13, _toDisplayString(item.errorMessage), 1 /* TEXT */))
            : (item.resultPath && item.resultPath.split('/').pop() !== item.file.name)
              ? (_openBlock(), _createElementBlock("div", _hoisted_14, _toDisplayString(t('upload_saved_as', { path: item.resultPath })), 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
        ]))
      }), 128 /* KEYED_FRAGMENT */))
    ]))
  }
}
})(Vue),
    methods: {
        t: (key, params) => i18n.t(key, params),
        formatSize: (bytes) => formatBytes(bytes || 0, i18n.locale),
        progressClass: (value) => `progress-w-${Math.max(0, Math.min(100, Math.round(value / 5) * 5))}`,
        getFileIcon(name) {
            const ext = name.split('.').pop().toLowerCase();
            if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return 'ri-image-line';
            if (ext === 'pdf') return 'ri-file-pdf-line';
            if (['zip', 'tar', 'gz', 'rar', '7z'].includes(ext)) return 'ri-file-zip-line';
            return 'ri-file-line';
        },
        statusLabel(item) {
            const labels = {
                pending_scan: 'upload_pending_scan', pending: 'ready', blocked: 'blocked', uploading: 'uploading',
                done: 'upload_done', skipped: 'upload_skipped', error: 'error', canceled: 'upload_canceled'
            };
            return i18n.t(labels[item.status]);
        },
        statusBadgeClass(item) {
            const colors = { pending_scan: 'warning', canceled: 'warning', skipped: 'secondary', uploading: 'primary', error: 'danger', blocked: 'danger' };
            const color = colors[item.status] || 'success';
            return `bg-${color}-subtle text-${color}${color === 'warning' ? '-emphasis' : ''} border border-${color}-subtle`;
        }
    }
};
