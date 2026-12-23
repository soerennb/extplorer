const ShareModal = {
    components: { FolderRecipients },
    template: `
    <div class="modal fade" id="shareModal" tabindex="-1" aria-labelledby="shareModalTitle">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="shareModalTitle"><i class="ri-share-line me-2" aria-hidden="true"></i> {{ t('share_title') || 'Share' }}</h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                </div>
                <div class="modal-body">
                    <div v-if="currentFile" class="alert alert-light border small mb-3 d-flex align-items-start gap-2" data-testid="share-target">
                        <i class="ri-share-line mt-1" aria-hidden="true"></i>
                        <div class="min-w-0">
                            <div class="text-muted">{{ t('share_target_label', 'Sharing') }}</div>
                            <div class="fw-semibold text-break">{{ displayName(currentFile) }}</div>
                            <div class="text-muted text-break">{{ displayPath(targetPath) }}</div>
                        </div>
                    </div>
                    <folder-recipients v-if="ownFolder" :key="targetPath" :path="targetPath" @change="onRecipientsChange"></folder-recipients>
                    <h3 v-if="ownFolder" class="h6 mb-1">{{ t('share_public_link') }}</h3>
                    <div v-if="loading" class="text-center py-3"><div class="spinner-border" role="status" :aria-label="t('loading') || 'Loading'"></div></div>

                    <div v-else-if="currentShare">
                        <div v-if="shareExpired" class="alert alert-warning border small mb-3" role="status">
                            <strong>{{ t('share_link_expired', 'This link has expired') }}</strong>
                            <div>{{ t('share_link_expired_desc', 'Nobody can open it. Choose a new expiry below to use the same link again.') }}</div>
                        </div>
                        <div v-else-if="usedUp" class="alert alert-warning border small mb-3" role="status">{{ t('share_used_up') }}</div>
                        <div v-else class="alert alert-success border small mb-3" role="status">
                            <strong>{{ t('share_link_active', 'Public link active') }}</strong>
                            <div>{{ t('share_link_active_desc', 'Anyone with access to this link can use it according to the settings below.') }}</div>
                        </div>

                        <label class="form-label small fw-bold" for="shareUrlInput">{{ t('share_public_link', 'Public link') }}</label>
                        <div class="input-group mb-3">
                            <input type="text" class="form-control" :value="shareUrl" readonly id="shareUrlInput" :aria-label="t('share_public_link', 'Public link')">
                            <button type="button" class="btn btn-primary" @click="copyLink"><i class="ri-file-copy-line me-1" aria-hidden="true"></i>{{ t('copy') || 'Copy' }}</button>
                            <button type="button" class="btn btn-outline-secondary" @click="openLink" :title="t('share_open_link', 'Open link')" :aria-label="t('share_open_link', 'Open link')"><i class="ri-external-link-line" aria-hidden="true"></i></button>
                        </div>

                        <div class="alert alert-light border small mb-3">
                            <div><strong>{{ t('share_created_at', 'Created') }}:</strong> {{ formatDate(currentShare.created_at) }}</div>
                            <div><strong>{{ t('share_mode_label') || 'Mode' }}:</strong> {{ modeLabel(currentShare.mode) }}</div>
                            <div>
                                <strong>{{ t('expires') }}:</strong>&nbsp;
                                <span v-if="currentShare.expires_at">{{ formatDate(currentShare.expires_at) }} <span class="text-muted">({{ expiryHuman(currentShare.expires_at) }})</span></span>
                                <span v-else>{{ t('share_no_expiry', 'No expiry') }}</span>
                            </div>
                            <div>
                                <strong>{{ t('password') || 'Password' }}:</strong>&nbsp;
                                <span>{{ currentShare.password_protected ? t('password_protected') : t('share_no_password', 'No password') }}</span>
                            </div>
                            <div><strong>{{ t('downloads') || 'Downloads' }}:</strong> {{ currentShare.max_downloads ? t('share_downloads_of', '', { count: currentShare.downloads, max: currentShare.max_downloads }) : currentShare.downloads }}</div>
                        </div>

                        <div v-if="knownPassword" class="alert alert-warning small" role="status">
                            <div class="fw-semibold">{{ t('share_password_for_link', 'Password for this link') }}</div>
                            <div class="d-flex align-items-center flex-wrap gap-2 mt-1">
                                <code class="user-select-all text-break">{{ knownPassword }}</code>
                                <button type="button" class="btn btn-outline-secondary btn-sm" @click="copyPassword">{{ t('copy') || 'Copy' }}</button>
                            </div>
                            <div class="small mt-1">{{ t('share_password_session_hint', 'Shown only during this session. Copy it before closing the share.') }}</div>
                        </div>

                        <details class="border-top pt-3" :open="editOpen" @toggle="editOpen = $event.target.open">
                        <summary class="h6 mb-2">{{ t('share_edit_settings', 'Change link settings') }}</summary>
                        <form @submit.prevent="updateShare">
                            <input type="hidden" name="share_edit_username" autocomplete="username" :value="targetPath || ''">

                            <div v-if="editModeOptions.length > 1" class="mb-3">
                                <label class="form-label" for="shareEditModeSelect">{{ t('share_mode_label') || 'Share Mode' }}</label>
                                <select id="shareEditModeSelect" class="form-select" v-model="editForm.mode" :disabled="modeOptions.length <= 1">
                                    <option v-for="opt in editModeOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                                </select>
                                <div class="form-text">{{ t('share_mode_read_help') }}</div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label" for="shareEditExpirySelect">{{ t('expiration') || 'Expiration' }}</label>
                                <select id="shareEditExpirySelect" class="form-select" v-model="editForm.expiryDays">
                                    <option v-for="days in editExpiryOptions" :key="days" :value="days">
                                        {{ days === 0 ? (t('share_no_expiry', 'No expiry')) : (days + ' ' + (days === 1 ? (t('day') || 'Day') : (t('days') || 'Days'))) }}
                                    </option>
                                </select>
                                <div class="form-text">{{ t('share_edit_expiry_hint', 'The link stays the same when you change its expiry.') }}</div>
                            </div>

                            <div v-if="editForm.mode === 'read'" class="mb-3">
                                <label class="form-label" for="shareEditMaxDownloads">{{ t('share_max_downloads') }}</label>
                                <input id="shareEditMaxDownloads" type="number" class="form-control" min="1" max="9999" step="1" inputmode="numeric" v-model="editForm.maxDownloads" :placeholder="t('share_max_downloads_none')" aria-describedby="shareEditMaxDownloadsHint">
                                <div class="form-text" id="shareEditMaxDownloadsHint">{{ t('share_max_downloads_hint') }}</div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label" for="shareEditPassword">{{ t('share_new_password', 'New password (optional)') }}</label>
                                <div class="input-group">
                                    <input :aria-invalid="editForm.error && editForm.error.password ? 'true' : null" :aria-describedby="editForm.error && editForm.error.password ? 'shareEditPasswordError' : null" id="shareEditPassword" :type="editForm.passwordVisible ? 'text' : 'password'" class="form-control" v-model="editForm.newPassword" autocomplete="new-password" :placeholder="t('share_password_keep_placeholder', 'Leave blank to keep the current password')" :class="{ 'is-invalid': editForm.error && editForm.error.password }" @input="editForm.removePassword = false">
                                    <button type="button" class="btn btn-outline-secondary" @click="editForm.passwordVisible = !editForm.passwordVisible" :aria-label="editForm.passwordVisible ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password')" :aria-pressed="editForm.passwordVisible ? 'true' : 'false'">
                                        <i :class="editForm.passwordVisible ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <div id="shareEditPasswordError" v-if="editForm.error && editForm.error.password" class="invalid-feedback d-block" role="alert">{{ editForm.error.password }}</div>
                                <div class="form-text">{{ t('share_password_length_hint') }}</div>
                            </div>

                            <div v-if="editForm.newPassword" class="mb-3">
                                <label class="form-label" for="shareEditPasswordConfirm">{{ t('confirm_new_password', 'Confirm new password') }}</label>
                                <input :aria-invalid="editForm.error && editForm.error.confirm ? 'true' : null" :aria-describedby="editForm.error && editForm.error.confirm ? 'shareEditPasswordConfirmError' : null" id="shareEditPasswordConfirm" type="password" class="form-control" :class="{ 'is-invalid': editForm.error && editForm.error.confirm }" v-model="editForm.newPasswordConfirm" autocomplete="new-password">
                                <div id="shareEditPasswordConfirmError" v-if="editForm.error && editForm.error.confirm" class="invalid-feedback d-block" role="alert">{{ editForm.error.confirm }}</div>
                            </div>

                            <div v-if="currentShare.password_protected" class="form-check mb-2">
                                <input class="form-check-input" type="checkbox" id="shareEditRemovePassword" v-model="editForm.removePassword" :disabled="policy.require_password || Boolean(editForm.newPassword)" @change="onRemovePasswordChange">
                                <label class="form-check-label small" for="shareEditRemovePassword">{{ t('share_remove_password', 'Remove password protection') }}</label>
                            </div>
                            <div v-if="policy.require_password" class="form-text mb-2">{{ t('share_policy_password_required', 'Password is required by policy.') }}</div>

                            <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                                {{ loading ? t('saving', 'Saving…') : t('share_save_changes', 'Save changes') }}
                            </button>
                            <div class="form-text mt-2">{{ t('share_edit_hint', 'Changes apply immediately to this same link.') }}</div>
                        </form>
                        </details>

                        <div class="d-flex align-items-center justify-content-between gap-2 border-top mt-3 pt-3">
                            <span class="small text-muted">{{ t('share_stop_secondary_hint', 'Revoke access for everyone with this link.') }}</span>
                            <button type="button" class="btn btn-outline-danger btn-sm" :disabled="loading" @click="deleteShare">{{ t('stop_sharing') || 'Stop Sharing' }}</button>
                        </div>
                    </div>

                    <div v-else>
                        <p class="small text-muted">{{ t('share_desc') || 'Create a public link for this item.' }}</p>

                        <div v-if="!isDirectory && transferAvailable" class="d-grid mb-3">
                            <button type="button" class="btn btn-outline-primary btn-sm" @click="sendCopy">
                                <i class="ri-send-plane-fill me-2" aria-hidden="true"></i> {{ t('send_files') || 'Send a Copy' }}
                            </button>
                        </div>

                        <form @submit.prevent="createShare">
                        <input type="hidden" name="share_username" autocomplete="username" :value="targetPath || ''">
                        <div v-if="policyLoaded && (policy.require_password || policy.require_expiry || (policy.allow_upload_mode && isDirectory))" class="alert alert-light border small">
                            <div v-if="policy.require_password">
                                <strong>{{ t('share_policy_password_required', 'Password is required by policy.') }}</strong>
                            </div>
                            <div v-if="policy.require_expiry">
                                {{ t('share_policy_expiry_required', 'Expiry is required. Default: {days} days.', { days: policy.default_expiry_days }) }}
                            </div>
                            <div v-if="policy.require_expiry">
                                {{ t('share_policy_max_expiry', 'Links can expire after at most {days} days.', { days: policy.max_expiry_days }) }}
                            </div>
                            <div v-if="policy.allow_upload_mode && isDirectory">
                                {{ t('share_policy_upload_allowed', 'Upload-mode links are available for folders.') }}
                            </div>
                        </div>

                        <div v-if="modeOptions.length > 1" class="mb-3">
                            <label class="form-label" for="shareModeSelect">{{ t('share_mode_label') || 'Share Mode' }}</label>
                            <select id="shareModeSelect" class="form-select" v-model="form.mode">
                                <option v-for="opt in modeOptions" :key="opt.value" :value="opt.value">
                                    {{ opt.label }}
                                </option>
                            </select>
                            <div class="form-text">{{ t('share_mode_read_help') }}</div>
                        </div>

                        <div v-if="form.mode === 'upload'" class="alert alert-warning small">
                            <div class="fw-bold mb-1">{{ t('share_mode_upload_title', 'Upload-only share') }}</div>
                            <div>{{ t('share_mode_upload_desc', 'Recipients can upload files but cannot download existing content.') }}</div>
                            <div class="mt-1">
                                <span v-if="uploadPolicy.max_file_bytes > 0">
                                    {{ t('share_mode_upload_max_file', 'Max file size: {size}', { size: formatSize(uploadPolicy.max_file_bytes) }) }}
                                </span>
                                <span v-else>
                                    {{ t('share_mode_upload_no_max_file', 'No max file size configured.') }}
                                </span>
                            </div>
                            <div v-if="uploadPolicy.allowed_extensions_label" class="mt-1">
                                {{ t('share_mode_upload_allowed_types', 'Allowed types: {types}', { types: uploadPolicy.allowed_extensions_label }) }}
                            </div>
                            <div class="mt-1">
                                <span v-if="uploadPolicy.quota_mb > 0">
                                    {{ t('share_mode_upload_quota', 'Total quota: {quota} MB', { quota: uploadPolicy.quota_mb }) }}
                                </span>
                                <span v-else>
                                    {{ t('share_mode_upload_no_quota', 'No total quota configured.') }}
                                </span>
                            </div>
                            <div class="mt-1">
                                <span v-if="uploadPolicy.max_files > 0">
                                    {{ t('share_mode_upload_max_files', 'Max files: {count}', { count: uploadPolicy.max_files }) }}
                                </span>
                                <span v-else>
                                    {{ t('share_mode_upload_no_max_files', 'No max file count configured.') }}
                                </span>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label" for="sharePasswordInput">
                                {{ policy.require_password ? (t('password') || 'Password') : (t('password_optional') || 'Password (Optional)') }}
                            </label>
                            <div class="input-group">
                                <input id="sharePasswordInput" :aria-invalid="createError.password ? 'true' : null" aria-describedby="sharePasswordInputError" :type="createPasswordVisible ? 'text' : 'password'" class="form-control" :class="{ 'is-invalid': createError.password }" v-model="form.password" :placeholder="policy.require_password ? t('share_password_required_placeholder', 'Enter a password') : t('share_password_optional_placeholder', 'Leave blank for no password')" autocomplete="new-password" @input="createError.password = ''">
                                <button type="button" class="btn btn-outline-secondary" @click="createPasswordVisible = !createPasswordVisible" :aria-label="createPasswordVisible ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password')" :aria-pressed="createPasswordVisible ? 'true' : 'false'">
                                    <i :class="createPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                                </button>
                            </div>
                            <div v-if="createError.password" id="sharePasswordInputError" class="invalid-feedback d-block" role="alert">{{ createError.password }}</div>
                            <div class="form-text">
                                {{ t('share_password_length_hint') }}
                                {{ policy.require_password ? t('share_password_required_hint', 'A password must be set before the link can be created.') : t('share_password_optional_hint', 'Leave this empty to create a link without password protection.') }}
                            </div>
                        </div>

                        <div v-if="form.password" class="mb-3">
                            <label class="form-label" for="sharePasswordConfirmInput">{{ t('share_password_confirm', 'Confirm password') }}</label>
                            <input id="sharePasswordConfirmInput" :aria-invalid="createError.confirm ? 'true' : null" aria-describedby="sharePasswordConfirmInputError" type="password" class="form-control" :class="{ 'is-invalid': createError.confirm }" v-model="form.passwordConfirm" autocomplete="new-password" @input="createError.confirm = ''">
                            <div v-if="createError.confirm" id="sharePasswordConfirmInputError" class="invalid-feedback d-block" role="alert">{{ createError.confirm }}</div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label" for="shareExpirySelect">
                                {{ policy.require_expiry ? (t('expiration') || 'Expiration') : (t('expiration_optional') || 'Expiration (Optional)') }}
                            </label>
                            <select id="shareExpirySelect" class="form-select" v-model="form.expiryDays">
                                <option v-if="!policy.require_expiry" :value="0">{{ t('share_no_expiry', 'No expiry') }}</option>
                                <option v-for="days in expiryOptions" :key="days" :value="days">
                                    {{ days }} {{ days === 1 ? (t('day') || 'Day') : (t('days') || 'Days') }}
                                </option>
                            </select>
                            <div v-if="expiryPreview" class="form-text">{{ t('share_expires_preview', 'Expires {date}', { date: expiryPreview }) }}</div>
                            <div v-else class="form-text">{{ t('share_no_expiry_hint', 'This link will not expire unless it is revoked.') }}</div>
                        </div>

                        <div v-if="form.mode === 'read'" class="mb-3">
                            <label class="form-label" for="shareMaxDownloads">{{ t('share_max_downloads') }}</label>
                            <input id="shareMaxDownloads" type="number" class="form-control" min="1" max="9999" step="1" inputmode="numeric" v-model="form.maxDownloads" :placeholder="t('share_max_downloads_none')" aria-describedby="shareMaxDownloadsHint">
                            <div class="form-text" id="shareMaxDownloadsHint">{{ t('share_max_downloads_hint') }}</div>
                        </div>

                        <button type="submit" class="btn btn-primary w-100" :disabled="loading">{{ t('create_link') || 'Create Link' }}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
    props: {
        transferAvailable: {
            type: Boolean,
            default: false
        }
    },
    setup(props, context) {
        const { ref, reactive, computed, onMounted, nextTick } = Vue;
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            if (value === key) {
                return fallback || key;
            }
            return value;
        };
        const loading = ref(false);
        const displayName = (entry) => StorageNames.name(entry);
        const displayPath = (path) => StorageNames.path(path);
        const currentFile = ref(null);
        const currentShare = ref(null);
        const targetPath = ref('');
        const isDirectory = ref(false);
        const form = reactive({ password: '', passwordConfirm: '', expiryDays: 0, mode: 'read', maxDownloads: '' });
        const editForm = reactive({ maxDownloads: '', mode: 'read', expiryDays: 0, initialExpiryDays: 0, newPassword: '', newPasswordConfirm: '', removePassword: false, passwordVisible: false, error: {} });
        const createPasswordVisible = ref(false);
        const createError = reactive({ password: '', confirm: '' });
        const knownPassword = ref('');
        const policyLoaded = ref(false);
        const policy = reactive({
            require_password: false,
            require_expiry: false,
            default_expiry_days: 7,
            max_expiry_days: 30,
            allow_upload_mode: false,
            available_modes: ['read'],
            upload_policy: {
                max_file_bytes: 0,
                allowed_extensions: [],
                allowed_extensions_label: '',
                quota_mb: 0,
                max_files: 0
            }
        });
        let modalInstance = null;
        let modalEl = null;
        let lastFocus = null;

        /** Folders of the own files can also go to accounts and groups. */
        const ownFolder = computed(() => isDirectory.value && targetPath.value.startsWith('Home/') && hasPermission('share'));
        const hasRecipients = ref(false);
        /** The mark in the file list stays as long as there is a link or a recipient. */
        const announce = () => context.emit('change', { path: targetPath.value, shared: Boolean(currentShare.value) || hasRecipients.value });
        const onRecipientsChange = (shared) => {
            if (hasRecipients.value === shared) return;
            hasRecipients.value = shared;
            if (!loading.value) announce();
        };

        const shareUrl = computed(() => {
            if (!currentShare.value) return '';
            return Api.route('s/' + currentShare.value.hash);
        });
        const shareExpired = computed(() => Boolean(currentShare.value?.expires_at) && Number(currentShare.value.expires_at) * 1000 <= Date.now());
        const usedUp = computed(() => Number(currentShare.value?.max_downloads) > 0 && currentShare.value.downloads >= currentShare.value.max_downloads);
        /** A new link shows its settings once; they open for changing on request. */
        const editOpen = ref(false);
        /** The form is replaced while it is sent, so the element that had the focus is gone. */
        const focus = (selector) => nextTick(() => document.querySelector('#shareModal ' + selector)?.focus());
        const uploadPolicy = computed(() => policy.upload_policy || {});
        const modeOptions = computed(() => {
            const options = [
                { value: 'read', label: t('share_mode_read', 'Read-only (view and download)') }
            ];
            if (policy.allow_upload_mode && isDirectory.value) {
                options.push({ value: 'upload', label: t('share_mode_upload', 'Upload-only (receive files)') });
            }
            return options;
        });
        const editModeOptions = computed(() => {
            const options = [
                { value: 'read', label: t('share_mode_read', 'Read-only (view and download)') }
            ];
            if (policy.allow_upload_mode && isDirectory.value) {
                options.push({ value: 'upload', label: t('share_mode_upload', 'Upload-only (receive files)') });
            }
            if (editForm.mode && !options.some((opt) => opt.value === editForm.mode)) {
                const currentLabel = editForm.mode === 'upload'
                    ? t('share_mode_upload', 'Upload-only (receive files)')
                    : t('share_mode_write', 'Write');
                options.push({ value: editForm.mode, label: currentLabel });
            }
            return options;
        });
        const expiryOptions = computed(() => {
            const baseOptions = [1, 3, 7, 14, 30, 60, 90, 180, 365];
            const maxDays = Number(policy.max_expiry_days || 30);
            const filtered = baseOptions.filter((d) => d <= maxDays);
            if (!filtered.includes(maxDays)) {
                filtered.push(maxDays);
            }
            if (!filtered.includes(policy.default_expiry_days)) {
                filtered.push(policy.default_expiry_days);
            }
            return Array.from(new Set(filtered))
                .filter((d) => d > 0)
                .sort((a, b) => a - b);
        });
        const editExpiryOptions = computed(() => {
            const options = new Set([...expiryOptions.value, Number(editForm.expiryDays || 0)]);
            if (!policy.require_expiry) {
                options.add(0);
            }
            return Array.from(options).filter((d) => d >= 0).sort((a, b) => a - b);
        });
        const expiryPreview = computed(() => {
            const days = Number(form.expiryDays || 0);
            if (days <= 0) return '';
            const ts = Math.floor(Date.now() / 1000) + (days * 86400);
            return formatDate(ts);
        });

        const formatSize = (bytes) => formatBytes(bytes, i18n.locale);
        const formatDate = (ts) => i18n.formatDate(ts);
        const expiryHuman = (ts) => {
            if (!ts) return t('share_no_expiry', 'No expiry');
            const now = Math.floor(Date.now() / 1000);
            const diff = Number(ts) - now;
            if (diff <= 0) return t('expired', 'Expired');
            const days = Math.ceil(diff / 86400);
            if (days === 1) return t('share_expiry_in_day', 'in 1 day');
            return t('share_expiry_in_days', 'in {days} days', { days });
        };
        const modeLabel = (mode) => {
            if (mode === 'upload') return t('share_mode_upload', 'Upload-only (receive files)');
            if (mode === 'write') return t('share_mode_write', 'Write');
            return t('share_mode_read', 'Read-only (view and download)');
        };

        const resetEditForm = (share) => {
            const maxDays = Number(policy.max_expiry_days || 30);
            let days = 0;
            const expired = share && share.expires_at && Number(share.expires_at) * 1000 <= Date.now();
            if (expired) {
                editOpen.value = true;
                days = Number(policy.default_expiry_days || 7);
            } else if (share && share.expires_at) {
                const remaining = Math.ceil((Number(share.expires_at) - Math.floor(Date.now() / 1000)) / 86400);
                days = Math.min(maxDays, Math.max(1, remaining));
            }
            editForm.mode = share?.mode || 'read';
            editForm.maxDownloads = share?.max_downloads || '';
            editForm.expiryDays = days;
            // The past date of an expired link cannot be sent again.
            editForm.initialExpiryDays = expired ? -1 : days;
            editForm.newPassword = '';
            editForm.newPasswordConfirm = '';
            editForm.removePassword = false;
            editForm.passwordVisible = false;
            editForm.error = {};
        };

        const open = async (file, edit = false) => {
            currentFile.value = file;
            targetPath.value = file.path;
            isDirectory.value = file.type === 'dir';
            knownPassword.value = '';
            form.password = '';
            form.passwordConfirm = '';
            form.expiryDays = 0;
            form.mode = 'read';
            form.maxDownloads = '';
            editOpen.value = edit;
            createPasswordVisible.value = false;
            createError.password = '';
            createError.confirm = '';
            currentShare.value = null;
            hasRecipients.value = false;
            policyLoaded.value = false;

            if (!modalEl) modalEl = document.getElementById('shareModal');
            if (!modalInstance && modalEl) modalInstance = new bootstrap.Modal(modalEl);
            lastFocus = document.activeElement;
            if (modalInstance) modalInstance.show();

            loading.value = true;
            try {
                const policyRes = await Api.get('share/policy');
                policy.require_password = Boolean(policyRes.require_password);
                policy.require_expiry = Boolean(policyRes.require_expiry);
                policy.default_expiry_days = Number(policyRes.default_expiry_days || 7);
                policy.max_expiry_days = Number(policyRes.max_expiry_days || 30);
                policy.allow_upload_mode = Boolean(policyRes.allow_upload_mode);
                policy.available_modes = Array.isArray(policyRes.available_modes) ? policyRes.available_modes : ['read'];
                policy.upload_policy = policyRes.upload_policy || policy.upload_policy;
                policyLoaded.value = true;

                form.expiryDays = policy.default_expiry_days;

                const res = await Api.get('share/list');
                const existing = res.items.find((s) => s.path === file.path);
                if (existing) {
                    currentShare.value = existing;
                    form.mode = existing.mode || 'read';
                    resetEditForm(existing);
                }
            } catch (e) {
                console.error(e);
            } finally {
                loading.value = false;
            }
        };

        const createShare = async () => {
            createError.password = '';
            createError.confirm = '';
            loading.value = true;
            try {
                if (form.mode === 'upload' && !isDirectory.value) {
                    throw new Error(t('share_mode_upload_folders_only', 'Upload mode is only available for folders.'));
                }

                if (policy.require_password && !form.password) {
                    createError.password = t('share_policy_password_required', 'Password is required by policy.');
                    throw new Error(createError.password);
                }
                if (form.password && form.password.length < 8) {
                    createError.password = t('share_password_too_short', 'Password must be at least 8 characters.');
                    throw new Error(createError.password);
                }
                if (form.password && form.password !== form.passwordConfirm) {
                    createError.confirm = t('password_mismatch', 'Passwords do not match');
                    throw new Error(createError.confirm);
                }

                const allowedModes = Array.isArray(policy.available_modes) ? policy.available_modes : ['read'];
                if (!allowedModes.includes(form.mode)) {
                    throw new Error(t('share_mode_not_allowed', 'Share mode is not allowed by policy.'));
                }

                const maxDays = Number(policy.max_expiry_days || 30);
                let expiryDays = Number(form.expiryDays || 0);
                if (policy.require_expiry && expiryDays <= 0) {
                    expiryDays = Number(policy.default_expiry_days || 7);
                    form.expiryDays = expiryDays;
                }
                if (expiryDays > maxDays) {
                    expiryDays = maxDays;
                    form.expiryDays = maxDays;
                }

                let expires = null;
                if (expiryDays > 0) {
                    expires = Math.floor(Date.now() / 1000) + (expiryDays * 86400);
                }

                const res = await Api.post('share/create', {
                    path: targetPath.value,
                    password: form.password,
                    expires,
                    mode: form.mode,
                    max_downloads: Number(form.maxDownloads) || null
                });
                knownPassword.value = form.password || '';
                currentShare.value = res.share;
                form.password = form.passwordConfirm = '';
                resetEditForm(res.share);
                announce();
            } catch (e) {
                if (!createError.password && !createError.confirm) {
                    Swal.fire(i18n.t('error'), e.message, 'error');
                }
            } finally {
                loading.value = false;
                focus(currentShare.value ? '#shareUrlInput' : createError.confirm ? '#sharePasswordConfirmInput' : createError.password ? '#sharePasswordInput' : 'form [type="submit"]');
            }
        };

        const onRemovePasswordChange = () => {
            if (editForm.removePassword) {
                editForm.newPassword = '';
                editForm.newPasswordConfirm = '';
            }
        };

        const updateShare = async () => {
            if (!currentShare.value) return;
            editForm.error = {};
            const newPassword = String(editForm.newPassword || '');
            if (newPassword) {
                if (newPassword.length < 8) {
                    editForm.error = { password: t('share_password_too_short', 'Password must be at least 8 characters.') };
                    return;
                }
                if (newPassword !== editForm.newPasswordConfirm) {
                    editForm.error = { confirm: t('password_mismatch', 'Passwords do not match') };
                    return;
                }
            }
            if (editForm.removePassword && policy.require_password) {
                editForm.error = { password: t('share_policy_password_required', 'Password is required by policy.') };
                return;
            }
            loading.value = true;
            try {
                const payload = {
                    hash: currentShare.value.hash,
                    mode: editForm.mode,
                    max_downloads: Number(editForm.maxDownloads) || null
                };
                if (Number(editForm.expiryDays) !== Number(editForm.initialExpiryDays)) {
                    const days = Number(editForm.expiryDays || 0);
                    payload.expires = days > 0 ? Math.floor(Date.now() / 1000) + (days * 86400) : null;
                } else {
                    payload.expires = currentShare.value.expires_at || null;
                }
                if (newPassword) {
                    payload.password = newPassword;
                } else if (editForm.removePassword) {
                    payload.remove_password = true;
                }
                const res = await Api.post('share/update', payload);
                currentShare.value = res.share;
                if (newPassword) {
                    knownPassword.value = newPassword;
                } else if (editForm.removePassword) {
                    knownPassword.value = '';
                }
                resetEditForm(res.share);
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: 'success',
                    title: t('share_updated', 'Share updated.'),
                    timer: 2600,
                    showConfirmButton: false,
                    timerProgressBar: true
                });
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            } finally {
                loading.value = false;
                focus('form [type="submit"]');
            }
        };

        /** Undo: the same address works again. */
        const restoreShare = async (share, password) => {
            loading.value = true;
            try {
                const res = await Api.post('share/restore', { hash: share.hash });
                currentShare.value = res.share;
                knownPassword.value = password;
                resetEditForm(res.share);
                announce();
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            } finally {
                loading.value = false;
                focus('#shareUrlInput');
            }
        };

        const deleteShare = async () => {
            if (!currentShare.value) return;
            const share = { ...currentShare.value };
            const passwordAtStop = knownPassword.value;
            const target = displayPath(targetPath.value || share.path);
            const confirmed = await Swal.fire({
                icon: 'warning',
                title: t('share_stop_confirm_title', 'Stop sharing this link?'),
                text: t('share_stop_confirm_text', 'Everyone with the link to {target} will lose access immediately.', { target }),
                showCancelButton: true,
                showCloseButton: true,
                focusCancel: true,
                confirmButtonText: t('stop_sharing', 'Stop Sharing'),
                cancelButtonText: t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!confirmed.isConfirmed) return;
            loading.value = true;
            try {
                await Api.post('share/delete', { hash: share.hash });
                currentShare.value = null;
                knownPassword.value = '';
                announce();
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
                loading.value = false;
                return;
            }
            loading.value = false;
            focus('#shareModeSelect');
            const result = await Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: t('share_stopped', 'Sharing stopped.'),
                showConfirmButton: true,
                confirmButtonText: t('undo', 'Undo'),
                timer: 10000,
                timerProgressBar: true
            });
            if (result.isConfirmed) await restoreShare(share, passwordAtStop);
        };

        const copyLink = () => AppDialogs.copyText(shareUrl.value);
        const copyPassword = () => AppDialogs.copyText(knownPassword.value);

        const openLink = () => {
            if (!shareUrl.value) return;
            window.open(shareUrl.value, '_blank', 'noopener');
        };

        const hasUnsavedInput = () => (currentShare.value
            ? Boolean(editForm.newPassword || editForm.newPasswordConfirm || editForm.removePassword)
                || editForm.mode !== (currentShare.value.mode || 'read')
                || (editForm.mode === 'read' && Number(editForm.maxDownloads || 0) !== Number(currentShare.value.max_downloads || 0))
                // An expired link starts with a suggested period.
                || (editForm.initialExpiryDays >= 0 && Number(editForm.expiryDays) !== Number(editForm.initialExpiryDays))
            : Boolean(form.password || form.passwordConfirm));

        /** True when nothing would be lost or the user agrees to lose it. */
        const confirmDiscard = async () => {
            if (!hasUnsavedInput()) return true;
            const { isConfirmed } = await Swal.fire({
                icon: 'warning',
                title: t('admin_settings_discard_title', 'Discard unsaved changes?'),
                text: t('admin_discard_text', 'Your changes have not been saved yet.'),
                showCancelButton: true,
                focusCancel: true,
                confirmButtonText: t('admin_settings_discard_confirm', 'Discard changes'),
                cancelButtonText: t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!isConfirmed) return false;
            form.password = form.passwordConfirm = '';
            if (currentShare.value) resetEditForm(currentShare.value);
            return true;
        };

        const sendCopy = async () => {
            if (!currentFile.value || !(await confirmDiscard())) return;
            if (modalInstance) modalInstance.hide();
            context.emit('transfer', currentFile.value);
        };

        onMounted(() => {
            modalEl = document.getElementById('shareModal');
            if (!modalEl) return;
            modalEl.addEventListener('hide.bs.modal', async (event) => {
                if (!hasUnsavedInput()) return;
                event.preventDefault();
                if (await confirmDiscard()) modalInstance?.hide();
            });
            modalEl.addEventListener('hidden.bs.modal', () => {
                const fallback = document.querySelector('[data-testid="toolbar-more-actions"], [data-testid="open-shared-links"], [data-testid="user-menu"], [data-testid="shared-links-toggle"]');
                if (lastFocus && document.contains(lastFocus) && lastFocus.getClientRects().length > 0) {
                    lastFocus.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            formatSize, displayName, displayPath,
            open, loading, shareExpired, currentShare, currentFile, targetPath, form, editForm, createPasswordVisible, createError, knownPassword,
            usedUp, editOpen, createShare, updateShare, deleteShare, onRemovePasswordChange, shareUrl, copyLink, copyPassword, openLink, formatDate, expiryHuman, expiryPreview,
            expiryOptions, editExpiryOptions, policy, policyLoaded, uploadPolicy, modeOptions, editModeOptions, isDirectory, ownFolder, onRecipientsChange,
            modeLabel, sendCopy, t
        };
    }
};
