const AdminSystem = {
    mixins: [AdminShared],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode } = _Vue

const _hoisted_1 = {
  key: 0,
  class: "alert alert-danger small"
}
const _hoisted_2 = {
  key: 1,
  class: "text-center text-muted py-5"
}
const _hoisted_3 = { key: 2 }
const _hoisted_4 = { class: "table table-sm table-bordered align-middle" }
const _hoisted_5 = { class: "admin-meta-label" }
const _hoisted_6 = { class: "h6" }
const _hoisted_7 = { class: "small text-muted p-2 bg-body-tertiary border rounded" }
const _hoisted_8 = { class: "admin-ext-list" }

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      (!system)
        ? (_openBlock(), _createElementBlock("div", _hoisted_2, _toDisplayString(t('admin_system_loading', 'Loading system info…')), 1 /* TEXT */))
        : (_openBlock(), _createElementBlock("div", _hoisted_3, [
            _createElementVNode("table", _hoisted_4, [
              _createElementVNode("tbody", null, [
                _createElementVNode("tr", null, [
                  _createElementVNode("th", _hoisted_5, _toDisplayString(t('admin_system_version', 'eXtplorer Version')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(system.app_version), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_php', 'PHP Version')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(system.php_version), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_os', 'OS')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(system.server_os), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_server_software', 'Server Software')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(system.server_software), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_memory', 'Memory Limit')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(String(system.memory_limit) === '-1' ? t('admin_system_unlimited') : formatSize(parseIniSize(system.memory_limit))), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_upload', 'Upload Limit')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(formatSize(parseIniSize(system.upload_max_filesize))), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_post', 'POST Limit')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(formatSize(parseIniSize(system.post_max_size))), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_disk_free', 'Disk Free')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(formatSize(system.disk_free)), 1 /* TEXT */)
                ]),
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(t('admin_system_disk_total', 'Disk Total')), 1 /* TEXT */),
                  _createElementVNode("td", null, _toDisplayString(formatSize(system.disk_total)), 1 /* TEXT */)
                ])
              ])
            ]),
            _createElementVNode("h2", _hoisted_6, _toDisplayString(t('admin_system_extensions_heading', 'Loaded Extensions')), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_7, [
              _createElementVNode("ul", _hoisted_8, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(String(system.extensions || '').split(/,\s*/), (name) => {
                  return (_openBlock(), _createElementBlock("li", { key: name }, _toDisplayString(name), 1 /* TEXT */))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ])
          ]))
    ]))
  }
}
})(Vue),
    data() {
        return {
            system: null,
            error: null
        };
    },
    mounted() {
        this.loadSystemInfo();
    },
    methods: {
        async loadSystemInfo() {
            this.error = null;
            try {
                this.system = await Api.get('system');
            } catch (e) {
                this.error = e.message;
            }
        },
        formatSize(bytes) {
            return formatBytes(bytes, i18n.locale);
        }
    }
};
