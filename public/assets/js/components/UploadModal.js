const UploadModal = {
    template: `
    <div class="modal fade" id="uploadModal" tabindex="-1" data-bs-backdrop="static" aria-labelledby="uploadModalTitle">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="uploadModalTitle"><i class="ri-upload-cloud-2-line me-2"></i> {{ t('upload_files', 'Upload Files') }}</h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close', 'Close')"></button>
                </div>
                <div class="modal-body" ref="body">
                    <div v-if="hasRun && !uploading && failedCount > 0" class="alert alert-danger small" role="alert" data-testid="upload-summary">
                        {{ t('upload_summary', '{done} uploaded, {failed} failed', { done: completedCount, failed: failedCount }) }}
                    </div>
                    <div class="upload-dropzone p-4 border border-2 border-dashed rounded text-center mb-3 bg-body-tertiary"
                         @dragover.prevent="dragOver = true"
                         @dragleave.prevent="dragOver = false"
                         @drop.prevent="handleDrop"
                         @click="browseFromArea"
                         :class="{'border-primary bg-primary-subtle': dragOver}">
                        <input id="uploadFileInput" name="upload_files" type="file" ref="fileInput" multiple hidden @change="handleFileSelect" :aria-label="t('upload_browse_files', 'Browse files')">
                        <input id="uploadFolderInput" name="upload_folder_files" type="file" ref="folderInput" multiple webkitdirectory hidden @change="handleFileSelect" :aria-label="t('upload_browse_folder', 'Browse folder')">

                        <i class="ri-upload-2-line fs-1 text-muted upload-drop-hint" aria-hidden="true"></i>
                        <div class="fw-semibold upload-drop-hint">{{ dragOver ? t('upload_drop_active', 'Drop files to queue them') : t('drag_drop_desc', 'Drag files here or click to browse') }}</div>
                        <div class="text-muted small mt-1 upload-drop-hint">{{ t('upload_folder_hint', 'Folder uploads keep their folder structure when supported by the browser.') }}</div>
                        <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
                            <button type="button" class="btn btn-sm btn-outline-primary" @click="triggerPicker" :disabled="!canUploadHere">
                                <i class="ri-file-add-line me-1" aria-hidden="true"></i>{{ t('upload_browse_files', 'Browse files') }}
                            </button>
                            <button type="button" class="btn btn-sm btn-outline-secondary" @click="triggerFolderPicker" :disabled="!canUploadHere">
                                <i class="ri-folder-upload-line me-1" aria-hidden="true"></i>{{ t('upload_browse_folder', 'Browse folder') }}
                            </button>
                        </div>
                    </div>

                    <div v-if="!canUploadHere" class="alert alert-info small d-flex align-items-center">
                        <i class="ri-folder-open-line fs-5 me-2" aria-hidden="true"></i>
                        <div>{{ t('upload_select_target_folder', 'Open a writable folder before uploading files.') }}</div>
                    </div>

                    <div class="d-flex flex-wrap gap-2 small text-muted mb-3">
                        <span><i class="ri-folder-line me-1" aria-hidden="true"></i>{{ t('upload_target_folder', 'Uploading to: {path}', { path: displayPath(store.cwd) }) }}</span>
                        <span class="ms-md-auto"><i class="ri-database-2-line me-1" aria-hidden="true"></i>{{ maxSizeLabel }}</span>
                    </div>

                    <div v-if="canUploadHere" class="row g-3 mb-3">
                        <div class="col-md-7">
                            <label class="form-label small fw-bold" for="uploadConflictSelect">{{ t('upload_conflict_label', 'If a file already exists') }}</label>
                            <select id="uploadConflictSelect" class="form-select form-select-sm" v-model="conflictMode" :disabled="uploading">
                                <option value="ask">{{ t('upload_conflict_ask', 'Ask each time') }}</option>
                                <option value="replace">{{ t('upload_conflict_replace', 'Replace existing file') }}</option>
                                <option value="skip">{{ t('upload_conflict_skip', 'Skip the new file') }}</option>
                                <option value="keep_both">{{ t('upload_conflict_keep_both', 'Keep both files') }}</option>
                            </select>
                        </div>
                        <div class="col-md-5">
                            <div class="small fw-bold mb-2">{{ t('upload_total_progress', 'Total progress') }}</div>
                            <div class="progress progress-compact" role="progressbar" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="totalProgress" :aria-label="t('upload_total_progress', 'Total progress')">
                                <div class="progress-bar" :class="progressClass(totalProgress)"></div>
                            </div>
                            <div class="small text-muted mt-1">{{ completedCount }} / {{ files.length }} {{ t('upload_files_queued', 'files') }} · {{ totalProgress }}%</div>
                        </div>
                    </div>

                    <div v-if="configLoading" class="text-center small text-muted my-2">
                        <div class="spinner-border spinner-border-sm me-1"></div> {{ t('upload_checking_permissions', 'Checking permissions...') }}
                    </div>

                    <div v-if="canUploadHere && hasBlockedFiles && !hasRun" class="alert alert-warning small d-flex align-items-center">
                        <i class="ri-alert-line fs-5 me-2" aria-hidden="true"></i>
                        <div>{{ t('upload_blocked_notice', 'Files marked as blocked are not uploaded.') }}</div>
                    </div>

                    <div v-if="files.length === 0 && canUploadHere" class="text-center text-muted py-4 border rounded bg-light-subtle">
                        <i class="ri-inbox-line fs-2 d-block mb-2" aria-hidden="true"></i>
                        {{ t('upload_empty_queue', 'No files queued yet.') }}
                    </div>

                    <div v-else-if="files.length" class="list-group list-group-flush mb-3 upload-list">
                        <div v-for="item in files" :key="item.id" class="list-group-item px-0 py-3">
                            <div class="d-flex align-items-start justify-content-between gap-3">
                                <div class="d-flex align-items-start text-truncate">
                                    <i :class="getFileIcon(item.file.name)" class="me-2 text-secondary fs-5" aria-hidden="true"></i>
                                    <div class="min-w-0">
                                        <div class="text-truncate fw-semibold" :title="item.displayPath">{{ item.file.name }}</div>
                                        <div v-if="item.relativePath" class="small text-muted text-truncate" :title="item.relativePath">{{ item.relativePath }}</div>
                                        <div class="small text-muted">{{ formatSize(item.file.size) }}<template v-if="item.target !== store.cwd"> · {{ t('upload_target_folder', 'Uploading to: {path}', { path: displayPath(item.target) }) }}</template></div>
                                    </div>
                                </div>

                                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                                    <span class="badge" :class="statusBadgeClass(item)">{{ statusLabel(item) }}</span>
                                    <button v-if="item.status === 'uploading'" type="button" class="btn btn-sm btn-outline-danger" @click="cancelFile(item)">
                                        <i class="ri-stop-circle-line me-1" aria-hidden="true"></i>{{ t('cancel', 'Cancel') }}
                                    </button>
                                    <button v-if="item.status === 'error' || item.status === 'canceled'" type="button" class="btn btn-sm btn-outline-primary" @click="retryFile(item)" :disabled="uploading">
                                        <i class="ri-restart-line me-1" aria-hidden="true"></i>{{ t('upload_retry', 'Retry') }}
                                    </button>
                                    <button v-if="item.status !== 'uploading'" type="button" class="btn btn-link btn-sm text-secondary" @click="removeFile(item)" :aria-label="t('upload_remove_file', 'Remove file') + ': ' + item.file.name">
                                        <i class="ri-close-line" aria-hidden="true"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="progress progress-compact mt-2" role="progressbar" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="item.progress" :aria-label="t('upload_file_progress', 'File progress') + ': ' + item.file.name">
                                <div class="progress-bar" :class="progressClass(item.progress)"></div>
                            </div>
                            <div v-if="item.errorMessage" class="text-danger small mt-1">{{ item.errorMessage }}</div>
                            <div v-else-if="item.resultPath && item.resultPath !== item.relativePath" class="text-muted small mt-1">{{ t('upload_saved_as', 'Saved as {path}', { path: item.resultPath }) }}</div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-secondary" @click="clearFinished" :disabled="uploading || completedCount === 0">{{ t('upload_clear_finished', 'Clear finished') }}</button>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" data-testid="upload-close">{{ t('close', 'Close') }}</button>
                    <button type="button" class="btn btn-primary" @click="startUpload" :disabled="uploading || uploadableCount === 0" data-testid="upload-submit">
                        <span v-if="uploading" class="spinner-border spinner-border-sm me-1"></span>
                        {{ uploading ? t('uploading', 'Uploading...') : t('upload', 'Upload') }} ({{ uploadableCount }})
                    </button>
                </div>
            </div>
        </div>
    </div>
    `,
    setup() {
        const { ref, reactive, computed, onMounted, watchEffect } = Vue;
        const displayPath = (path) => StorageNames.path(path);
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            return value === key ? (fallback || key) : value;
        };
        const dragOver = ref(false);
        const files = ref([]);
        const fileInput = ref(null);
        const folderInput = ref(null);
        const uploading = ref(false);
        const hasRun = ref(false);
        const body = ref(null);
        const configLoading = ref(false);
        const conflictMode = ref('ask');
        const config = reactive({ allowed: [], blocked: [], system: [], uploadMaxFileMb: 0 });
        let modalInstance = null;
        let modalEl = null;
        let lastFocus = null;
        let nextId = 1;
        let canceledAll = false;

        const loadConfig = async () => {
            configLoading.value = true;
            try {
                const res = await Api.get('profile/details');
                config.allowed = res.allowed_extensions ? res.allowed_extensions.split(',').map(s => s.trim().toLowerCase()) : [];
                config.blocked = res.blocked_extensions ? res.blocked_extensions.split(',').map(s => s.trim().toLowerCase()) : [];
                config.system = res.system_blocklist || [];
                config.uploadMaxFileMb = Number(res.upload_max_file_mb) || 0;
            } catch(e) { console.error(e); }
            finally { configLoading.value = false; }
        };

        const isAllowed = (name) => {
            const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : '';
            if (config.allowed.length > 0) {
                return config.allowed.includes(ext) ? true : t('upload_not_allowed', 'Not in allowed list');
            }
            if (config.blocked.includes(ext)) return t('upload_blocked_user', 'In blocked list');
            if (config.system.includes(ext)) return t('upload_blocked_system', 'System blocked extension');
            return true;
        };

        const tooLarge = (file) => effectiveMaxBytes.value > 0 && file.size > effectiveMaxBytes.value
            && t('upload_exceeds_limit', 'File exceeds the maximum upload size of {size}.', { size: formatSize(effectiveMaxBytes.value) });

        const addFiles = (entries, target = store.cwd) => {
            hasRun.value = false;
            for (const { file, relativePath, unreadable } of entries) {
                const check = unreadable ? t('upload_unreadable', 'This file could not be read.') : tooLarge(file) || isAllowed(file.name);
                files.value.push({
                    id: nextId++,
                    file,
                    relativePath,
                    target,
                    displayPath: relativePath || file.name,
                    valid: check === true,
                    error: check === true ? null : check,
                    status: check === true ? 'pending' : 'blocked',
                    progress: 0,
                    uploadedBytes: 0,
                    errorMessage: check === true ? '' : check,
                    resultPath: '',
                    controller: null,
                    xhr: null,
                    uploadSessionId: null
                });
            }
        };

        const handleDrop = (e) => {
            dragOver.value = false;
            const target = store.cwd;
            if (canUploadHere.value) DroppedFiles.collect(e.dataTransfer).then((dropped) => addDropped(dropped, target));
        };

        const addDropped = async ({ files: found, emptyFolders, unreadable }, target) => {
            addFiles(found, target);
            addFiles(unreadable.map((path) => ({ file: { name: path.split('/').pop(), size: 0 }, relativePath: path, unreadable: true })), target);
            // Uploads create the folders of their files; only folders without files need a request.
            for (const folder of emptyFolders) {
                let path = target;
                for (const name of folder.split('/')) {
                    path += '/' + name;
                    try { await Api.post('mkdir', { path }); }
                    catch (error) { if (error.code !== 'target_exists') { AppDialogs.showError(error); return; } }
                }
            }
        };

        /** Upload files that were dropped on the file list, without opening the dialog. */
        const enqueue = async (dropped, target) => {
            if (!uploading.value) files.value = files.value.filter(isFailed);
            await loadConfig();
            await addDropped(dropped, target);
            await runQueue();
            if (dropped.emptyFolders.length && !dropped.files.length) await store.reload();
        };

        const handleFileSelect = (e) => {
            addFiles(Array.from(e.target.files, (file) => ({ file, relativePath: file.webkitRelativePath || '' })));
            e.target.value = '';
        };

        const triggerPicker = () => fileInput.value?.click();
        const browseFromArea = (event) => {
            if (canUploadHere.value && !event.target.closest('button, input')) triggerPicker();
        };
        const triggerFolderPicker = () => folderInput.value?.click();
        const removeFile = (item) => {
            if (item.status === 'uploading') return;
            files.value = files.value.filter((f) => f.id !== item.id);
        };
        const cancelFile = (item) => {
            if (item.controller) item.controller.abort();
            item.status = 'canceled';
            item.errorMessage = t('upload_canceled', 'Canceled');
        };
        /** Stop everything that is not finished, or put away the result of the last run. */
        const cancelAll = () => {
            if (!uploading.value) { files.value = []; return; }
            files.value = files.value.filter((item) => item.status !== 'pending');
            files.value.filter((item) => item.status === 'uploading').forEach(cancelFile);
            AppDialogs.showToast(t('upload_canceled', 'Canceled'), 'info');
            canceledAll = true;
        };
        const retryFile = (item) => {
            item.status = item.valid ? 'pending' : 'blocked';
            item.progress = 0;
            item.uploadedBytes = 0;
            item.errorMessage = item.valid ? '' : item.error;
            item.resultPath = '';
        };
        const clearFinished = () => {
            files.value = files.value.filter((item) => !['done', 'skipped', 'pending_scan'].includes(item.status));
        };

        const progressClass = (value) => {
            const clamped = Math.max(0, Math.min(100, Math.round(value / 5) * 5));
            return `progress-w-${clamped}`;
        };

        const uploadableCount = computed(() => files.value.filter(f => f.valid && ['pending', 'error', 'canceled'].includes(f.status)).length);
        const completedCount = computed(() => files.value.filter(f => ['done', 'skipped', 'pending_scan'].includes(f.status)).length);
        const isFailed = (item) => ['error', 'canceled', 'blocked'].includes(item.status);
        const failedCount = computed(() => files.value.filter(isFailed).length);
        const hasBlockedFiles = computed(() => files.value.some(f => f.status === 'blocked'));
        const canUploadHere = computed(() => Boolean(store.cwd && store.cwd !== '/' && store.capabilities?.upload !== false));
        const totalBytes = computed(() => files.value.filter(f => !isFailed(f)).reduce((sum, item) => sum + item.file.size, 0));
        const totalUploadedBytes = computed(() => files.value.filter(f => !isFailed(f)).reduce((sum, item) => {
            if (['done', 'skipped', 'pending_scan'].includes(item.status)) return sum + item.file.size;
            return sum + Math.round(item.file.size * (item.progress / 100));
        }, 0));
        const totalProgress = computed(() => totalBytes.value > 0 ? Math.round((totalUploadedBytes.value / totalBytes.value) * 100) : 0);

        // Larger files are sent in parts, so the limits of PHP for one request do not apply.
        const effectiveMaxBytes = computed(() => config.uploadMaxFileMb * 1024 * 1024);
        const maxSizeLabel = computed(() => {
            if (!effectiveMaxBytes.value) return t('upload_max_size_unlimited', 'No size limit configured');
            return t('upload_max_size', 'Max file size: {size}', { size: formatSize(effectiveMaxBytes.value) });
        });
        const startUpload = () => {
            files.value.filter((f) => f.valid && ['error', 'canceled'].includes(f.status)).forEach(retryFile);
            // The button is disabled during the run. Without focus in the dialog, Escape would not close it.
            modalEl?.querySelector('[data-testid="upload-close"]')?.focus();
            return runQueue();
        };

        /** Upload until nothing is pending. Files that are added meanwhile join the run. */
        const runQueue = async () => {
            const next = () => files.value.find((f) => f.valid && f.status === 'pending');
            if (uploading.value || !next()) return;
            uploading.value = true;
            canceledAll = false;
            const resolveConflict = AppDialogs.conflictHandler();
            for (let item = next(); item; item = next()) {
                const path = item.target;
                if (tooLarge(item.file)) {
                    item.status = 'error';
                    item.errorMessage = tooLarge(item.file);
                    continue;
                }
                item.status = 'uploading';
                item.progress = 0;
                item.errorMessage = '';
                item.resultPath = '';
                try {
                    item.controller = new AbortController();
                    const send = (conflict) => FileUploadClient.upload(item.file, {
                        path, relativePath: item.relativePath, conflict,
                        signal: item.controller.signal,
                        onProgress: (fraction) => { item.progress = Math.min(99, Math.round(fraction * 100)); }
                    });
                    const payload = conflictMode.value === 'ask'
                        ? await resolveConflict({ name: item.relativePath || item.file.name, path, permanent: store.capabilities?.trash === false,
                            incoming: { type: 'file', size: item.file.size, mtime: Math.floor(item.file.lastModified / 1000) } }, send)
                        : await send(conflictMode.value);
                    if (payload.status === 'canceled') throw new DOMException('Upload canceled', 'AbortError');
                    item.progress = 100;
                    item.resultPath = payload.path || item.relativePath || item.file.name;
                    item.status = ['skipped', 'pending_scan'].includes(payload.status) ? payload.status : 'done';
                } catch(e) {
                    item.status = e.name === 'AbortError' ? 'canceled' : 'error';
                    item.errorMessage = item.status === 'canceled' ? t('upload_canceled', 'Canceled') : e.message;
                } finally {
                    item.controller = null;
                    item.xhr = null;
                    item.uploadSessionId = null;
                }
            }

            uploading.value = false;
            hasRun.value = true;
            if (canceledAll) files.value = [];
            if (failedCount.value > 0) {
                files.value = [...files.value.filter(isFailed), ...files.value.filter((item) => !isFailed(item))];
                body.value?.scrollTo({ top: 0 });
            }
            await store.reload();
            store.refreshTree();
            if (files.value.length > 0 && completedCount.value === files.value.length) {
                const renamed = files.value.filter((item) => item.status === 'done' && item.resultPath)
                    .map((item) => [item.resultPath.split('/').pop(), item.file.name]).filter(([name, original]) => name !== original).map(([name]) => name);
                AppDialogs.showToast(AppDialogs.withNewNames(i18n.t('uploaded'), renamed), 'success', renamed.length ? 6000 : 2600);
            }
        };

        const open = () => {
            if (!uploading.value && !failedCount.value) {
                files.value = [];
                hasRun.value = false;
                conflictMode.value = 'ask';
            }
            loadConfig();
            if (!modalEl) modalEl = document.getElementById('uploadModal');
            if (!modalInstance && modalEl) modalInstance = new bootstrap.Modal(modalEl);
            lastFocus = document.activeElement;
            if (modalInstance) modalInstance.show();
        };

        const getFileIcon = (name) => {
            const ext = name.split('.').pop().toLowerCase();
            if (['jpg','jpeg','png','gif','webp'].includes(ext)) return 'ri-image-line';
            if (['pdf'].includes(ext)) return 'ri-file-pdf-line';
            if (['zip','tar','gz','rar','7z'].includes(ext)) return 'ri-file-zip-line';
            return 'ri-file-line';
        };

        const formatSize = (bytes) => formatBytes(bytes || 0, i18n.locale);

        const statusLabel = (item) => {
            const labels = {
                pending_scan: t('upload_pending_scan', 'Waiting for virus scan'),
                pending: t('ready', 'Ready'),
                blocked: t('blocked', 'Blocked'),
                uploading: t('uploading', 'Uploading...'),
                done: t('upload_done', 'Done'),
                skipped: t('upload_skipped', 'Skipped'),
                error: t('error', 'Error'),
                canceled: t('upload_canceled', 'Canceled')
            };
            return labels[item.status] || item.status;
        };

        const statusBadgeClass = (item) => {
            if (item.status === 'pending_scan') return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
            if (item.status === 'done') return 'bg-success-subtle text-success border border-success-subtle';
            if (item.status === 'skipped') return 'bg-secondary-subtle text-secondary border border-secondary-subtle';
            if (item.status === 'uploading') return 'bg-primary-subtle text-primary border border-primary-subtle';
            if (item.status === 'error' || item.status === 'blocked') return 'bg-danger-subtle text-danger border border-danger-subtle';
            if (item.status === 'canceled') return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
            return 'bg-success-subtle text-success border border-success-subtle';
        };

        onMounted(() => {
            modalEl = document.getElementById('uploadModal');
            if (!modalEl) return;
            window.addEventListener('beforeunload', (event) => { if (uploading.value) event.preventDefault(); });
            watchEffect(() => Object.assign(store.uploadQueue, {
                active: uploading.value,
                name: files.value.find((item) => item.status === 'uploading')?.file.name || '',
                done: completedCount.value,
                failed: failedCount.value,
                total: files.value.length,
                progress: totalProgress.value
            }));
            modalEl.addEventListener('show.bs.modal', () => { store.uploadQueue.dialogOpen = true; });
            modalEl.addEventListener('hidden.bs.modal', () => {
                store.uploadQueue.dialogOpen = false;
                if (!uploading.value) files.value = [];
                const fallback = document.querySelector('[data-testid="upload"], [data-testid="toolbar-more-actions"], [data-testid="user-menu"]');
                if (lastFocus && document.contains(lastFocus) && lastFocus.getClientRects().length > 0) {
                    lastFocus.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            store,
            dragOver, files, fileInput, folderInput, uploading, configLoading, hasBlockedFiles, canUploadHere, uploadableCount,
            completedCount, failedCount, hasRun, body, totalProgress, conflictMode, handleDrop, handleFileSelect, triggerPicker,
            displayPath, triggerFolderPicker, removeFile, cancelFile, retryFile, clearFinished, startUpload, open, enqueue, cancelAll, browseFromArea,
            getFileIcon, formatSize, progressClass, statusLabel, statusBadgeClass, t,
            maxSizeLabel
        };
    }
};
