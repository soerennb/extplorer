const FileHistoryModal = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "fileHistoryModal",
  tabindex: "-1",
  "aria-labelledby": "fileHistoryModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-dialog-centered" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "fileHistoryModalTitle"
}
const _hoisted_6 = { class: "d-block small fw-normal text-muted text-break" }
const _hoisted_7 = ["aria-label"]
const _hoisted_8 = { class: "modal-body" }
const _hoisted_9 = {
  key: 0,
  class: "text-center py-4"
}
const _hoisted_10 = ["aria-label"]
const _hoisted_11 = {
  key: 1,
  class: "alert alert-danger small mb-0",
  role: "alert"
}
const _hoisted_12 = {
  key: 2,
  class: "text-center py-4 text-muted"
}
const _hoisted_13 = { key: 3 }
const _hoisted_14 = { class: "small text-muted mb-3" }
const _hoisted_15 = { class: "table table-sm table-hover small" }
const _hoisted_16 = { class: "d-none d-sm-table-cell" }
const _hoisted_17 = { class: "text-end" }
const _hoisted_18 = { class: "d-sm-none text-muted" }
const _hoisted_19 = { class: "d-none d-sm-table-cell" }
const _hoisted_20 = { class: "d-flex flex-wrap justify-content-end gap-1" }
const _hoisted_21 = ["aria-label", "onClick"]
const _hoisted_22 = ["aria-label", "onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", { class: "ri-history-line me-2" }, null, -1 /* CACHED */)),
              _createTextVNode(" " + _toDisplayString(t('version_history') || 'Version History'), 1 /* TEXT */),
              _createElementVNode("span", _hoisted_6, _toDisplayString(fileName), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close') || 'Close'
            }, null, 8 /* PROPS */, _hoisted_7)
          ]),
          _createElementVNode("div", _hoisted_8, [
            loading
              ? (_openBlock(), _createElementBlock("div", _hoisted_9, [
                  _createElementVNode("div", {
                    class: "spinner-border",
                    role: "status",
                    "aria-label": t('loading')
                  }, null, 8 /* PROPS */, _hoisted_10)
                ]))
              : error
                ? (_openBlock(), _createElementBlock("div", _hoisted_11, _toDisplayString(error), 1 /* TEXT */))
                : (versions.length === 0)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_12, [
                      _cache[1] || (_cache[1] = _createElementVNode("i", { class: "ri-information-line fs-2 d-block mb-2" }, null, -1 /* CACHED */)),
                      _createTextVNode(" " + _toDisplayString(t('no_versions') || 'No previous versions found for this file.'), 1 /* TEXT */)
                    ]))
                  : (_openBlock(), _createElementBlock("div", _hoisted_13, [
                      _createElementVNode("p", _hoisted_14, _toDisplayString(t('history_desc') || 'Restoring a version will overwrite the current file.'), 1 /* TEXT */),
                      _createElementVNode("table", _hoisted_15, [
                        _createElementVNode("thead", null, [
                          _createElementVNode("tr", null, [
                            _createElementVNode("th", null, _toDisplayString(t('date')), 1 /* TEXT */),
                            _createElementVNode("th", _hoisted_16, _toDisplayString(t('size')), 1 /* TEXT */),
                            _createElementVNode("th", _hoisted_17, _toDisplayString(t('action')), 1 /* TEXT */)
                          ])
                        ]),
                        _createElementVNode("tbody", null, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(versions, (v) => {
                            return (_openBlock(), _createElementBlock("tr", { key: v.id }, [
                              _createElementVNode("td", null, [
                                _createTextVNode(_toDisplayString(formatDate(v.timestamp)), 1 /* TEXT */),
                                _createElementVNode("div", _hoisted_18, _toDisplayString(formatSize(v.size)), 1 /* TEXT */)
                              ]),
                              _createElementVNode("td", _hoisted_19, _toDisplayString(formatSize(v.size)), 1 /* TEXT */),
                              _createElementVNode("td", null, [
                                _createElementVNode("div", _hoisted_20, [
                                  canCompare
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 0,
                                        type: "button",
                                        class: "btn btn-outline-secondary btn-sm",
                                        "aria-label": t('compare') + ': ' + formatDate(v.timestamp),
                                        onClick: $event => (compareWithCurrent(v))
                                      }, _toDisplayString(t('compare')), 9 /* TEXT, PROPS */, _hoisted_21))
                                    : _createCommentVNode("v-if", true),
                                  canRestore
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 1,
                                        type: "button",
                                        class: "btn btn-outline-success btn-sm",
                                        "aria-label": t('restore') + ': ' + formatDate(v.timestamp),
                                        onClick: $event => (restore(v))
                                      }, _toDisplayString(t('restore') || 'Restore'), 9 /* TEXT, PROPS */, _hoisted_22))
                                    : _createCommentVNode("v-if", true)
                                ])
                              ])
                            ]))
                          }), 128 /* KEYED_FRAGMENT */))
                        ])
                      ])
                    ]))
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    props: { compare: { type: Function, required: true } },
    setup(props) {
        const { ref } = Vue;
        const versions = ref([]);
        const loading = ref(false);
        const error = ref('');
        const fileName = ref('');
        const canCompare = ref(false);
        let target = null;
        let modalInstance = null;

        const loadVersions = async (path) => {
            loading.value = true;
            error.value = '';
            try {
                const res = await Api.get('versions/list', { path });
                versions.value = res.versions;
            } catch (e) { error.value = e.message; }
            finally { loading.value = false; }
        };

        const open = (file) => {
            target = file;
            fileName.value = file.name;
            canCompare.value = FileTypes.opensAsText(file);
            loadVersions(file.path);
            if (!modalInstance) modalInstance = new bootstrap.Modal(document.getElementById('fileHistoryModal'));
            modalInstance.show();
        };

        /** The comparison takes the place of the history, which comes back afterwards. */
        const compareWithCurrent = async (version) => {
            if (!await props.compare(target, version)) return;
            modalInstance.hide();
            document.getElementById('diffModal').addEventListener('hidden.bs.modal', () => modalInstance.show(), { once: true });
        };

        const restore = async (version) => {
            const res = await Swal.fire({
                title: i18n.t('confirm_restore') || 'Restore this version?',
                text: i18n.t('restore_text', { date: formatDate(version.timestamp) }),
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: i18n.t('restore_version')
            });

            if (res.isConfirmed) {
                loading.value = true;
                try {
                    await Api.post('versions/restore', { path: target.path, version_id: version.id });
                    modalInstance.hide();
                    AppDialogs.showToast(i18n.t('restored'));
                    store.reload();
                } catch(e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
                finally { loading.value = false; }
            }
        };

        const formatDate = (timestamp) => i18n.formatDate(timestamp, { timeStyle: 'medium' });
        const formatSize = (bytes) => formatBytes(bytes, i18n.locale);

        return { open, fileName, versions, loading, error, restore, canCompare, compareWithCurrent, formatDate, canRestore: hasPermission('write'), formatSize, t: (k) => i18n.t(k) };
    }
};
