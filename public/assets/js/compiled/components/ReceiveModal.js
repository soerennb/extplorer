/** Asks where files belong that another app shared. */
const ReceiveModal = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "receiveModal",
  tabindex: "-1",
  "aria-labelledby": "receiveModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "receiveModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = { class: "modal-body" }
const _hoisted_8 = {
  class: "list-unstyled small mb-3",
  "data-testid": "received-files"
}
const _hoisted_9 = { class: "flex-grow-1 text-break" }
const _hoisted_10 = { class: "text-muted text-nowrap" }
const _hoisted_11 = {
  key: 0,
  class: "alert alert-warning small mb-0",
  role: "alert"
}
const _hoisted_12 = { class: "h6" }
const _hoisted_13 = { class: "d-flex align-items-center gap-2 mb-2" }
const _hoisted_14 = ["disabled", "aria-label", "title", "onClick"]
const _hoisted_15 = {
  class: "small text-break",
  role: "status",
  "data-testid": "received-path"
}
const _hoisted_16 = {
  key: 0,
  class: "alert alert-danger small",
  role: "alert"
}
const _hoisted_17 = ["aria-busy"]
const _hoisted_18 = ["disabled", "onClick"]
const _hoisted_19 = {
  key: 0,
  class: "text-muted"
}
const _hoisted_20 = {
  key: 0,
  class: "small text-muted p-2 mb-0"
}
const _hoisted_21 = { class: "modal-footer" }
const _hoisted_22 = {
  type: "button",
  class: "btn btn-outline-secondary",
  "data-bs-dismiss": "modal"
}
const _hoisted_23 = ["disabled", "onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", {
                class: "ri-upload-cloud-2-line me-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createTextVNode(_toDisplayString(t('received_title')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close')
            }, null, 8 /* PROPS */, _hoisted_6)
          ]),
          _createElementVNode("div", _hoisted_7, [
            _createElementVNode("ul", _hoisted_8, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(files, (file, index) => {
                return (_openBlock(), _createElementBlock("li", {
                  key: index,
                  class: "d-flex gap-2 py-1"
                }, [
                  _cache[1] || (_cache[1] = _createElementVNode("i", {
                    class: "ri-file-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("span", _hoisted_9, _toDisplayString(file.name), 1 /* TEXT */),
                  _createElementVNode("span", _hoisted_10, _toDisplayString(size(file)), 1 /* TEXT */)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            (!mayUpload)
              ? (_openBlock(), _createElementBlock("div", _hoisted_11, _toDisplayString(t('received_no_permission')), 1 /* TEXT */))
              : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                  _createElementVNode("h3", _hoisted_12, _toDisplayString(t('received_choose_folder')), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_13, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary btn-sm",
                      disabled: !path || loading,
                      "aria-label": t('up'),
                      title: t('up'),
                      onClick: $event => (load(parent))
                    }, [...(_cache[2] || (_cache[2] = [
                      _createElementVNode("i", {
                        class: "ri-arrow-up-line",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)
                    ]))], 8 /* PROPS */, _hoisted_14),
                    _createElementVNode("span", _hoisted_15, _toDisplayString(displayPath(path)), 1 /* TEXT */)
                  ]),
                  error
                    ? (_openBlock(), _createElementBlock("div", _hoisted_16, _toDisplayString(error), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("div", {
                    class: "list-group receive-folders",
                    "aria-busy": loading ? 'true' : 'false'
                  }, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folders, (folder) => {
                      return (_openBlock(), _createElementBlock("button", {
                        key: folder.path,
                        type: "button",
                        class: "list-group-item list-group-item-action small",
                        disabled: loading,
                        onClick: $event => (load(folder.path))
                      }, [
                        _cache[3] || (_cache[3] = _createElementVNode("i", {
                          class: "ri-folder-fill folder-icon me-2",
                          "aria-hidden": "true"
                        }, null, -1 /* CACHED */)),
                        _createTextVNode(_toDisplayString(displayName(folder)), 1 /* TEXT */),
                        (folder.shared_by)
                          ? (_openBlock(), _createElementBlock("span", _hoisted_19, " · " + _toDisplayString(folder.shared_by), 1 /* TEXT */))
                          : _createCommentVNode("v-if", true)
                      ], 8 /* PROPS */, _hoisted_18))
                    }), 128 /* KEYED_FRAGMENT */)),
                    (!loading && !folders.length && !error)
                      ? (_openBlock(), _createElementBlock("p", _hoisted_20, _toDisplayString(t('received_no_folders')), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ], 8 /* PROPS */, _hoisted_17)
                ], 64 /* STABLE_FRAGMENT */))
          ]),
          _createElementVNode("div", _hoisted_21, [
            _createElementVNode("button", _hoisted_22, _toDisplayString(t('received_discard')), 1 /* TEXT */),
            mayUpload
              ? (_openBlock(), _createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "btn btn-primary",
                  disabled: !writable || loading,
                  onClick: upload,
                  "data-testid": "received-upload"
                }, _toDisplayString(t('received_upload')), 9 /* TEXT, PROPS */, _hoisted_23))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    emits: ['upload'],
    setup(props, context) {
        const { ref, computed, onMounted } = Vue;
        const files = ref([]);
        const folders = ref([]);
        const path = ref('');
        const error = ref('');
        const loading = ref(false);
        const capabilities = ref({});
        const mayUpload = hasPermission('upload');
        let keys = [];
        let accepted = false;
        let modal = null;

        const parent = computed(() => path.value.split('/').slice(0, -1).join('/'));
        // The overview only lists the storages. A direct sign-in to another server has files there, too.
        const writable = computed(() => !error.value && (Boolean(path.value) || window.remoteSession) && capabilities.value.upload !== false);

        const load = async (folder) => {
            loading.value = true;
            error.value = '';
            try {
                const result = await Api.get('ls', { path: folder, type: 'dir' });
                path.value = folder;
                capabilities.value = result.capabilities || {};
                folders.value = result.items;
                return true;
            } catch (e) {
                error.value = e.message;
                return false;
            } finally { loading.value = false; }
        };

        const open = async (received) => {
            files.value = received.files;
            keys = received.keys;
            accepted = false;
            modal.show();
            if (!mayUpload) return;
            // The folder used last may be gone.
            for (const folder of [accountStorage.get('receive_folder'), store.cwd, '']) {
                if (typeof folder === 'string' && await load(folder)) return;
            }
        };
        const upload = () => {
            accepted = true;
            accountStorage.set('receive_folder', path.value);
            modal.hide();
            context.emit('upload', { files: files.value, keys, target: path.value });
        };

        onMounted(() => {
            const element = document.getElementById('receiveModal');
            modal = new bootstrap.Modal(element);
            element.addEventListener('hidden.bs.modal', () => { if (!accepted) ReceivedFiles.remove(keys); });
        });
        return {
            t: (key) => i18n.t(key), files, folders, path, parent, error, loading, writable, mayUpload, load, open, upload,
            size: (file) => formatBytes(file.size, i18n.locale), displayPath: (value) => StorageNames.path(value), displayName: (entry) => StorageNames.name(entry)
        };
    }
};
