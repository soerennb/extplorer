const FileHistoryModal = {
    template: `
    <div class="modal fade" id="fileHistoryModal" tabindex="-1" aria-labelledby="fileHistoryModalTitle">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="fileHistoryModalTitle"><i class="ri-history-line me-2"></i> {{ t('version_history') || 'Version History' }}<span class="d-block small fw-normal text-muted text-break">{{ fileName }}</span></h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                </div>
                <div class="modal-body">
                    <div v-if="loading" class="text-center py-4"><div class="spinner-border" role="status" :aria-label="t('loading')"></div></div>
                    <div v-else-if="error" class="alert alert-danger small mb-0" role="alert">{{ error }}</div>
                    <div v-else-if="versions.length === 0" class="text-center py-4 text-muted">
                        <i class="ri-information-line fs-2 d-block mb-2"></i>
                        {{ t('no_versions') || 'No previous versions found for this file.' }}
                    </div>
                    <div v-else>
                        <p class="small text-muted mb-3">{{ t('history_desc') || 'Restoring a version will overwrite the current file.' }}</p>
                        <table class="table table-sm table-hover small">
                            <thead>
                                <tr>
                                    <th>{{ t('date') }}</th>
                                    <th class="d-none d-sm-table-cell">{{ t('size') }}</th>
                                    <th class="text-end">{{ t('action') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="v in versions" :key="v.id">
                                    <td>{{ formatDate(v.timestamp) }}<div class="d-sm-none text-muted">{{ formatSize(v.size) }}</div></td>
                                    <td class="d-none d-sm-table-cell">{{ formatSize(v.size) }}</td>
                                    <td>
                                        <div class="d-flex flex-wrap justify-content-end gap-1">
                                        <button v-if="canCompare" type="button" class="btn btn-outline-secondary btn-sm" :aria-label="t('compare') + ': ' + formatDate(v.timestamp)" @click="compareWithCurrent(v)">
                                            {{ t('compare') }}
                                        </button>
                                        <button v-if="canRestore" type="button" class="btn btn-outline-success btn-sm" :aria-label="t('restore') + ': ' + formatDate(v.timestamp)" @click="restore(v)">
                                            {{ t('restore') || 'Restore' }}
                                        </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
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
