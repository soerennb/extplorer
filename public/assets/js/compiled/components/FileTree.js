const FileTree = {
    name: 'FileTree',
    props: {
        path: String,
        name: String,
        root: Boolean,
        depth: { type: Number, default: 0 },
        item: Object
    },
    data() {
        return {
            store,
            isOpen: this.root || this.holdsCurrentFolder(),
            isLoading: false,
            isDragOver: false,
            children: []
        };
    },
    computed: {
        /** Only one folder of the tree is in the tab order: the one used last, or else the open one. */
        isTabStop() {
            return (this.store.treeFocus ?? this.store.cwd) === this.path;
        },
        displayPath() {
            return StorageNames.path(this.path);
        },
        /** Folders without folders inside have nothing to expand. */
        canExpand() {
            return this.root || this.children.length > 0 || this.item?.has_folders !== false;
        },
        isSelected() {
            return !this.store.isTrashMode && this.store.cwd === this.path;
        }
    },
    methods: {
        displayName: (entry) => StorageNames.name(entry),
        holdsCurrentFolder() {
            const trim = (path) => String(path || '').replace(/^\/+|\/+$/g, '');
            const own = trim(this.path);
            return own !== '' && (trim(store.cwd) + '/').startsWith(own + '/');
        },
        t(key, fallback = '') {
            const value = i18n.t(key);
            return value === key ? (fallback || key) : value;
        },
        /** Bring the open folder into view when the tree is taller than its area. */
        showCurrent() {
            if (!this.isSelected) return;
            this.$nextTick(() => {
                const row = this.$el.firstElementChild;
                if (row?.getClientRects().length) row.scrollIntoView({ block: 'nearest' });
            });
        },
        async toggle() {
            if (this.root || !this.canExpand) return;
            this.isOpen = !this.isOpen;
            if (!this.isOpen && (this.store.treeFocus ?? this.store.cwd).startsWith(this.path + '/')) this.store.treeFocus = this.path;
            if (this.isOpen) {
                await this.loadChildren();
            }
        },
        async loadChildren() {
            this.isLoading = true;
            try {
                const res = await Api.get('ls', { path: this.path, type: 'dir', showHidden: this.store.showHidden });
                this.children = res.items;
                this.children.sort((a, b) => this.displayName(a).localeCompare(this.displayName(b)));
            } catch (e) {
                console.error("Tree load error:", e);
            } finally {
                this.isLoading = false;
            }
        },
        /** Load the open folders again from the top, so a folder that is gone is not asked for. */
        async refresh() {
            if (!this.isOpen) return;
            await this.loadChildren();
            await this.$nextTick();
            await Promise.all((this.$refs.nodes || []).map((node) => node.refresh()));
            if (this.root && !this.$el.closest('[role="tree"]').querySelector('[role="treeitem"][tabindex="0"]')) this.store.treeFocus = this.path;
        },
        getIcon(item) {
            if (this.root) return 'ri-hard-drive-2-line';
            if (item.is_mount && item.is_external) {
                if (item.mount_type === 'ftp' || item.mount_type === 'ftps' || item.mount_type === 'ssh2' || item.mount_type === 'sftp') return 'ri-cloud-fill ft ft-mount-remote';
                return 'ri-hard-drive-2-fill ft ft-mount';
            }
            const color = this.store.folderColor(this.path);
            return (this.isOpen ? 'ri-folder-open-fill tree-folder' : 'ri-folder-fill tree-folder') + (color ? ' folder-c-' + color : '');
        },
        select() {
            this.$el.focus({ preventScroll: true });
            this.store.loadPath(this.path);
        },
        onKey(event) {
            const items = [...this.$el.closest('[role="tree"]').querySelectorAll('[role="treeitem"]')];
            const move = (element) => element?.focus();
            const index = items.indexOf(this.$el);
            const actions = {
                ArrowDown: () => move(items[index + 1]),
                ArrowUp: () => move(items[index - 1]),
                Home: () => move(items[0]),
                End: () => move(items[items.length - 1]),
                ArrowRight: () => (this.isOpen ? move(this.$el.querySelector('[role="treeitem"]')) : this.toggle()),
                ArrowLeft: () => (this.isOpen && !this.root ? this.toggle() : move(this.$el.parentElement.closest('[role="treeitem"]'))),
                Enter: () => this.select(),
                ' ': () => this.select()
            };
            if (event.ctrlKey || event.metaKey || event.altKey || !actions[event.key]) return;
            event.preventDefault();
            event.stopPropagation();
            actions[event.key]();
        },
        onDragOver(e) {
            e.preventDefault();
            this.isDragOver = true;
        },
        onDragLeave() {
            this.isDragOver = false;
        },
        onDrop(e) {
            this.isDragOver = false;
            // Use the global onDrop handler from the parent app instance
            this.$root.onDrop(e, { path: this.path, type: 'dir' });
        }
    },
    mounted() {
        this.showCurrent();
        if (this.isOpen) {
             this.loadChildren();
        }
    },
    watch: {
        'store.cwd'() {
            this.showCurrent();
            if (this.root) this.store.treeFocus = null;
            if (this.holdsCurrentFolder()) {
                if (!this.isOpen) this.isOpen = true;
                if (this.children.length === 0) {
                    this.loadChildren();
                }
            }
        },
        'store.treeVersion'() {
            if (this.root) this.refresh();
        }
    },
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode } = _Vue

const _hoisted_1 = ["tabindex", "aria-label", "aria-expanded", "aria-selected", "aria-current", "onFocus", "onKeydown"]
const _hoisted_2 = ["onDragover", "onDragleave", "onDrop"]
const _hoisted_3 = {
  key: 0,
  class: "tree-toggle-btn me-1",
  "aria-hidden": "true"
}
const _hoisted_4 = ["aria-label", "onClick"]
const _hoisted_5 = ["title", "onClick"]
const _hoisted_6 = { class: "text-truncate" }
const _hoisted_7 = {
  key: 0,
  class: "ps-3 py-1 small text-muted"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, normalizeClass: _normalizeClass, createElementVNode: _createElementVNode, withModifiers: _withModifiers, toDisplayString: _toDisplayString, renderList: _renderList, Fragment: _Fragment, resolveComponent: _resolveComponent, createBlock: _createBlock } = _Vue

    const _component_file_tree = _resolveComponent("file-tree", true)

    return (_openBlock(), _createElementBlock("div", {
      class: "file-tree-item",
      role: "treeitem",
      tabindex: isTabStop ? 0 : -1,
      "aria-label": name,
      "aria-expanded": canExpand ? (isOpen ? 'true' : 'false') : null,
      "aria-selected": isSelected ? 'true' : 'false',
      "aria-current": isSelected ? 'location' : null,
      onFocus: _withModifiers($event => (store.treeFocus = path), ["self"]),
      onKeydown: _withModifiers(onKey, ["self"])
    }, [
      _createElementVNode("div", {
        class: _normalizeClass(["d-flex align-items-center rounded tree-item-interactive", {'bg-primary text-white': isSelected, 'bg-primary-subtle': isDragOver}]),
        onDragover: onDragOver,
        onDragleave: onDragLeave,
        onDrop: _withModifiers(onDrop, ["stop"])
      }, [
        (!canExpand)
          ? (_openBlock(), _createElementBlock("span", _hoisted_3))
          : (!root)
            ? (_openBlock(), _createElementBlock("button", {
                key: 1,
                type: "button",
                class: "tree-toggle-btn me-1",
                "aria-label": (isOpen ? t('collapse', 'Collapse') : t('expand', 'Expand')) + ': ' + name,
                tabindex: "-1",
                onClick: _withModifiers(toggle, ["stop"])
              }, [
                _createElementVNode("i", {
                  class: _normalizeClass(["ri-arrow-right-s-line tree-toggle", {'rotate-90': isOpen}]),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */)
              ], 8 /* PROPS */, _hoisted_4))
            : _createCommentVNode("v-if", true),
        _createElementVNode("button", {
          type: "button",
          class: "tree-select-btn flex-grow-1 d-flex align-items-center",
          title: path ? displayPath : null,
          tabindex: "-1",
          onClick: select
        }, [
          _createElementVNode("i", {
            class: _normalizeClass(["me-2", getIcon(item || {type: 'dir'})]),
            "aria-hidden": "true"
          }, null, 2 /* CLASS */),
          _createElementVNode("span", _hoisted_6, _toDisplayString(name), 1 /* TEXT */)
        ], 8 /* PROPS */, _hoisted_5)
      ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_2),
      isOpen
        ? (_openBlock(), _createElementBlock("div", {
            key: 0,
            role: "group",
            class: _normalizeClass({'tree-level': depth < 5})
          }, [
            (isLoading && children.length === 0)
              ? (_openBlock(), _createElementBlock("div", _hoisted_7, _toDisplayString(t('loading', 'Loading')) + "…", 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(children, (child) => {
              return (_openBlock(), _createBlock(_component_file_tree, {
                ref_for: true,
                ref: "nodes",
                key: child.path,
                path: child.path,
                name: displayName(child),
                item: child,
                depth: depth + 1
              }, null, 8 /* PROPS */, ["path", "name", "item", "depth"]))
            }), 128 /* KEYED_FRAGMENT */))
          ], 2 /* CLASS */))
        : _createCommentVNode("v-if", true)
    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_1))
  }
}
})(Vue)
};
