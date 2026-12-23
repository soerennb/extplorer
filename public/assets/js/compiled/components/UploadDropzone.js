/** Area for dropping or choosing files. Emits `add` with { files, emptyFolders, unreadable }. */
const UploadDropzone = {
    props: {
        /** Start of the ids of the two file inputs */
        inputId: { type: String, required: true },
        disabled: Boolean
    },
    emits: ['add'],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = ["onDragover", "onDragleave", "onDrop", "onClick"]
const _hoisted_2 = ["id", "onChange", "aria-label"]
const _hoisted_3 = ["id", "onChange", "aria-label"]
const _hoisted_4 = { class: "fw-semibold upload-drop-hint" }
const _hoisted_5 = { class: "text-muted small mt-1 upload-drop-hint" }
const _hoisted_6 = { class: "d-flex flex-wrap justify-content-center gap-2 mt-3" }
const _hoisted_7 = ["onClick", "disabled"]
const _hoisted_8 = ["onClick", "disabled"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, withModifiers: _withModifiers, normalizeClass: _normalizeClass, openBlock: _openBlock, createElementBlock: _createElementBlock } = _Vue

    return (_openBlock(), _createElementBlock("div", {
      class: _normalizeClass(["upload-dropzone p-4 border border-2 border-dashed rounded text-center mb-3 bg-body-tertiary", {'border-primary bg-primary-subtle': dragOver}]),
      onDragover: _withModifiers($event => (dragOver = !disabled), ["prevent"]),
      onDragleave: _withModifiers($event => (dragOver = false), ["prevent"]),
      onDrop: _withModifiers(handleDrop, ["prevent"]),
      onClick: browseFromArea
    }, [
      _createElementVNode("input", {
        id: inputId + 'FileInput',
        name: "files",
        type: "file",
        ref: "fileInput",
        multiple: "",
        hidden: "",
        onChange: handleFileSelect,
        "aria-label": t('upload_browse_files')
      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_2),
      _createElementVNode("input", {
        id: inputId + 'FolderInput',
        name: "folder_files",
        type: "file",
        ref: "folderInput",
        multiple: "",
        webkitdirectory: "",
        hidden: "",
        onChange: handleFileSelect,
        "aria-label": t('upload_browse_folder')
      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_3),
      _cache[2] || (_cache[2] = _createElementVNode("i", {
        class: "ri-upload-2-line fs-1 text-muted upload-drop-hint",
        "aria-hidden": "true"
      }, null, -1 /* CACHED */)),
      _createElementVNode("div", _hoisted_4, _toDisplayString(dragOver ? t('upload_drop_active') : t('drag_drop_desc')), 1 /* TEXT */),
      _createElementVNode("div", _hoisted_5, _toDisplayString(t('upload_folder_hint')), 1 /* TEXT */),
      _createElementVNode("div", _hoisted_6, [
        _createElementVNode("button", {
          type: "button",
          class: "btn btn-sm btn-outline-primary",
          onClick: $event => ($refs.fileInput.click()),
          disabled: disabled
        }, [
          _cache[0] || (_cache[0] = _createElementVNode("i", {
            class: "ri-file-add-line me-1",
            "aria-hidden": "true"
          }, null, -1 /* CACHED */)),
          _createTextVNode(_toDisplayString(t('upload_browse_files')), 1 /* TEXT */)
        ], 8 /* PROPS */, _hoisted_7),
        _createElementVNode("button", {
          type: "button",
          class: "btn btn-sm btn-outline-secondary",
          onClick: $event => ($refs.folderInput.click()),
          disabled: disabled
        }, [
          _cache[1] || (_cache[1] = _createElementVNode("i", {
            class: "ri-folder-upload-line me-1",
            "aria-hidden": "true"
          }, null, -1 /* CACHED */)),
          _createTextVNode(_toDisplayString(t('upload_browse_folder')), 1 /* TEXT */)
        ], 8 /* PROPS */, _hoisted_8)
      ])
    ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_1))
  }
}
})(Vue),
    data: () => ({ dragOver: false }),
    methods: {
        t: (key) => i18n.t(key),
        async handleDrop(event) {
            this.dragOver = false;
            if (!this.disabled) this.$emit('add', await DroppedFiles.collect(event.dataTransfer));
        },
        handleFileSelect(event) {
            const files = Array.from(event.target.files, (file) => ({ file, relativePath: file.webkitRelativePath || '' }));
            event.target.value = '';
            this.$emit('add', { files, emptyFolders: [], unreadable: [] });
        },
        browseFromArea(event) {
            if (!this.disabled && !event.target.closest('button, input')) this.$refs.fileInput.click();
        }
    }
};
