/** Files waiting to be uploaded, one after the other. The upload dialog and the dialog for sending files use it. */
const useUploadQueue = () => {
    const { ref, computed } = Vue;
    const files = ref([]);
    const uploading = ref(false);
    let nextId = 1;
    let stopping = false;

    const isFinished = (item) => ['done', 'skipped', 'pending_scan'].includes(item.status);
    const isFailed = (item) => ['error', 'canceled', 'blocked'].includes(item.status);

    /** @param problem Reason why the file cannot be uploaded, or an empty string */
    const add = (entry, problem = '') => {
        files.value.push({
            relativePath: '', ...entry,
            id: nextId++, valid: !problem, error: problem, errorMessage: problem,
            status: problem ? 'blocked' : 'pending', progress: 0, resultPath: '', controller: null
        });
    };
    const remove = (item) => {
        if (item.status !== 'uploading') files.value = files.value.filter((other) => other.id !== item.id);
    };
    const cancel = (item) => {
        item.controller?.abort();
        item.status = 'canceled';
        item.errorMessage = i18n.t('upload_canceled');
    };
    const retry = (item) => Object.assign(item, {
        status: item.valid ? 'pending' : 'blocked', progress: 0, errorMessage: item.error, resultPath: ''
    });
    /** Interrupt the run. Everything that is not finished waits again. */
    const stop = () => {
        stopping = true;
        files.value.find((item) => item.status === 'uploading')?.controller?.abort();
    };

    /**
     * Upload until nothing is waiting. Files that are added meanwhile join the run.
     * @param send (item, { signal, onProgress }) => { status, path }
     * @returns {Promise<boolean>} Whether there was anything to do
     */
    const run = async (send) => {
        const next = () => files.value.find((item) => item.valid && item.status === 'pending');
        if (uploading.value || !next()) return false;
        uploading.value = true;
        stopping = false;
        for (let item = next(); item && !stopping; item = next()) {
            Object.assign(item, { status: 'uploading', progress: 0, errorMessage: '', resultPath: '', controller: new AbortController() });
            try {
                const result = await send(item, {
                    signal: item.controller.signal,
                    onProgress: (fraction) => { item.progress = Math.min(99, Math.round(fraction * 100)); }
                });
                if (result.status === 'canceled') throw new DOMException('Upload canceled', 'AbortError');
                item.progress = 100;
                item.resultPath = result.path || '';
                item.status = ['skipped', 'pending_scan'].includes(result.status) ? result.status : 'done';
            } catch (error) {
                if (stopping) retry(item);
                else if (error.name === 'AbortError') cancel(item);
                else Object.assign(item, { status: 'error', errorMessage: error.message });
            } finally { item.controller = null; }
        }
        uploading.value = false;
        return true;
    };

    const active = computed(() => files.value.filter((item) => !isFailed(item)));
    const totalProgress = computed(() => {
        const total = active.value.reduce((sum, item) => sum + item.file.size, 0);
        const sent = active.value.reduce((sum, item) => sum + (isFinished(item) ? item.file.size : Math.round(item.file.size * item.progress / 100)), 0);
        return total > 0 ? Math.round(sent / total * 100) : 0;
    });
    const completedCount = computed(() => files.value.filter(isFinished).length);
    const failedCount = computed(() => files.value.filter(isFailed).length);

    const canceledCount = computed(() => files.value.filter((item) => item.status === 'canceled').length);
    /** What became of the files, such as "3 uploaded, 1 failed" */
    const summary = computed(() => [
        [completedCount.value, 'upload_summary_done'], [failedCount.value - canceledCount.value, 'upload_summary_failed'], [canceledCount.value, 'upload_summary_canceled']
    ].filter(([count]) => count > 0).map(([count, key]) => i18n.t(key, { count })).join(', '));

    return { summary, canceledCount, files, uploading, isFinished, isFailed, add, remove, cancel, retry, stop, run, totalProgress, completedCount, failedCount };
};
