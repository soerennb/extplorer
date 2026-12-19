const FileTree = {
    name: 'FileTree',
    props: {
        path: String,
        name: String,
        root: Boolean,
        item: Object
    },
    data() {
        return {
            store,
            isOpen: this.root,
            isLoading: false,
            isDragOver: false,
            children: []
        };
    },
    computed: {
        isSelected() {
            return !this.store.isTrashMode && this.store.cwd === this.path;
        }
    },
    methods: {
        t(key, fallback = '') {
            const value = i18n.t(key);
            return value === key ? (fallback || key) : value;
        },
        async toggle() {
            if (this.root) return;
            this.isOpen = !this.isOpen;
            if (this.isOpen && this.children.length === 0) {
                await this.loadChildren();
            }
        },
        async loadChildren() {
            this.isLoading = true;
            this.children = []; // Clear current children to ensure we reflect deletions
            try {
                const res = await Api.get('ls', { path: this.path });
                this.children = res.items.filter(item => item.type === 'dir');
                this.children.sort((a, b) => a.name.localeCompare(b.name));
            } catch (e) {
                console.error("Tree load error:", e);
            } finally {
                this.isLoading = false;
            }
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
            this.store.loadPath(this.path);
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
        if (this.root) {
             this.loadChildren();
        }
    },
    watch: {
        'store.cwd'(val) {
            if (!this.path) return;
            const normalized = String(val || '').replace(/^\/+|\/+$/g, '');
            const myPath = String(this.path || '').replace(/^\/+|\/+$/g, '');
            if (!normalized || !myPath) return;
            if (normalized === myPath || normalized.startsWith(myPath + '/')) {
                if (!this.isOpen) this.isOpen = true;
                if (this.children.length === 0) {
                    this.loadChildren();
                }
            }
        },
        'store.treeVersion'() {
            if (this.isOpen) {
                this.loadChildren();
            }
        }
    },
    template: `
        <div class="file-tree-item" :class="{'tree-indent': !root}">
            <div class="d-flex align-items-center rounded tree-item-interactive"
                 :class="{'bg-primary text-white': isSelected, 'bg-info-subtle': isDragOver}"
                 @dragover="onDragOver"
                 @dragleave="onDragLeave"
                 @drop.stop="onDrop">
                <button v-if="!root"
                        type="button"
                        class="tree-toggle-btn me-1"
                        :aria-label="isOpen ? t('collapse', 'Collapse') : t('expand', 'Expand')"
                        :aria-expanded="isOpen ? 'true' : 'false'"
                        @click.stop="toggle">
                    <i class="ri-arrow-right-s-line tree-toggle" :class="{'rotate-90': isOpen}" aria-hidden="true"></i>
                </button>
                <button type="button"
                        class="tree-select-btn flex-grow-1 d-flex align-items-center"
                        :aria-current="isSelected ? 'location' : null"
                        @click="select">
                    <i class="me-2" :class="getIcon(item || {type: 'dir'})" aria-hidden="true"></i>
                    <span class="text-truncate">{{ name }}</span>
                </button>
            </div>

            <div v-if="isOpen" class="ms-2 border-start border-secondary-subtle ps-1">
                <div v-if="isLoading" class="ps-3 py-1 small text-muted">{{ t('loading', 'Loading') }}…</div>
                <file-tree
                    v-for="child in children"
                    :key="child.path"
                    :path="child.path"
                    :name="child.name"
                    :item="child"
                ></file-tree>
            </div>
        </div>
    `
};
