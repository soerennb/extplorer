/** Asks where files belong that another app shared. */
const ReceiveModal = {
    template: `
    <div class="modal fade" id="receiveModal" tabindex="-1" aria-labelledby="receiveModalTitle">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="receiveModalTitle"><i class="ri-upload-cloud-2-line me-2" aria-hidden="true"></i>{{ t('received_title') }}</h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close')"></button>
                </div>
                <div class="modal-body">
                    <ul class="list-unstyled small mb-3" data-testid="received-files">
                        <li v-for="(file, index) in files" :key="index" class="d-flex gap-2 py-1">
                            <i class="ri-file-line" aria-hidden="true"></i><span class="flex-grow-1 text-break">{{ file.name }}</span><span class="text-muted text-nowrap">{{ size(file) }}</span>
                        </li>
                    </ul>
                    <div v-if="!mayUpload" class="alert alert-warning small mb-0" role="alert">{{ t('received_no_permission') }}</div>
                    <template v-else>
                        <h3 class="h6">{{ t('received_choose_folder') }}</h3>
                        <div class="d-flex align-items-center gap-2 mb-2">
                            <button type="button" class="btn btn-outline-secondary btn-sm" :disabled="!path || loading" :aria-label="t('up')" :title="t('up')" @click="load(parent)"><i class="ri-arrow-up-line" aria-hidden="true"></i></button>
                            <span class="small text-break" role="status" data-testid="received-path">{{ displayPath(path) }}</span>
                        </div>
                        <div v-if="error" class="alert alert-danger small" role="alert">{{ error }}</div>
                        <div class="list-group receive-folders" :aria-busy="loading ? 'true' : 'false'">
                            <button v-for="folder in folders" :key="folder.path" type="button" class="list-group-item list-group-item-action small" :disabled="loading" @click="load(folder.path)">
                                <i class="ri-folder-fill folder-icon me-2" aria-hidden="true"></i>{{ displayName(folder) }}<span v-if="folder.shared_by" class="text-muted"> · {{ folder.shared_by }}</span>
                            </button>
                            <p v-if="!loading && !folders.length && !error" class="small text-muted p-2 mb-0">{{ t('received_no_folders') }}</p>
                        </div>
                    </template>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">{{ t('received_discard') }}</button>
                    <button v-if="mayUpload" type="button" class="btn btn-primary" :disabled="!writable || loading" @click="upload" data-testid="received-upload">{{ t('received_upload') }}</button>
                </div>
            </div>
        </div>
    </div>
    `,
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
