/** Actions the server records, as offered in the filter. */
const LOG_ACTIONS = [
    'Login', 'Login Failed', 'Logout', 'Remote Login Failed', 'Use recovery code', 'Step-up authentication',
    'Step-up authentication failed', 'Step-up authentication throttled', 'Change password', 'Enable 2FA', 'Disable 2FA', 'Reset 2FA', 'Upload',
    'Upload (Chunked)', 'Save File', 'Restore Version', 'Create Directory', 'Move', 'Copy', 'Move to Trash', 'Restore from Trash',
    'Permanent Delete', 'Empty Trash', 'Archive', 'Extract', 'Chmod', 'Chmod (Recursive)', 'Chown', 'Chown (Recursive)',
    'Create Share', 'Update Share', 'Delete Share', 'Share Auth Failed', 'Share Access Denied', 'Transfer Sent', 'Transfer Extended', 'Add Mount',
    'Update Mount', 'Remove Mount', 'Create WebDAV credential', 'Delete WebDAV credential', 'WebDAV Login', 'WebDAV Auth Failed',
    'Create User', 'Update User', 'Delete User', 'Save Role', 'Delete Role', 'Save Group', 'Delete Group', 'Update Settings',
    'Update Email', 'End Session', 'End Other Sessions', 'User Locked', 'Installation Claim', 'Installation Claim Failed', 'Remote Endpoint Denied', 'Share Auth Throttled',
    'Share Upload Throttled', 'Share Upload Forbidden', 'Share Upload Quarantined', 'WebDAV Access Forbidden', 'WebDAV Auth Required',
    'WebDAV Request Denied', 'Mail Test', 'Mail Validation', 'Mail Probe', 'Administrative Delegation', 'Settings Access', 'Renew recovery codes'
];
// Details that the server records in English. An empty key: the action already says it.
const LOG_DETAILS = {
    'System Settings Updated': '', 'All items': '', 'Sensitive action authorized': '', 'Sensitive action rejected': '',
    'Sensitive action rate limit exceeded': '', 'Authenticator enrollment completed': '', 'Authenticator enrollment removed': '',
    'Password changed': '', 'Recovery code consumed': '', 'Invalid password attempt': '', 'Failed login attempt': '',
    'Public share auth rate limit exceeded': '', 'Public share upload rate limit exceeded': '', 'Initial administrator created.': '',
    'Invalid or unsuccessful installation claim.': '', 'Remote authentication or connection failed.': '',
    'Account temporarily locked after repeated failed logins.': 'log_detail_locked',
    'Remembered device': 'log_detail_remembered', 'Remote connection': 'log_detail_remote', 'Unknown username': 'log_detail_unknown_user',
    'Wrong password or blocked account': 'log_detail_wrong_password', 'Wrong two-factor code': 'log_detail_wrong_code',
    'Insufficient permissions': 'log_detail_no_permission', 'Missing or invalid credentials': 'log_detail_no_credentials',
    'Upload blocked: password not verified': 'log_detail_password_missing', 'Upload blocked: share is not upload mode': 'log_detail_not_upload',
    'Share owner or namespace is no longer authorized': 'log_detail_owner'
};
const LOG_DETAIL_VALUES = [
    [/^To: (?<value>.+)$/, 'log_detail_to'], [/^Mode: (?<value>.+)$/, 'log_detail_mode'], [/^Version: (?<value>.+)$/, 'log_detail_version'],
    [/^Sources: (?<count>\d+)$/, 'log_detail_sources'], [/^Hash: (?<value>\w+), Files: (?<count>\d+)$/, 'log_detail_transfer'],
    [/^Files: (?<count>\d+)$/, 'log_detail_files'],
    [/^Type: (?<value>.+)$/, 'log_detail_type'], [/^File: (?<value>.+)$/, 'log_detail_file'],
    [/^User: (?<user>.*), Group: (?<group>.*)$/, 'log_detail_owner_group']
];
const AdminLogs = {
    mixins: [AdminShared],
    template: `
    <div>
        <form class="border rounded p-2 mb-2 bg-body-tertiary admin-log-filters" @submit.prevent="applyLogFilters">
            <div class="row g-2 align-items-end">
                <div class="col-sm-6 col-lg-4 col-xl-2">
                    <label class="form-label small mb-1" for="adminLogsUser">{{ t('admin_logs_filter_user', 'User') }}</label>
                    <input id="adminLogsUser" type="text" class="form-control form-control-sm" v-model.trim="logFilters.user" :placeholder="t('admin_logs_filter_user_placeholder', 'username')">
                </div>
                <div class="col-sm-6 col-lg-4 col-xl-2">
                    <label class="form-label small mb-1" for="adminLogsAction">{{ t('admin_logs_filter_action', 'Action') }}</label>
                    <select id="adminLogsAction" class="form-select form-select-sm" v-model="logFilters.action_is">
                        <option value="">{{ t('admin_logs_action_all', 'All actions') }}</option>
                        <option v-for="action in actionOptions" :key="action.value" :value="action.value">{{ action.label }}</option>
                    </select>
                </div>
                <div class="col-sm-6 col-lg-4 col-xl-2">
                    <label class="form-label small mb-1" for="adminLogsPath">{{ t('admin_logs_filter_path', 'Details contains') }}</label>
                    <input id="adminLogsPath" type="text" class="form-control form-control-sm" v-model.trim="logFilters.path_contains" :placeholder="t('admin_logs_filter_path_placeholder', 'path or event detail')">
                </div>
                <div class="col-sm-6 col-lg-4 col-xl-2">
                    <label class="form-label small mb-1" for="adminLogsFrom">{{ t('admin_logs_filter_from', 'From') }}</label>
                    <input id="adminLogsFrom" type="date" class="form-control form-control-sm" v-model="logFilters.date_from">
                </div>
                <div class="col-sm-6 col-lg-4 col-xl-2">
                    <label class="form-label small mb-1" for="adminLogsTo">{{ t('admin_logs_filter_to', 'To') }}</label>
                    <input id="adminLogsTo" type="date" class="form-control form-control-sm" :class="{ 'is-invalid': dateRangeError }" :aria-invalid="dateRangeError ? 'true' : null" aria-describedby="adminLogsRangeError" v-model="logFilters.date_to">
                    <div v-if="dateRangeError" id="adminLogsRangeError" class="small text-danger mt-1" role="alert">{{ dateRangeError }}</div>
                </div>
                <div class="col-sm-auto d-grid">
                    <button type="submit" class="btn btn-primary btn-sm" :disabled="isLoadingLogs">
                        {{ isLoadingLogs ? '…' : t('admin_logs_apply', 'Apply') }}
                    </button>
                </div>
            </div>
            <div class="mt-2 d-flex flex-wrap gap-2">
                <button type="button" class="btn btn-outline-secondary btn-sm" @click="resetLogFilters" :disabled="isLoadingLogs">{{ t('admin_logs_reset', 'Reset') }}</button>
                <button type="button" class="btn btn-outline-secondary btn-sm" @click="exportLogs('json')" :disabled="isLoadingLogs || exportingLogs || logsMeta.total === 0 || Boolean(dateRangeError)" :title="t('admin_logs_export_all_hint', 'Exports all matching entries, not just the current page.')">{{ exportingLogs ? t('admin_logs_exporting', 'Exporting…') : t('admin_logs_export_json', 'Export JSON') }}</button>
                <button type="button" class="btn btn-outline-secondary btn-sm" @click="exportLogs('csv')" :disabled="isLoadingLogs || exportingLogs || logsMeta.total === 0 || Boolean(dateRangeError)" :title="t('admin_logs_export_all_hint', 'Exports all matching entries, not just the current page.')">{{ exportingLogs ? t('admin_logs_exporting', 'Exporting…') : t('admin_logs_export_csv', 'Export CSV') }}</button>
                <span v-if="logsMeta.total > 0" class="align-self-center small text-muted">{{ t('admin_logs_export_scope', 'Exports all {count} matching entries.', { count: logsMeta.total }) }}</span>
            </div>
        </form>

        <div v-if="error" class="alert alert-danger small">{{ error }}</div>
        <div v-if="isLoadingLogs" class="text-muted small mb-2">{{ t('admin_logs_loading', 'Loading logs…') }}</div>

        <div class="table-responsive admin-table-scroll admin-log-list">
            <table class="table table-sm table-striped table-hover small align-middle admin-stack-table" aria-labelledby="adminSectionTitle">
                <thead class="sticky-top bg-body">
                    <tr>
                        <th>{{ t('admin_logs_col_date', 'Date') }}</th>
                        <th>{{ t('admin_logs_col_user', 'User') }}</th>
                        <th>{{ t('admin_logs_col_action', 'Action') }}</th>
                        <th>{{ t('admin_logs_col_path', 'Details') }}</th>
                        <th>{{ t('admin_logs_col_ip', 'IP') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="log in logs" :key="log.timestamp + log.action">
                        <td class="text-nowrap" :data-label="t('admin_logs_col_date', 'Date')">{{ formatDate(log.timestamp) }}</td>
                        <td :data-label="t('admin_logs_col_user', 'User')">{{ logUser(log.user) }}</td>
                        <td :data-label="t('admin_logs_col_action', 'Action')"><strong>{{ actionLabel(log.action) }}</strong></td>
                        <td class="text-truncate admin-log-path" :data-label="t('admin_logs_col_path', 'Details')" :title="logDetails(log)">{{ logDetails(log) }}</td>
                        <td :data-label="t('admin_logs_col_ip', 'IP')">{{ log.ip }}</td>
                    </tr>
                    <tr v-if="logs.length === 0 && !isLoadingLogs" class="admin-stack-empty">
                        <td colspan="5" class="text-center text-muted py-5">
                            <i class="ri-inbox-line d-block fs-3 mb-2" aria-hidden="true"></i>
                            <div class="fw-semibold text-body">{{ hasActiveFilters ? t('admin_logs_empty', 'No log entries match your filters.') : t('admin_logs_empty_unfiltered', 'No audit activity has been recorded yet.') }}</div>
                            <div class="small">{{ hasActiveFilters ? t('admin_logs_empty_filtered_hint', 'Adjust or reset the filters to broaden the audit search.') : t('admin_logs_empty_unfiltered_hint', 'Activity will appear here after users sign in, change files, share items, or update settings.') }}</div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-2 small">
            <div class="text-muted">
                {{ t('admin_logs_paging', 'Showing page {page} of {totalPages} ({total} total)', { page: logsMeta.page, totalPages: logsMeta.totalPages, total: logsMeta.total }) }}
            </div>
            <div class="d-flex align-items-center gap-2">
                <label class="mb-0" for="adminLogsPageSize">{{ t('admin_logs_page_size', 'Page size') }}</label>
                <select id="adminLogsPageSize" class="form-select form-select-sm select-auto-width" v-model.number="logsMeta.pageSize" @change="changeLogsPageSize">
                    <option v-for="size in logPageSizeOptions" :key="size" :value="size">{{ size }}</option>
                </select>
                <button class="btn btn-outline-secondary btn-sm" @click="changeLogsPage(-1)" :disabled="isLoadingLogs || logsMeta.page <= 1">{{ t('prev', 'Prev') }}</button>
                <button class="btn btn-outline-secondary btn-sm" @click="changeLogsPage(1)" :disabled="isLoadingLogs || logsMeta.page >= logsMeta.totalPages">{{ t('next', 'Next') }}</button>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            logs: [],
            logsMeta: { total: 0, page: 1, pageSize: 50, totalPages: 1 },
            logFilters: { user: '', action_is: '', path_contains: '', date_from: '', date_to: '' },
            logPageSizeOptions: [25, 50, 100, 200],
            isLoadingLogs: false,
            exportingLogs: false,
            error: null
        };
    },
    mounted() {
        this.loadLogs();
    },
    computed: {
        dateRangeError() {
            const { date_from: from, date_to: to } = this.logFilters;
            return from && to && from > to ? this.t('admin_logs_range_error') : '';
        },
        actionOptions() {
            return LOG_ACTIONS.map((value) => ({ value, label: this.actionLabel(value) }))
                .sort((a, b) => a.label.localeCompare(b.label, i18n.locale));
        },
        hasActiveFilters() {
            return Object.values(this.logFilters).some((value) => String(value || '').trim() !== '');
        }
    },
    methods: {
        /** Events without a translation, such as those of an identity provider, keep their recorded name. */
        actionLabel(action) {
            const name = String(action || '');
            return LOG_ACTIONS.includes(name) ? this.t('log_action_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_$/, ''), name) : name;
        },
        /** Paths in the built-in storages carry the names people see elsewhere. */
        storagePath(text) {
            return /^(Home|Shared)(\/|$)/.test(text || '') ? StorageNames.path(text) : text;
        },
        logDetails(log) {
            return [this.storagePath(log.path), log.details].map((text) => this.logText(text)).filter(Boolean).join(' · ');
        },
        /** Structured events carry their outcome, a reason and technical details as JSON. */
        eventText(text) {
            let event;
            try { event = JSON.parse(text); } catch (error) { return text; }
            const { outcome, reason, ...rest } = event;
            const cause = [`error_${reason}`, reason].map((key) => reason && this.t(key, '')).find((label, index) => label && label !== [`error_${reason}`, reason][index]);
            return [outcome && this.t('log_outcome_' + outcome, outcome), cause || reason, ...Object.entries(rest).map(([key, value]) => `${key}: ${value}`)]
                .filter(Boolean).join(' · ');
        },
        logText(text) {
            if (text?.startsWith('{')) return this.eventText(text);
            const areas = /^Areas: (.+)$/.exec(text || '');
            if (areas) return areas[1].split(', ').map((area) => this.t('admin_settings_tab_' + area, area)).join(', ');
            if (Object.hasOwn(LOG_DETAILS, text)) return LOG_DETAILS[text] && this.t(LOG_DETAILS[text]);
            for (const [pattern, key] of LOG_DETAIL_VALUES) {
                const match = pattern.exec(text || '');
                if (match) return this.t(key, '', key === 'log_detail_to' ? { value: this.storagePath(match.groups.value) } : { ...match.groups });
            }
            return text;
        },
        /** Visitors of shared links and unknown accounts have no name. */
        logUser(user) {
            return ['Public', 'Anonymous'].includes(user) ? this.t('log_user_public') : user;
        },
        async loadLogs() {
            if (this.dateRangeError) return document.getElementById('adminLogsTo')?.focus();
            this.isLoadingLogs = true;
            this.error = null;
            try {
                const params = {
                    ...this.logFilters,
                    page: this.logsMeta.page,
                    pageSize: this.logsMeta.pageSize
                };
                const res = await Api.get('logs/query', params);
                this.logs = res.items || [];
                this.logsMeta = {
                    total: res.total ?? 0,
                    page: res.page ?? 1,
                    pageSize: res.pageSize ?? this.logsMeta.pageSize,
                    totalPages: Math.max(1, res.totalPages ?? 1)
                };
            } catch (e) {
                this.error = e.message;
            } finally {
                this.isLoadingLogs = false;
            }
        },
        applyLogFilters() {
            this.logsMeta.page = 1;
            this.loadLogs();
        },
        resetLogFilters() {
            this.logFilters = { user: '', action_is: '', path_contains: '', date_from: '', date_to: '' };
            this.logsMeta.page = 1;
            this.loadLogs();
        },
        changeLogsPage(delta) {
            const nextPage = this.logsMeta.page + delta;
            if (nextPage < 1 || nextPage > this.logsMeta.totalPages) return;
            this.logsMeta.page = nextPage;
            this.loadLogs();
        },
        changeLogsPageSize() {
            this.logsMeta.page = 1;
            this.loadLogs();
        },
        async fetchAllFilteredLogs() {
            const pageSize = 200;
            const first = await Api.get('logs/query', {
                ...this.logFilters,
                page: 1,
                pageSize
            });
            const items = Array.isArray(first.items) ? [...first.items] : [];
            const totalPages = Math.max(1, Number(first.totalPages) || 1);
            for (let page = 2; page <= totalPages; page += 1) {
                const res = await Api.get('logs/query', {
                    ...this.logFilters,
                    page,
                    pageSize
                });
                if (Array.isArray(res.items)) items.push(...res.items);
            }
            return items;
        },
        async exportLogs(format) {
            if (!this.logsMeta || this.logsMeta.total === 0 || this.exportingLogs) return;
            this.exportingLogs = true;
            this.error = null;
            try {
                const allLogs = await this.fetchAllFilteredLogs();
                if (!allLogs.length) return;
                const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
                if (format === 'json') {
                    const json = JSON.stringify(allLogs, null, 2);
                    this.downloadBlob(json, `audit-logs-${stamp}.json`, 'application/json');
                    return;
                }

                const header = ['timestamp', 'date', 'user', 'action', 'details', 'ip', 'action_code'];
                const rows = allLogs.map((log) => {
                const ts = (log.timestamp ?? 0);
                const date = this.formatDate(ts);
                return [
                    ts,
                    date,
                    this.logUser(log.user ?? ''),
                    this.actionLabel(log.action),
                    this.logDetails(log),
                    log.ip ?? '',
                    log.action ?? ''
                ];
            });
                // Spreadsheets split by the character that is no decimal sign in their language.
                const separator = (1.5).toLocaleString(i18n.locale).includes(',') ? ';' : ',';
                const csvLines = [header, ...rows].map((row) => row.map(this.csvEscape).join(separator));
                // The mark at the start tells Excel that letters with accents are UTF-8.
                this.downloadBlob('\uFEFF' + csvLines.join('\r\n'), `audit-logs-${stamp}.csv`, 'text/csv;charset=utf-8;');
            } catch (e) {
                this.error = e.message;
            } finally {
                this.exportingLogs = false;
            }
        },
        csvEscape(value) {
            // Names from outside must not run as a formula in a spreadsheet.
            const str = String(value ?? '').replace(/^[=+\-@\t\r]/, "'$&");
            if (/[",;\r\n]/.test(str)) {
                return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
        },
        downloadBlob(content, filename, mimeType) {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            this.toastSuccess(this.t('admin_logs_export_started', 'Export started.'));
        },
        formatDate(timestamp) {
            return i18n.formatDate(timestamp, { timeStyle: 'medium' });
        }
    }
};
