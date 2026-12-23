const AdminShares = {
    mixins: [AdminShared],
    template: `
    <div>
        <div v-if="error" class="alert alert-danger small" role="alert">
            <p class="mb-2">{{ error }}</p>
            <button type="button" class="btn btn-sm btn-outline-danger" @click="load">{{ t('try_again', 'Try again') }}</button>
        </div>
        <div v-if="loading && !shares.length" class="text-center py-5"><div class="spinner-border text-primary" role="status" :aria-label="t('loading', 'Loading')"></div></div>
        <div v-else-if="!shares.length && !error" class="text-center text-muted py-5 border rounded bg-body-tertiary">
            <i class="ri-links-line fs-1 d-block mb-2" aria-hidden="true"></i>
            <p class="mb-0">{{ t('admin_shares_empty', 'There are no links.') }}</p>
        </div>
        <template v-else-if="shares.length">
            <div class="d-flex flex-wrap align-items-end gap-2 mb-3">
                <div class="flex-grow-1">
                    <label class="form-label small fw-bold mb-1" for="adminSharesSearch">{{ t('admin_shares_search', 'Search links') }}</label>
                    <input type="search" id="adminSharesSearch" class="form-control form-control-sm" v-model.trim="searchQuery" :placeholder="t('admin_shares_search_placeholder', 'Account, file or folder')">
                </div>
                <div class="form-check mb-1">
                    <input class="form-check-input" type="checkbox" id="adminSharesReachable" v-model="onlyReachable">
                    <label class="form-check-label small" for="adminSharesReachable">{{ t('admin_shares_only_reachable', 'Only links that work') }}</label>
                </div>
            </div>
            <div class="table-responsive admin-table-scroll">
                <table class="table table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminSectionTitle">
                    <thead class="sticky-top bg-body">
                        <tr>
                            <th>{{ t('admin_shares_col_owner', 'Account') }}</th>
                            <th>{{ t('admin_shares_col_target', 'Shared') }}</th>
                            <th>{{ t('admin_shares_col_access', 'Access') }}</th>
                            <th>{{ t('admin_shares_col_expiry', 'Expires') }}</th>
                            <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="share in filteredShares" :key="share.hash" data-testid="admin-share">
                            <td class="fw-semibold" :data-label="t('admin_shares_col_owner', 'Account')">{{ share.owner || '—' }}</td>
                            <td class="text-break" :data-label="t('admin_shares_col_target', 'Shared')">{{ targetName(share) }}</td>
                            <td :data-label="t('admin_shares_col_access', 'Access')">
                                <div>
                                    {{ modeName(share.mode) }}
                                    <div class="text-muted">{{ share.password_protected ? t('password_protected', 'Password protected') : t('share_no_password', 'No password') }}</div>
                                </div>
                            </td>
                            <td :data-label="t('admin_shares_col_expiry', 'Expires')">
                                <div>
                                    {{ share.expires_at ? formatDate(share.expires_at) : t('share_no_expiry', 'No expiry') }}
                                    <span v-if="!share.reachable" class="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle">{{ t('admin_shares_unreachable', 'Does not work') }}</span>
                                </div>
                            </td>
                            <td class="text-end text-nowrap" :data-label="t('admin_actions', 'Actions')">
                                <button type="button" class="btn btn-sm btn-outline-danger" @click="stop(share)" :aria-label="t('stop_sharing', 'Stop sharing') + ': ' + targetName(share)">{{ t('stop_sharing', 'Stop sharing') }}</button>
                            </td>
                        </tr>
                        <tr v-if="!filteredShares.length" class="admin-stack-empty">
                            <td colspan="5" class="text-center text-muted py-4">{{ t('admin_shares_no_match', 'No link matches your filter.') }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </template>
        <section v-if="folders.length" class="mt-4" aria-labelledby="adminFolderSharesTitle">
            <h3 class="h6" id="adminFolderSharesTitle">{{ t('folder_share_owned') }}</h3>
            <div class="table-responsive admin-table-scroll">
                <table class="table table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminFolderSharesTitle">
                    <thead class="sticky-top bg-body">
                        <tr>
                            <th>{{ t('admin_shares_col_owner', 'Account') }}</th>
                            <th>{{ t('admin_shares_col_target', 'Shared') }}</th>
                            <th>{{ t('admin_shares_col_access', 'Access') }}</th>
                            <th class="text-end">{{ t('admin_actions', 'Actions') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="folder in folders" :key="folder.id" data-testid="admin-folder-share">
                            <td class="fw-semibold" :data-label="t('admin_shares_col_owner', 'Account')">{{ folder.owner }}</td>
                            <td class="text-break" :data-label="t('admin_shares_col_target', 'Shared')">{{ targetName(folder) }}</td>
                            <td class="text-break" :data-label="t('admin_shares_col_access', 'Access')">{{ recipientList(folder) }}</td>
                            <td class="text-end text-nowrap" :data-label="t('admin_actions', 'Actions')">
                                <button type="button" class="btn btn-sm btn-outline-danger" @click="endFolder(folder)" :aria-label="t('stop_sharing', 'Stop sharing') + ': ' + targetName(folder)">{{ t('stop_sharing', 'Stop sharing') }}</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
    `,
    data() {
        return { shares: [], folders: [], loading: false, error: null, searchQuery: '', onlyReachable: false };
    },
    computed: {
        filteredShares() {
            const query = this.searchQuery.toLowerCase();
            return this.shares.filter((share) => (!this.onlyReachable || share.reachable)
                && (!query || share.owner.toLowerCase().includes(query) || this.targetName(share).toLowerCase().includes(query)));
        }
    },
    mounted() {
        this.load();
    },
    methods: {
        async load() {
            this.loading = true;
            this.error = null;
            try {
                const [links, folders] = await Promise.all([Api.get('share/all'), Api.get('folder-shares/all')]);
                this.shares = links.items;
                this.folders = folders.items;
            }
            catch (e) { this.error = e.message; }
            finally { this.loading = false; }
        },
        formatDate(timestamp) {
            return i18n.formatDate(timestamp);
        },
        targetName(share) {
            if (!share.is_transfer) return StorageNames.path(share.path);
            const count = share.file_count || 0;
            return this.t('shared_links_transfer', 'File transfer') + ' · ' + (count === 1 ? this.t('shared_links_transfer_file', '1 file') : this.t('shared_links_transfer_files', '{count} files', { count }));
        },
        modeName(mode) {
            return mode === 'upload' ? this.t('share_mode_upload_short', 'Upload only') : mode === 'write' ? this.t('share_mode_write', 'Write') : this.t('share_mode_read_short', 'View and download');
        },
        recipientList(folder) {
            return folder.recipients.map(({ name, level }) => name + ' (' + this.t(level === 'write' ? 'folder_share_write' : 'folder_share_read') + ')').join(', ');
        },
        async endFolder(folder) {
            const confirmed = await this.confirmDanger(this.t('share_stop_confirm_title', 'Stop sharing?'),
                this.t('folder_share_end_text', '', { target: folder.owner + ': ' + this.targetName(folder) }), this.t('stop_sharing', 'Stop sharing'));
            if (!confirmed) return;
            this.error = null;
            try {
                await Api.post('folder-shares/end', { id: folder.id });
                this.folders = this.folders.filter((other) => other !== folder);
                this.toastSuccess(this.t('share_stopped', 'Sharing stopped.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('error', 'Error'));
            }
        },
        async stop(share) {
            const confirmed = await this.confirmDanger(
                this.t('share_stop_confirm_title', 'Stop sharing this link?'),
                this.t('share_stop_confirm_text', 'Everyone with the link to {target} will lose access immediately.', { target: this.targetName(share) })
                    + ' ' + this.t(share.is_transfer ? 'admin_shares_stop_transfer' : 'admin_shares_stop_final', '', { name: share.owner }),
                this.t('stop_sharing', 'Stop sharing')
            );
            if (!confirmed) return;
            this.error = null;
            try {
                await Api.post('share/delete', { hash: share.hash });
                this.shares = this.shares.filter((other) => other.hash !== share.hash);
                this.toastSuccess(this.t('share_stopped', 'Sharing stopped.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('error', 'Error'));
            }
        }
    }
};
