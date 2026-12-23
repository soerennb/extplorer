/** The files of an upload queue with their state. */
const UploadFileList = {
    props: {
        files: { type: Array, required: true },
        uploading: Boolean,
        /** Second line of an entry, given the entry */
        detail: { type: Function, default: () => '' }
    },
    emits: ['cancel', 'retry', 'remove'],
    template: `
    <div class="list-group list-group-flush mb-3 upload-list">
        <div v-for="item in files" :key="item.id" class="list-group-item px-0 py-3" data-testid="upload-item">
            <div class="d-flex align-items-start justify-content-between gap-3">
                <div class="d-flex align-items-start text-truncate">
                    <i :class="getFileIcon(item.file.name)" class="me-2 text-secondary fs-5" aria-hidden="true"></i>
                    <div class="min-w-0">
                        <div class="text-truncate fw-semibold" :title="item.relativePath || item.file.name">{{ item.file.name }}</div>
                        <div v-if="item.relativePath" class="small text-muted text-truncate" :title="item.relativePath">{{ item.relativePath }}</div>
                        <div class="small text-muted">{{ formatSize(item.file.size) }}<template v-if="detail(item)"> · {{ detail(item) }}</template></div>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                    <span class="badge" :class="statusBadgeClass(item)">{{ statusLabel(item) }}</span>
                    <button v-if="item.status === 'uploading'" type="button" class="btn btn-sm btn-outline-danger" @click="$emit('cancel', item)">
                        <i class="ri-stop-circle-line me-1" aria-hidden="true"></i>{{ t('cancel') }}
                    </button>
                    <button v-if="item.status === 'error' || item.status === 'canceled'" type="button" class="btn btn-sm btn-outline-primary" @click="$emit('retry', item)" :disabled="uploading">
                        <i class="ri-restart-line me-1" aria-hidden="true"></i>{{ t('upload_retry') }}
                    </button>
                    <button v-if="item.status !== 'uploading'" type="button" class="btn btn-link btn-sm text-secondary" @click="$emit('remove', item)" :aria-label="t('upload_remove_file') + ': ' + item.file.name">
                        <i class="ri-close-line" aria-hidden="true"></i>
                    </button>
                </div>
            </div>

            <div class="progress progress-compact mt-2" role="progressbar" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="item.progress" :aria-label="t('upload_file_progress') + ': ' + item.file.name">
                <div class="progress-bar" :class="progressClass(item.progress)"></div>
            </div>
            <div v-if="item.errorMessage" class="text-danger small mt-1">{{ item.errorMessage }}</div>
            <div v-else-if="item.resultPath && item.resultPath.split('/').pop() !== item.file.name" class="text-muted small mt-1">{{ t('upload_saved_as', { path: item.resultPath }) }}</div>
        </div>
    </div>
    `,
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
