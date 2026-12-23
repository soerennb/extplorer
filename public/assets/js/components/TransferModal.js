/** Finds email addresses in text as people type or paste it, such as "Erika Muster <erika@example.org>; max@example.org". */
const MailAddresses = {
    isValid: (text) => /^[^\s@<>()[\]",;:\\]+@[^\s@<>()[\]",;:\\.]+(?:\.[^\s@<>()[\]",;:\\.]+)+$/.test(text),
    /** @returns {{ valid: string[], invalid: string[] }} */
    parse(text) {
        const found = [];
        // Mail programs write the name before the address: "Muster, Erika" <erika@example.org>
        const rest = text.replace(/("[^"]*"|[^<>"])*<([^<>]*)>/g, (match, _, address) => {
            const before = match.slice(0, match.lastIndexOf('<')).replace(/"[^"]*"/g, ' ');
            found.push(...before.split(/[,;\s]+/).filter((part) => part.includes('@')), address.trim());
            return ' ';
        });
        found.push(...rest.split(/[,;\s]+/).filter(Boolean));
        const unique = [...new Set(found.map((address) => address.toLowerCase()))].filter(Boolean);
        return { valid: unique.filter(this.isValid), invalid: unique.filter((address) => !this.isValid(address)) };
    }
};

/** Brings the files of a transfer to the server. An interrupted file continues where it stopped. */
const TransferUploads = {
    chunkSize: 1024 * 1024,
    async status(sessionId, name) {
        return Api.get(`transfer/status?sessionId=${encodeURIComponent(sessionId)}&fileName=${encodeURIComponent(name)}`);
    },
    /** Position from which the file still has to be sent, or null if all of it has arrived */
    async position(sessionId, item) {
        const { status, uploaded } = await this.status(sessionId, item.name);
        if (status === 'complete') return uploaded === item.file.size ? null : 0;
        return status === 'partial' && uploaded < item.file.size ? uploaded : 0;
    },
    async upload(sessionId, item, { signal, onProgress }) {
        let offset = item.resume ? await this.position(sessionId, item) : 0;
        item.resume = true;
        if (offset === null) return { status: 'success' };
        if (item.source) {
            await Api.post('transfer/stage', { sessionId, files: [{ path: item.source, name: item.name }] }, { signal });
            return { status: 'success' };
        }
        const size = item.file.size;
        const totalChunks = Math.max(1, Math.ceil(size / this.chunkSize));
        // An empty file is sent as one empty part.
        for (let failures = 0, complete = false; !complete;) {
            const index = Math.floor(offset / this.chunkSize);
            const end = Math.min((index + 1) * this.chunkSize, size);
            const form = new FormData();
            form.append('file', item.file.slice(offset, end), 'part');
            for (const [key, value] of Object.entries({ sessionId, fileName: item.name, chunkIndex: index, totalChunks, fileOffset: offset, fileSize: size })) form.append(key, value);
            try {
                await Api.upload('api/transfer/upload', form, { signal });
                offset = end;
                failures = 0;
                complete = offset >= size;
            } catch (error) {
                if (['AbortError', 'SessionExpiredError'].includes(error.name) || ++failures === 3) throw error;
                await new Promise((resolve) => setTimeout(resolve, 1000));
                // The part may have arrived although the answer was lost.
                offset = await this.position(sessionId, item);
                complete = offset === null;
            }
            onProgress(complete || !size ? 1 : offset / size);
        }
        return { status: 'success' };
    }
};

const TransferModal = {
    components: { UploadDropzone, UploadFileList },
    template: `
    <div class="modal fade" id="transferModal" tabindex="-1" data-bs-backdrop="static" aria-labelledby="transferModalTitle">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="transferModalTitle"><i class="ri-send-plane-fill me-2" aria-hidden="true"></i>{{ t('transfer_title') }}</h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close')"></button>
                </div>
                <div class="modal-body" ref="body">
                    <ul class="nav nav-tabs mb-3">
                        <li class="nav-item">
                            <button type="button" class="nav-link" :class="{active: tab === 'new'}" :aria-current="tab === 'new'" @click="tab = 'new'">{{ t('transfer_new') }}</button>
                        </li>
                        <li class="nav-item">
                            <button type="button" class="nav-link" :class="{active: tab === 'history'}" :aria-current="tab === 'history'" @click="showHistory" data-testid="transfer-history">{{ t('transfer_history') }}</button>
                        </li>
                    </ul>

                    <div v-if="tab === 'new' && result" class="text-center py-4" data-testid="transfer-result">
                        <div class="mb-3 text-success display-3"><i class="ri-checkbox-circle-line" aria-hidden="true"></i></div>
                        <h3 class="h4" tabindex="-1" ref="resultTitle">{{ t('transfer_sent') }}</h3>
                        <p class="text-muted">{{ t('transfer_sent_desc') }}</p>
                        <div v-if="result.email_failures.length" class="alert alert-warning text-start small" role="alert">
                            {{ t('transfer_email_failures', { addresses: result.email_failures.join(', ') }) }}
                        </div>
                        <dl class="transfer-summary border rounded p-3 mb-3 small text-start">
                            <div><dt>{{ t('transfer_files') }}</dt><dd>{{ t('shared_links_transfer_files', { count: result.file_count }) }}, {{ formatSize(result.total_size) }}</dd></div>
                            <div><dt>{{ t('transfer_recipients') }}</dt><dd class="text-break">{{ delivered.join(', ') }}</dd></div>
                            <div><dt>{{ t('transfer_expires') }}</dt><dd>{{ formatDate(result.expires_at) }}</dd></div>
                        </dl>
                        <input type="text" class="form-control mb-3" :value="result.link" readonly id="transferLink" :aria-label="t('transfer_link')" @focus="$event.target.select()">
                        <div class="d-flex flex-wrap justify-content-center gap-2">
                            <button type="button" class="btn btn-primary" @click="copyLink(result.link)"><i class="ri-file-copy-line me-1" aria-hidden="true"></i>{{ t('transfer_copy_link') }}</button>
                            <a class="btn btn-outline-primary" :href="result.link" target="_blank" rel="noopener"><i class="ri-external-link-line me-1" aria-hidden="true"></i>{{ t('transfer_open_link') }}</a>
                            <button type="button" class="btn btn-outline-secondary" @click="reset">{{ t('transfer_send_another') }}</button>
                        </div>
                    </div>

                    <div v-else-if="tab === 'new' && capability.available === false" class="alert alert-info mb-0" data-testid="transfer-off">
                        <p class="mb-0">{{ t(mayConfigure ? 'transfer_email_unavailable' : 'transfer_email_admin_required') }}</p>
                        <a v-if="mayConfigure" class="btn btn-primary btn-sm mt-2" :href="settingsUrl">{{ t('transfer_open_settings') }}</a>
                    </div>

                    <div v-else-if="tab === 'new'">
                        <div v-if="draft" class="alert alert-info d-flex flex-wrap align-items-center justify-content-between gap-2">
                            <div><i class="ri-history-line me-2" aria-hidden="true"></i>{{ t('transfer_draft_found', { count: draft.items.length }) }}</div>
                            <div class="d-flex gap-2">
                                <button type="button" class="btn btn-sm btn-outline-secondary" @click="reset">{{ t('transfer_discard') }}</button>
                                <button type="button" class="btn btn-sm btn-primary" @click="resumeDraft">{{ t('transfer_resume') }}</button>
                            </div>
                        </div>
                        <div v-if="problem" class="alert alert-danger small" role="alert" data-testid="transfer-problem">{{ problem }}</div>
                        <div v-if="expected.length" class="alert alert-info small">{{ t('transfer_choose_again', { names: expected.map((item) => item.name).join(', ') }) }}</div>
                        <div v-if="skippedFolders.length" class="alert alert-warning small">{{ t('transfer_empty_folders', { names: skippedFolders.join(', ') }) }}</div>

                        <div class="row g-4">
                            <div class="col-md-6">
                                <upload-dropzone input-id="transfer" :disabled="busy || capability.upload === false" @add="addDropped"></upload-dropzone>
                                <template v-if="files.length">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <span class="small"><strong>{{ t('shared_links_transfer_files', { count: files.length }) }}</strong>, {{ formatSize(totalSize) }}</span>
                                        <button v-if="!busy" type="button" class="btn btn-link btn-sm" @click="files = []">{{ t('transfer_clear_all') }}</button>
                                    </div>
                                    <upload-file-list :files="files" :uploading="busy" :detail="fileDetail" @cancel="cancel" @retry="retry" @remove="remove"></upload-file-list>
                                </template>
                                <p v-if="limitText" class="small text-muted mb-0">{{ limitText }}</p>
                            </div>

                            <form class="col-md-6" id="transferForm" novalidate @submit.prevent="send">
                                <fieldset :disabled="busy">
                                    <div class="mb-3">
                                        <label class="form-label small fw-bold" for="transferRecipientInput">{{ t('transfer_send_to') }}</label>
                                        <ul v-if="recipients.length" class="list-unstyled d-flex flex-wrap gap-1 mb-2">
                                            <li v-for="email in recipients" :key="email" class="transfer-recipient">
                                                <span class="text-truncate" :title="email">{{ email }}</span>
                                                <button type="button" class="btn btn-link" @click="removeRecipient(email)" :aria-label="t('transfer_remove_recipient') + ': ' + email"><i class="ri-close-line" aria-hidden="true"></i></button>
                                            </li>
                                        </ul>
                                        <div class="input-group input-group-sm">
                                            <input type="text" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false" id="transferRecipientInput" ref="recipientField"
                                                class="form-control" :class="{'is-invalid': recipientError}" v-model="recipientInput"
                                                :placeholder="t('transfer_recipient_placeholder')" :aria-invalid="Boolean(recipientError)" aria-describedby="transferRecipientHint"
                                                @keydown.enter.prevent="addRecipients" @keydown="handleRecipientKey" @blur="addRecipients">
                                            <button class="btn btn-outline-primary" type="button" @click="addRecipients">{{ t('transfer_add_recipient') }}</button>
                                        </div>
                                        <div id="transferRecipientHint" class="small mt-1" :class="recipientError ? 'text-danger' : 'text-muted'" :role="recipientError ? 'alert' : null">{{ recipientError || t('transfer_recipient_hint') }}</div>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label small fw-bold" for="transferSenderInput">{{ t('transfer_sender_name') }}</label>
                                        <input id="transferSenderInput" type="text" class="form-control form-control-sm" maxlength="100" autocomplete="name" v-model="form.senderName" aria-describedby="transferSenderHint">
                                        <div class="form-text" id="transferSenderHint">{{ t('transfer_sender_name_hint') }}</div>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label small fw-bold" for="transferSubjectInput">{{ t('transfer_subject') }}</label>
                                        <input id="transferSubjectInput" type="text" class="form-control form-control-sm" maxlength="200" v-model="form.subject" :placeholder="t('transfer_subject_placeholder')">
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label small fw-bold" for="transferMessageInput">{{ t('transfer_message') }}</label>
                                        <textarea id="transferMessageInput" class="form-control form-control-sm" rows="3" maxlength="20000" v-model="form.message" :placeholder="t('transfer_message_placeholder')"></textarea>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label small fw-bold" for="transferExpiresSelect">{{ t('transfer_expires_in') }}</label>
                                        <select id="transferExpiresSelect" class="form-select form-select-sm" v-model.number="form.expiresIn">
                                            <option v-for="days in expiryChoices" :key="days" :value="days">{{ t('transfer_days', { days }) }}</option>
                                        </select>
                                    </div>

                                    <div v-if="capability.sender_email" class="form-check mb-3">
                                        <input class="form-check-input" type="checkbox" id="transferNotifyDownload" v-model="form.notifyDownload" aria-describedby="transferNotifyDownloadHint">
                                        <label class="form-check-label small" for="transferNotifyDownload">{{ t('transfer_notify_download') }}</label>
                                        <div class="form-text" id="transferNotifyDownloadHint">{{ t('transfer_sender_hint', { email: capability.sender_email }) }}</div>
                                    </div>
                                    <p v-else class="small text-muted mb-0">{{ t('transfer_no_sender_email') }}</p>
                                </fieldset>
                            </form>
                        </div>
                    </div>

                    <div v-else>
                        <div class="d-flex flex-wrap gap-2 mb-3" role="group" :aria-label="t('transfer_history')">
                            <button v-for="filter in filters" :key="filter" type="button" class="btn btn-sm" :class="historyFilter === filter ? 'btn-primary' : 'btn-outline-primary'"
                                :aria-pressed="historyFilter === filter" @click="historyFilter = filter">{{ t('transfer_filter_' + filter) }}</button>
                        </div>
                        <div v-if="historyLoading" class="text-center p-3"><div class="spinner-border text-primary" role="status" :aria-label="t('loading')"></div></div>
                        <div v-else-if="historyError" class="alert alert-danger" role="alert">
                            <p class="mb-2">{{ historyError }}</p>
                            <button type="button" class="btn btn-sm btn-outline-danger" @click="showHistory">{{ t('try_again') }}</button>
                        </div>
                        <div v-else-if="!shownHistory.length" class="text-center text-muted p-5">
                            <i class="ri-history-line display-4 opacity-50" aria-hidden="true"></i>
                            <p class="mt-2 mb-0">{{ t(history.length ? 'transfer_no_match' : 'transfer_no_history') }}</p>
                        </div>
                        <ul v-else class="list-group list-group-flush">
                            <li v-for="item in shownHistory" :key="item.hash" class="list-group-item px-0 py-3 d-flex flex-wrap gap-3 align-items-start" data-testid="transfer-entry">
                                <div class="transfer-entry-text small">
                                    <div class="d-flex flex-wrap align-items-center gap-2 fs-6">
                                        <strong class="text-break">{{ item.subject || t('transfer_no_subject') }}</strong>
                                        <span class="badge" :class="statusClasses[item.status]">{{ t('transfer_filter_' + item.status) }}</span>
                                    </div>
                                    <div class="text-break">{{ t('transfer_to', { addresses: item.recipients.join(', ') }) }}</div>
                                    <div class="text-muted">{{ formatDate(item.created_at) }} · {{ t('shared_links_transfer_files', { count: item.file_count }) }}, {{ formatSize(item.total_size) }} · {{ t('transfer_downloads', { count: item.downloads }) }}<template v-if="!item.is_expired"> · {{ countdown(item.expires_in) }}</template></div>
                                </div>
                                <div class="d-flex flex-wrap gap-2">
                                    <button v-if="!item.is_expired" type="button" class="btn btn-sm btn-outline-primary" @click="copyLink(linkOf(item))">{{ t('transfer_copy_link') }}</button>
                                    <button v-if="!item.is_expired && mayExtend(item)" type="button" class="btn btn-sm btn-outline-secondary" :aria-label="t('transfer_extend') + ': ' + (item.subject || t('transfer_no_subject'))" @click="extendTransfer(item)" data-testid="transfer-extend">{{ t('transfer_extend') }}</button>
                                    <button type="button" class="btn btn-sm btn-outline-danger" @click="endTransfer(item)">{{ t(item.is_expired ? 'transfer_delete' : 'transfer_end') }}</button>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <div v-if="tab === 'new' && !result && capability.available !== false" class="modal-footer">
                    <span class="small text-muted me-auto" role="status">{{ busy ? (uploading ? t('transfer_uploading', { progress: totalProgress }) : t('transfer_sending')) : '' }}</span>
                    <button v-if="uploading" type="button" class="btn btn-outline-secondary" @click="stop">{{ t('cancel') }}</button>
                    <button type="submit" form="transferForm" class="btn btn-primary" :disabled="busy || !files.length" data-testid="transfer-submit">
                        <span v-if="busy" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>{{ t('transfer_button') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
    `,
    setup() {
        const { ref, reactive, computed, nextTick, onMounted } = Vue;
        const t = (key, params) => i18n.t(key, params);
        const { files, uploading, totalProgress, isFailed, add, remove, cancel, retry, stop, run } = useUploadQueue();
        const formatSize = (bytes) => formatBytes(bytes || 0, i18n.locale);
        const formatDate = (timestamp) => timestamp ? i18n.formatDate(timestamp, { dateStyle: 'medium', timeStyle: 'short' }) : t('never');

        const capability = ref({});
        const tab = ref('new');
        const recipients = ref([]);
        const recipientInput = ref('');
        const recipientError = ref('');
        const recipientField = ref(null);
        const body = ref(null);
        const resultTitle = ref(null);
        const finishing = ref(false);
        const problem = ref('');
        const result = ref(null);
        const skippedFolders = ref([]);
        const form = reactive({ subject: '', message: '', senderName: '', expiresIn: 0, notifyDownload: null });
        let sessionId = '';
        let modal = null;
        let isOpen = false;

        const busy = computed(() => uploading.value || finishing.value);
        const totalSize = computed(() => files.value.reduce((sum, item) => sum + item.file.size, 0));
        const limitText = computed(() => capability.value.max_file_bytes ? t('upload_max_size', { size: formatSize(capability.value.max_file_bytes) }) : '');
        const fileDetail = (item) => item.source ? t('transfer_from_server') : '';
        const expiryChoices = computed(() => {
            const longest = capability.value.max_expiry_days || 30;
            const choices = [1, 3, 7, 14, 30, 60, 90, 180, 365].filter((days) => days < longest);
            return [...new Set([...choices, longest, form.expiresIn])].filter((days) => days > 0 && days <= longest).sort((a, b) => a - b);
        });

        // --- Files ---
        /** Names must differ inside of a transfer, also where upper and lower case are the same. */
        const freeName = (path) => {
            const names = new Set();
            const folders = new Set();
            for (const { name } of files.value) {
                const parts = name.toLowerCase().split('/');
                names.add(parts.join('/'));
                for (let depth = 1; depth < parts.length; depth++) folders.add(parts.slice(0, depth).join('/'));
            }
            const isTaken = (name) => {
                const parts = name.toLowerCase().split('/');
                return names.has(parts.join('/')) || folders.has(parts.join('/'))
                    || parts.some((_, depth) => depth > 0 && names.has(parts.slice(0, depth).join('/')));
            };
            if (!isTaken(path)) return path;
            const [, folder, base, extension] = path.match(/^(.*\/)?(.+?)(\.[^./]+)?$/);
            for (let number = 1; ; number++) {
                const name = `${folder || ''}${base} (${number})${extension || ''}`;
                if (!isTaken(name)) return name;
                // A file has the name of a folder on the way.
                if (number > files.value.length) return freeName(path.replace(/^[^/]+/, (first) => first + ' (1)'));
            }
        };
        const addFile = (file, path, { source = '', unreadable = false } = {}) => {
            const name = freeName(path);
            const limit = capability.value.max_file_bytes;
            const problem = unreadable ? t('upload_unreadable') : limit && file.size > limit ? t('upload_exceeds_limit', { size: formatSize(limit) }) : '';
            const known = expected.value.findIndex((item) => item.name === name && item.size === file.size && item.modified === file.lastModified);
            if (known >= 0) expected.value.splice(known, 1);
            add({ file, name, source, relativePath: name === file.name ? '' : name, resume: known >= 0 }, problem);
        };
        const addDropped = (dropped) => {
            problem.value = '';
            skippedFolders.value = dropped.emptyFolders;
            for (const { file, relativePath } of dropped.files) addFile(file, relativePath || file.name);
            for (const path of dropped.unreadable) addFile({ name: path.split('/').pop(), size: 0 }, path, { unreadable: true });
        };

        // --- Recipients ---
        const addRecipients = () => {
            const { valid, invalid } = MailAddresses.parse(recipientInput.value);
            recipients.value = [...new Set([...recipients.value, ...valid])];
            // What was not understood stays in the field.
            recipientInput.value = invalid.join(', ');
            const limit = capability.value.max_recipients;
            if (invalid.length) recipientError.value = t('transfer_invalid_recipients', { addresses: invalid.join(', ') });
            else if (limit && recipients.value.length > limit) recipientError.value = t('error_recipient_count', { count: limit });
            else recipientError.value = '';
            return !recipientError.value;
        };
        const handleRecipientKey = (event) => {
            // A comma may also belong to a name: "Muster, Erika <erika@example.org>".
            if (event.key === ';' || (event.key === ',' && recipientInput.value.includes('@'))) {
                event.preventDefault();
                addRecipients();
            }
        };
        const removeRecipient = (email) => {
            recipients.value = recipients.value.filter((other) => other !== email);
            addRecipients();
            recipientField.value?.focus();
        };

        // --- Interrupted transfers ---
        const draft = ref(null);
        const expected = ref([]);
        const saveDraft = () => accountStorage.set('transfer_resume', JSON.stringify({
            sessionId, recipients: recipients.value, form: { ...form }, timestamp: Date.now(),
            items: files.value.map(({ name, source, file }) => ({ name, source, size: file.size, modified: file.lastModified }))
        }));
        const forgetDraft = () => {
            draft.value = null;
            accountStorage.set('transfer_resume', '');
        };
        const findDraft = () => {
            draft.value = null;
            if (files.value.length || result.value) return;
            try {
                const saved = JSON.parse(accountStorage.get('transfer_resume') || 'null');
                if (saved?.sessionId && Array.isArray(saved.items) && Date.now() - saved.timestamp < 86400000) draft.value = saved;
                else forgetDraft();
            } catch (error) { forgetDraft(); }
        };
        /** Files on this computer have to be chosen again; the browser does not remember them. */
        const resumeDraft = () => {
            const saved = draft.value;
            sessionId = saved.sessionId;
            recipients.value = saved.recipients || [];
            Object.assign(form, saved.form);
            draft.value = null;
            for (const item of saved.items) {
                if (item.source) add({ file: { name: item.name.split('/').pop(), size: item.size }, name: item.name, source: item.source, resume: true });
            }
            expected.value = saved.items.filter((item) => !item.source);
        };

        const reset = () => {
            files.value = [];
            recipients.value = [];
            expected.value = [];
            skippedFolders.value = [];
            recipientInput.value = recipientError.value = problem.value = '';
            Object.assign(form, {
                subject: '', message: '', senderName: accountStorage.get('sender_name') || '',
                expiresIn: capability.value.default_expiry_days || 7, notifyDownload: capability.value.notify_default === true
            });
            result.value = null;
            sessionId = '';
            forgetDraft();
        };

        // --- Sending ---
        const fail = (message) => {
            problem.value = message;
            body.value?.scrollTo({ top: 0 });
            if (!isOpen) AppDialogs.showError(new Error(message));
        };
        const send = async () => {
            if (busy.value || !files.value.length) return;
            problem.value = '';
            if (!addRecipients() || !recipients.value.length) {
                recipientError.value ||= t('transfer_require_recipient');
                recipientField.value?.focus();
                return;
            }
            if (files.value.some((item) => !item.valid)) return fail(t('transfer_blocked_files'));
            sessionId ||= Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');
            saveDraft();
            files.value.filter(isFailed).forEach(retry);
            await run((item, options) => TransferUploads.upload(sessionId, item, options));
            // Files that were canceled or failed must be sent again or removed first.
            if (files.value.some(isFailed)) return fail(t('transfer_upload_incomplete'));
            if (files.value.some((item) => item.status === 'pending') || !files.value.length) return;
            finishing.value = true;
            try {
                result.value = await Api.post('transfer/send', {
                    ...form, sessionId, recipients: recipients.value, files: files.value.map((item) => item.name),
                    locale: i18n.locale, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                });
                accountStorage.set('sender_name', form.senderName);
                files.value = [];
                expected.value = [];
                forgetDraft();
                if (isOpen) nextTick(() => resultTitle.value?.focus());
                else AppDialogs.showToast(t('transfer_sent'));
            } catch (error) {
                // The next attempt checks what the server still has.
                files.value.forEach(retry);
                fail(error.message);
            } finally { finishing.value = false; }
        };
        const delivered = computed(() => (result.value?.recipients || []).filter((email) => !result.value.email_failures.includes(email)));

        // --- History ---
        const filters = ['all', 'active', 'downloaded', 'expired'];
        const statusClasses = { active: 'bg-primary', downloaded: 'bg-success', expired: 'bg-secondary' };
        const history = ref([]);
        const historyFilter = ref('all');
        const historyLoading = ref(false);
        const historyError = ref('');
        const shownHistory = computed(() => history.value.filter((item) => historyFilter.value === 'all' || item.status === historyFilter.value));
        const showHistory = async () => {
            tab.value = 'history';
            historyLoading.value = true;
            historyError.value = '';
            try { history.value = await Api.get('transfer/history'); }
            catch (error) { historyError.value = error.message; }
            finally { historyLoading.value = false; }
        };
        // A transfer that already runs as long as allowed has nothing to gain.
        const mayExtend = (item) => hasPermission('share') && Number(item.expires_in) < (capability.value.max_expiry_days - 1) * 86400;
        const extendTransfer = async (item) => {
            const choices = expiryChoices.value.filter((days) => days * 86400 > item.expires_in);
            const { value } = await Swal.fire({
                title: t('transfer_extend'),
                input: 'select',
                inputLabel: t('transfer_extend_from_today'),
                inputOptions: Object.fromEntries(choices.map((days) => [days, t('transfer_days', { days })])),
                showCancelButton: true,
                confirmButtonText: t('transfer_extend'),
                cancelButtonText: t('cancel')
            });
            if (!value) return;
            try {
                await Api.post(`transfer/${item.hash}/extend`, { days: Number(value) });
                AppDialogs.showToast(t('transfer_extended'));
                await showHistory();
            } catch (error) { AppDialogs.showError(error); }
        };
        const linkOf = (item) => Api.route('s/' + item.hash);
        const countdown = (seconds) => {
            const days = Math.ceil(seconds / 86400);
            return days <= 1 ? t('transfer_expires_within_day') : t('transfer_expires_in_days', { days });
        };
        const endTransfer = async (item) => {
            if (!item.is_expired && !await AppDialogs.confirmDialog(t('transfer_end_title'), t('transfer_end_text', { count: item.recipient_count }), t('transfer_end'), true)) return;
            try {
                await Api.delete('transfer/' + item.hash);
                history.value = history.value.filter((other) => other.hash !== item.hash);
                AppDialogs.showToast(t(item.is_expired ? 'transfer_deleted' : 'transfer_ended'));
            } catch (error) { AppDialogs.showError(error); }
        };

        const show = () => {
            tab.value = 'new';
            modal.show();
        };
        const open = () => {
            if (result.value && !busy.value) reset();
            show();
        };
        const openHistory = () => {
            show();
            showHistory();
        };
        const openWithFiles = (entries) => {
            if (!busy.value) {
                reset();
                for (const entry of entries.filter((item) => item.type !== 'dir')) addFile({ name: entry.name, size: entry.size }, entry.name, { source: entry.path });
            }
            show();
        };

        onMounted(() => {
            const element = document.getElementById('transferModal');
            modal = new bootstrap.Modal(element);
            window.addEventListener('beforeunload', (event) => { if (busy.value) event.preventDefault(); });
            element.addEventListener('hidden.bs.modal', () => { isOpen = false; });
            element.addEventListener('show.bs.modal', async () => {
                isOpen = true;
                findDraft();
                form.senderName ||= accountStorage.get('sender_name') || '';
                // Settings and the address of the account may have changed since the last time.
                try { capability.value = await Api.get('transfer/capability'); }
                catch (error) { console.warn('Transfer details unavailable', error); }
                form.expiresIn = Math.min(form.expiresIn || capability.value.default_expiry_days || 7, capability.value.max_expiry_days || 30);
                form.notifyDownload ??= capability.value.notify_default === true;
            });
        });

        return {
            t, body, resultTitle, recipientField, formatSize, formatDate, tab, capability, form, problem, result, delivered, busy, uploading, finishing,
            files, totalSize, totalProgress, limitText, fileDetail, addDropped, remove, cancel, retry, stop, skippedFolders,
            recipients, recipientInput, recipientError, addRecipients, handleRecipientKey, removeRecipient, expiryChoices,
            draft, expected, resumeDraft, reset, send, copyLink: AppDialogs.copyText,
            filters, statusClasses, history, historyFilter, historyLoading, historyError, shownHistory, showHistory, linkOf, countdown, endTransfer, mayExtend, extendTransfer, open, openHistory, openWithFiles,
            mayConfigure: hasPermission('admin_settings'), settingsUrl: Api.route('admin') + '#settings/email'
        };
    }
};
