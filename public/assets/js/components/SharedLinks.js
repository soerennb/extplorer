const SharedLinksModal = {
    template: `
    <div class="modal fade" id="sharedLinksModal" tabindex="-1" aria-labelledby="sharedLinksModalTitle">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="sharedLinksModalTitle"><i class="ri-links-line me-2" aria-hidden="true"></i>{{ t('shared_links', 'Shared links') }}</h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close', 'Close')"></button>
                </div>
                <div class="modal-body">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                        <p class="small text-muted mb-0">{{ t('shared_links_desc', 'Manage every active link you created. Edit settings without changing the link.') }}</p>
                        <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="load" :disabled="loading">
                            <i class="ri-refresh-line" aria-hidden="true"></i><span>{{ loading ? t('loading', 'Loading') : t('refresh', 'Refresh') }}</span>
                        </button>
                    </div>
                    <div v-if="error" class="alert alert-danger small" role="alert">{{ error }}</div>
                    <section v-if="folders.length" class="mb-4" aria-labelledby="sharedFoldersTitle" data-testid="shared-folders">
                        <h3 class="h6 mb-2" id="sharedFoldersTitle">{{ t('folder_share_owned') }}</h3>
                        <article v-for="folder in folders" :key="folder.id" class="border rounded p-3 mb-2">
                            <div class="fw-semibold text-break">{{ shareName(folder) }}</div>
                            <div class="small text-muted text-break">{{ displayPath(folder.path) }}</div>
                            <div class="small mt-1 text-break">{{ recipientList(folder) }}</div>
                            <p v-if="folder.missing" class="small text-danger mt-2 mb-0">{{ t('folder_share_missing') }}</p>
                            <div class="d-flex flex-wrap gap-2 mt-3">
                                <button v-if="canShare && !folder.missing" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-label="t('edit') + ': ' + shareName(folder)" @click="editShare({ path: folder.path, type: 'dir' })">
                                    <i class="ri-edit-line" aria-hidden="true"></i><span>{{ t('edit') }}</span>
                                </button>
                                <button type="button" class="btn btn-outline-danger btn-sm btn-icon-label ms-sm-auto" :aria-label="t('stop_sharing') + ': ' + shareName(folder)" @click="endFolder(folder)">
                                    <i class="ri-link-unlink" aria-hidden="true"></i><span>{{ t('stop_sharing') }}</span>
                                </button>
                            </div>
                        </article>
                    </section>
                    <h3 v-if="folders.length && shares.length" class="h6 mb-2">{{ t('folder_share_links') }}</h3>
                    <div v-if="loading && shares.length === 0" class="text-center py-5">
                        <div class="spinner-border text-primary" role="status" :aria-label="t('loading', 'Loading')"></div>
                    </div>
                    <div v-else-if="!loading && shares.length === 0 && folders.length === 0" class="shared-links-empty text-center border rounded p-5 text-muted">
                        <i class="ri-links-line fs-1 d-block mb-2" aria-hidden="true"></i>
                        <p class="fw-semibold text-body mb-1">{{ t('shared_links_empty', 'No active share links') }}</p>
                        <p class="small mb-0">{{ t(canShare ? 'shared_links_empty_desc' : 'shared_links_no_permission') }}</p>
                    </div>
                    <div v-else-if="shares.length" class="shared-links-list">
                        <input v-if="shares.length > 9" type="search" class="form-control form-control-sm mb-3" v-model.trim="query" :placeholder="t('shared_links_search')" :aria-label="t('shared_links_search')" data-testid="shared-links-search">
                        <p v-if="orderedShares.length === 0" class="text-center text-muted py-4 mb-0" role="status">{{ t('shared_links_no_match') }}</p>
                        <template v-for="(share, index) in orderedShares" :key="share.hash">
                        <div v-if="isExpired(share) && (index === 0 || !isExpired(orderedShares[index - 1]))" class="mt-3 mb-2">
                            <h3 class="h6 mb-1">{{ t('shared_links_expired', 'Expired links') }}</h3>
                            <p class="small text-muted mb-0">{{ t('shared_links_expired_desc', 'Nobody can open these links. Edit one to give it a new expiry date.') }}</p>
                        </div>
                        <article class="shared-link-card border rounded p-3 mb-2" :aria-labelledby="'shared-link-' + share.hash">
                            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
                                <div class="min-w-0">
                                    <h3 class="fs-6 fw-semibold text-break mb-0" :id="'shared-link-' + share.hash">{{ shareName(share) }}</h3>
                                    <div v-if="share.is_transfer" class="small text-muted">{{ t('shared_links_transfer', 'File transfer') }} · {{ share.file_count === 1 ? t('shared_links_transfer_file', '1 file') : t('shared_links_transfer_files', '{count} files', { count: share.file_count }) }}</div>
                                    <div v-else class="small text-muted text-break">{{ displayPath(share.path) }}</div>
                                </div>
                                <span class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle">{{ modeLabel(share.mode) }}</span>
                            </div>
                            <div class="d-flex flex-wrap gap-3 mt-2 small text-muted">
                                <span><i class="ri-calendar-line me-1" aria-hidden="true"></i>{{ expiryLabel(share) }}</span>
                                <span><i class="ri-lock-line me-1" aria-hidden="true"></i>{{ share.password_protected ? t('password_protected', 'Password protected') : t('share_no_password', 'No password') }}</span>
                                <span v-if="share.mode === 'upload'"><i class="ri-upload-2-line me-1" aria-hidden="true"></i>{{ t('share_uploads') }}: {{ share.uploads || 0 }}</span>
                                <span v-else><i class="ri-download-line me-1" aria-hidden="true"></i>{{ t('downloads', 'Downloads') }}: {{ share.max_downloads ? t('share_downloads_of', '', { count: share.downloads || 0, max: share.max_downloads }) : share.downloads || 0 }}</span>
                            </div>
                            <p v-if="usedUp(share)" class="small text-danger mt-2 mb-0">{{ t('share_used_up') }}</p>
                            <p v-if="share.missing" class="small text-danger mt-2 mb-0">{{ t('shared_links_missing', 'Nobody can open this link because the file or folder no longer exists here.') }}</p>
                            <p v-if="share.mode === 'upload' && !acceptsUploads" class="small text-danger mt-2 mb-0">{{ t('shared_links_uploads_off', 'Uploads through links are turned off on this server. This link does not accept files.') }}</p>
                            <div class="d-flex flex-wrap gap-2 mt-3">
                                <button v-if="!isExpired(share) && !share.missing" type="button" class="btn btn-outline-primary btn-sm btn-icon-label" :aria-label="t('copy', 'Copy') + ': ' + shareName(share)" @click="copyLink(share)">
                                    <i class="ri-file-copy-line" aria-hidden="true"></i><span>{{ t('copy', 'Copy') }}</span>
                                </button>
                                <button v-if="!isExpired(share) && !share.missing" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-label="t('share_open_link', 'Open link') + ': ' + shareName(share)" @click="openLink(share)">
                                    <i class="ri-external-link-line" aria-hidden="true"></i><span>{{ t('share_open_link', 'Open link') }}</span>
                                </button>
                                <button v-if="canShare && !share.is_transfer && !share.missing" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-label="t('edit', 'Edit') + ': ' + shareName(share)" @click="editShare(share)">
                                    <i class="ri-edit-line" aria-hidden="true"></i><span>{{ t('edit', 'Edit') }}</span>
                                </button>
                                <button type="button" class="btn btn-outline-danger btn-sm btn-icon-label ms-sm-auto" :aria-label="t('stop_sharing', 'Stop Sharing') + ': ' + shareName(share)" @click="stopShare(share)">
                                    <i class="ri-link-unlink" aria-hidden="true"></i><span>{{ t('stop_sharing', 'Stop Sharing') }}</span>
                                </button>
                            </div>
                        </article>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
    setup(props, context) {
        const { ref, computed, onMounted } = Vue;
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            if (value === key) return fallback || key;
            return value;
        };
        const shares = ref([]);
        /** Own folders that accounts and groups may use */
        const folders = ref([]);
        const canShare = hasPermission('share');
        const loading = ref(false);
        const acceptsUploads = ref(true);
        const isExpired = (share) => Boolean(share.expires_at) && Number(share.expires_at) * 1000 <= Date.now();
        const usedUp = (share) => Number(share.max_downloads) > 0 && share.downloads >= share.max_downloads;
        const query = ref('');
        const orderedShares = computed(() => {
            const text = query.value.toLowerCase();
            const found = shares.value
                .filter((share) => !text || (shareName(share) + ' ' + (share.is_transfer ? '' : displayPath(share.path))).toLowerCase().includes(text))
                .sort((a, b) => b.created_at - a.created_at);
            return [...found.filter((share) => !isExpired(share)), ...found.filter(isExpired)];
        });
        const error = ref('');
        let modalInstance = null;
        let modalEl = null;
        let lastActiveElement = null;

        const load = async () => {
            loading.value = true;
            error.value = '';
            try {
                const [res, { owned }] = await Promise.all([Api.get('share/list'), Api.get('folder-shares')]);
                folders.value = [...owned].sort((a, b) => shareName(a).localeCompare(shareName(b)));
                shares.value = Array.isArray(res.items) ? res.items : [];
                acceptsUploads.value = res.accepts_uploads !== false;
            } catch (e) {
                error.value = e.message || t('error', 'Error');
            } finally {
                loading.value = false;
            }
        };

        const open = async () => {
            lastActiveElement = document.activeElement;
            if (!modalEl) modalEl = document.getElementById('sharedLinksModal');
            if (!modalInstance && modalEl) {
                modalInstance = new bootstrap.Modal(modalEl);
            }
            query.value = '';
            if (modalInstance) modalInstance.show();
            await load();
        };

        const close = () => {
            if (modalInstance) modalInstance.hide();
        };

        const displayPath = (path) => StorageNames.path(path);
        const shareName = (share) => {
            if (share.is_transfer) return share.subject || t('shared_links_transfer', 'File transfer');
            return displayPath(share.path).split('/').filter(Boolean).pop() || t('shared_item', 'Shared Item');
        };

        const recipientList = (folder) => folder.recipients.map(({ name, level }) => name + ' (' + t(level === 'write' ? 'folder_share_write' : 'folder_share_read') + ')').join(', ');
        const endFolder = async (folder) => {
            const { isConfirmed } = await Swal.fire({
                icon: 'warning',
                title: t('share_stop_confirm_title'),
                text: t('folder_share_end_text', '', { target: displayPath(folder.path) }),
                showCancelButton: true,
                showCloseButton: true,
                focusCancel: true,
                confirmButtonText: t('stop_sharing'),
                cancelButtonText: t('cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!isConfirmed) return;
            try {
                await Api.post('folder-shares/end', { id: folder.id });
                folders.value = folders.value.filter((other) => other !== folder);
                context.emit('change', { path: folder.path, shared: shares.value.some((share) => share.path === folder.path) });
                AppDialogs.showToast(t('share_stopped'));
            } catch (e) { Swal.fire(t('error'), e.message, 'error'); }
        };

        const shareUrl = (share) => Api.route('s/' + share.hash);

        const modeLabel = (mode) => {
            if (mode === 'upload') return t('share_mode_upload_short', 'Upload-only');
            if (mode === 'write') return t('share_mode_write', 'Write');
            return t('share_mode_read_short', 'Read-only');
        };

        const formatDate = (ts) => i18n.formatDate(ts);

        const expiryLabel = (share) => {
            if (!share.expires_at) return t('share_no_expiry', 'No expiry');
            const remaining = Math.ceil((Number(share.expires_at) - Math.floor(Date.now() / 1000)) / 86400);
            const date = formatDate(share.expires_at);
            if (isExpired(share)) return t('expired', 'Expired');
            if (remaining === 1) return t('share_expiry_in_day', 'in 1 day') + ' · ' + date;
            return t('share_expiry_in_days', 'in {days} days', { days: remaining }) + ' · ' + date;
        };

        const copyLink = (share) => AppDialogs.copyText(shareUrl(share));

        const openLink = (share) => {
            window.open(shareUrl(share), '_blank', 'noopener');
        };

        const editShare = (share) => {
            close();
            context.emit('edit-share', { ...share });
        };

        const stopShare = async (share) => {
            const target = share.is_transfer ? shareName(share) : displayPath(share.path);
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
            try {
                await Api.post('share/delete', { hash: share.hash });
                context.emit('change', { path: share.path, shared: folders.value.some((folder) => folder.path === share.path) });
                shares.value = shares.value.filter((item) => item.hash !== share.hash);
            } catch (e) {
                Swal.fire(t('error', 'Error'), e.message, 'error');
                return;
            }
            if (!canShare || isExpired(share) || share.missing || share.is_transfer) {
                AppDialogs.showToast(t('share_stopped', 'Sharing stopped.'));
                return;
            }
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
            if (!result.isConfirmed) return;
            try {
                await Api.post('share/restore', { hash: share.hash });
                context.emit('change', { path: share.path, shared: true });
                await load();
            } catch (e) {
                Swal.fire(t('error', 'Error'), e.message, 'error');
            }
        };

        onMounted(() => {
            modalEl = document.getElementById('sharedLinksModal');
            if (!modalEl) return;
            modalEl.addEventListener('hidden.bs.modal', () => {
                const target = lastActiveElement;
                const fallback = document.querySelector('[data-testid="shared-links-toggle"], [data-testid="open-shared-links"], [data-testid="toolbar-more-actions"]');
                if (target && document.contains(target) && target.getClientRects().length > 0) {
                    target.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            canShare, usedUp, folders, recipientList, endFolder, shares, query, orderedShares, isExpired, acceptsUploads, loading, error, open, close, load, displayPath, shareName, shareUrl, modeLabel, expiryLabel,
            copyLink, openLink, editShare, stopShare, t
        };
    }
};
