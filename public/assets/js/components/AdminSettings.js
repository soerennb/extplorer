/** Limits of the number fields as in SettingsInputPolicy, by settings tab. */
const SETTINGS_NUMBER_FIELDS = {
    email: { smtp_port: [1, 65535] },
    transfers: { default_transfer_expiry: [1, 365], transfer_max_expiry_days: [1, 365] },
    sharing: { share_default_expiry_days: [1, 365], share_max_expiry_days: [1, 365], share_upload_quota_mb: [0, 1024000], share_upload_max_files: [0, 100000] },
    governance: { upload_max_file_mb: [0, 10240], quota_per_user_mb: [0, 102400] },
    security: { session_idle_timeout_minutes: [0, 1440] },
    logging: { log_retention_count: [100, 20000] }
};
const AdminSettings = {
    mixins: [AdminShared],
    props: {
        initialTab: {
            type: String,
            default: 'email'
        },
        onTabChange: {
            type: Function,
            default: null
        }
    },
    template: `
    <div>
        <div v-if="error" class="alert alert-danger small">{{ error }}</div>
        <div v-if="!settings" class="text-center text-muted py-5">{{ t('admin_settings_loading', 'Loading settings…') }}</div>
        <div v-else>
            <div class="admin-settings-tabs" role="tablist" :aria-label="t('admin_settings_tabs_label', 'Settings sections')">
                <div v-for="group in settingsGroups" :key="group.key" class="admin-settings-group">
                    <div class="admin-settings-group-label">{{ t(group.labelKey, group.labelFallback) }}</div>
                    <div class="admin-settings-tablist" role="presentation">
                        <button
                            v-for="tab in group.tabs"
                            :key="tab.id"
                            type="button"
                            class="nav-link"
                            role="tab"
                            :id="'adminSettingsTab-' + tab.id"
                            :class="{ active: settingsTab === tab.id }"
                            :aria-selected="settingsTab === tab.id ? 'true' : 'false'"
                            :aria-controls="settingsTab === tab.id ? 'adminSettingsPanel-' + tab.id : null"
                            :tabindex="settingsTab === tab.id ? 0 : -1"
                            @click="selectTab(tab.id)"
                            @keydown.right.prevent="focusTab(tab.id, 1)"
                            @keydown.left.prevent="focusTab(tab.id, -1)"
                            @keydown.home.prevent="focusTab(tab.id, -999)"
                            @keydown.end.prevent="focusTab(tab.id, 999)"
                        >{{ t(tab.labelKey, tab.labelFallback) }}</button>
                    </div>
                </div>
            </div>

            <div class="admin-settings-select">
                <label class="form-label small fw-bold" for="adminSettingsSection">{{ t('admin_settings_tabs_label', 'Settings sections') }}</label>
                <select id="adminSettingsSection" class="form-select" :value="settingsTab" @change="selectTab($event.target.value)">
                    <optgroup v-for="group in settingsGroups" :key="group.key" :label="t(group.labelKey, group.labelFallback)">
                        <option v-for="tab in group.tabs" :key="tab.id" :value="tab.id">{{ t(tab.labelKey, tab.labelFallback) }}</option>
                    </optgroup>
                </select>
            </div>

            <form novalidate @submit.prevent="saveSettings">
                <div v-if="settingsTab === 'email'" role="tabpanel" :id="'adminSettingsPanel-email'" :aria-labelledby="'adminSettingsTab-email'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_email_heading', 'Email Configuration') }}</h2>
                    <div v-if="emailProtocolUnavailable" class="alert alert-warning small">
                        <div class="d-flex flex-wrap align-items-start gap-2">
                            <i class="ri-alert-line mt-1" aria-hidden="true"></i>
                            <div class="flex-grow-1">
                                <div class="fw-semibold">{{ t('admin_settings_sendmail_unavailable_title', 'Sendmail is not available on this server.') }}</div>
                                <div>{{ t(settings.email_delivery_reason) }}</div>
                                <div class="mt-1">{{ t('admin_settings_sendmail_unavailable_hint', 'Switch to SMTP to configure outbound mail, or contact the server operator.') }}</div>
                            </div>
                            <button type="button" class="btn btn-sm btn-outline-primary" @click="useSmtpInstead">{{ t('admin_settings_use_smtp', 'Switch to SMTP') }}</button>
                        </div>
                    </div>
                    <div v-else class="alert small" :role="emailState.type === 'danger' ? 'alert' : 'status'" :class="'alert-' + emailState.type" data-testid="email-state">{{ emailState.text }}</div>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminEmailProtocol">{{ t('admin_settings_email_protocol', 'Protocol') }}</label>
                            <select id="adminEmailProtocol" name="email_protocol" class="form-select form-select-sm" v-model="settings.email_protocol" :aria-label="t('admin_settings_email_protocol', 'Protocol')">
                                <option value="smtp">{{ t('admin_settings_email_protocol_smtp', 'SMTP') }}</option>
                                <option value="sendmail">{{ t('admin_settings_email_protocol_sendmail', 'Sendmail') }}</option>
                                <option value="mail">{{ t('admin_settings_email_protocol_mail', 'PHP mail()') }}</option>
                            </select>
                        </div>
                        <div class="col-md-8" v-if="settings.email_protocol === 'sendmail'">
                            <div class="form-label small fw-bold">{{ t('admin_settings_email_sendmail_path', 'Sendmail Path') }}</div>
                            <div class="form-control-plaintext small text-break">{{ settings.sendmail_path }}</div>
                            <div class="form-text">{{ t('admin_settings_sendmail_managed', 'The server operator configures this program. It cannot be changed here.') }}</div>
                            <div class="form-text">{{ t('admin_settings_sendmail_switch_hint', 'Use SMTP if you control a mail server; otherwise ask the server operator to enable a trusted Sendmail binary.') }}</div>
                        </div>
                    </div>

                    <div v-if="settings.email_protocol === 'smtp'" class="row g-3 mt-1">
                        <div class="col-md-8">
                            <label class="form-label small fw-bold" for="adminSmtpHost">{{ t('admin_settings_email_smtp_host', 'SMTP Host') }}</label>
                            <input id="adminSmtpHost" name="smtp_host" type="text" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.smtp_host }" :aria-invalid="fieldErrors.smtp_host ? 'true' : null" aria-describedby="settingsError-smtp_host" v-model="settings.smtp_host" :aria-label="t('admin_settings_email_smtp_host', 'SMTP Host')" :placeholder="t('admin_settings_email_smtp_host_placeholder', 'smtp.example.com')">
                            <div v-if="fieldErrors.smtp_host" class="invalid-feedback" id="settingsError-smtp_host">{{ fieldErrors.smtp_host }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminSmtpPort">{{ t('admin_settings_email_port', 'Port') }}</label>
                            <input id="adminSmtpPort" name="smtp_port" type="number" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.smtp_port }" :aria-invalid="fieldErrors.smtp_port ? 'true' : null" aria-describedby="settingsError-smtp_port" v-model.number="settings.smtp_port" :aria-label="t('admin_settings_email_port', 'Port')" :placeholder="t('admin_settings_email_port_placeholder', '587')">
                            <div v-if="fieldErrors.smtp_port" class="invalid-feedback" id="settingsError-smtp_port">{{ fieldErrors.smtp_port }}</div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminSmtpUser">{{ t('admin_settings_email_username', 'Username') }}</label>
                            <input id="adminSmtpUser" name="smtp_user" type="text" class="form-control form-control-sm" v-model="settings.smtp_user" :aria-label="t('admin_settings_email_username', 'Username')" autocomplete="username">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminSmtpPass">{{ t('admin_settings_email_password', 'Password') }}</label>
                            <input id="adminSmtpPass" name="smtp_pass" type="password" class="form-control form-control-sm" v-model="settings.smtp_pass" :aria-label="t('admin_settings_email_password', 'Password')"  autocomplete="new-password">
                            <div class="form-text">{{ t(settingsOriginal.smtp_pass ? 'admin_settings_email_password_hint' : 'admin_settings_email_password_none') }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminSmtpCrypto">{{ t('admin_settings_email_encryption', 'Encryption') }}</label>
                            <select id="adminSmtpCrypto" name="smtp_crypto" class="form-select form-select-sm" v-model="settings.smtp_crypto" :aria-label="t('admin_settings_email_encryption', 'Encryption')">
                                <option value="tls">{{ t('admin_settings_email_encryption_tls', 'TLS') }}</option>
                                <option value="ssl">{{ t('admin_settings_email_encryption_ssl', 'SSL') }}</option>
                                <option value="">{{ t('admin_settings_email_encryption_none', 'None') }}</option>
                            </select>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminEmailFromSmtp">{{ t('admin_settings_email_from_email', 'From Email') }}</label>
                            <input id="adminEmailFromSmtp" name="email_from" type="email" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.email_from }" :aria-invalid="fieldErrors.email_from ? 'true' : null" aria-describedby="settingsError-email_from" v-model="settings.email_from" :aria-label="t('admin_settings_email_from_email', 'From Email')">
                            <div v-if="fieldErrors.email_from" class="invalid-feedback" id="settingsError-email_from">{{ fieldErrors.email_from }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminEmailFromNameSmtp">{{ t('admin_settings_email_from_name', 'From Name') }}</label>
                            <input id="adminEmailFromNameSmtp" name="email_from_name" type="text" class="form-control form-control-sm" v-model="settings.email_from_name" :aria-label="t('admin_settings_email_from_name', 'From Name')">
                        </div>
                    </div>

                    <div v-if="settings.email_protocol !== 'smtp'" class="row g-3 mt-1">
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminEmailFromOther">{{ t('admin_settings_email_from_email', 'From Email') }}</label>
                            <input id="adminEmailFromOther" name="email_from" type="email" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.email_from }" :aria-invalid="fieldErrors.email_from ? 'true' : null" aria-describedby="settingsError-email_from" v-model="settings.email_from" :aria-label="t('admin_settings_email_from_email', 'From Email')">
                            <div v-if="fieldErrors.email_from" class="invalid-feedback" id="settingsError-email_from">{{ fieldErrors.email_from }}</div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminEmailFromNameOther">{{ t('admin_settings_email_from_name', 'From Name') }}</label>
                            <input id="adminEmailFromNameOther" name="email_from_name" type="text" class="form-control form-control-sm" v-model="settings.email_from_name" :aria-label="t('admin_settings_email_from_name', 'From Name')">
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'transfers'" role="tabpanel" :id="'adminSettingsPanel-transfers'" :aria-labelledby="'adminSettingsTab-transfers'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_transfers_heading', 'Transfers') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminTransferDefaultExpiry">{{ t('admin_settings_transfers_default_expiry', 'Default Expiry (Days)') }}</label>
                            <input id="adminTransferDefaultExpiry" name="default_transfer_expiry" type="number" min="1" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.default_transfer_expiry }" :aria-invalid="fieldErrors.default_transfer_expiry ? 'true' : null" aria-describedby="settingsError-default_transfer_expiry" v-model.number="settings.default_transfer_expiry" :aria-label="t('admin_settings_transfers_default_expiry', 'Default Expiry (Days)')">
                            <div v-if="fieldErrors.default_transfer_expiry" class="invalid-feedback" id="settingsError-default_transfer_expiry">{{ fieldErrors.default_transfer_expiry }}</div>
                            <div class="form-text">{{ t('admin_settings_transfers_default_expiry_hint', 'Used when no expiry is provided.') }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminTransferMaxExpiry">{{ t('admin_settings_transfers_max_expiry', 'Max Expiry (Days)') }}</label>
                            <input id="adminTransferMaxExpiry" name="transfer_max_expiry_days" type="number" min="1" max="365" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.transfer_max_expiry_days }" :aria-invalid="fieldErrors.transfer_max_expiry_days ? 'true' : null" aria-describedby="settingsError-transfer_max_expiry_days" v-model.number="settings.transfer_max_expiry_days" :aria-label="t('admin_settings_transfers_max_expiry', 'Max Expiry (Days)')">
                            <div v-if="fieldErrors.transfer_max_expiry_days" class="invalid-feedback" id="settingsError-transfer_max_expiry_days">{{ fieldErrors.transfer_max_expiry_days }}</div>
                            <div class="form-text">{{ t('admin_settings_transfers_max_expiry_hint', 'Upper bound for all transfers.') }}</div>
                        </div>
                        <div class="col-md-12">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="adminTransferNotifyDownload" v-model="settings.transfer_default_notify_download" aria-describedby="adminTransferNotifyDownloadHint">
                                <label class="form-check-label small fw-bold" for="adminTransferNotifyDownload">{{ t('admin_settings_transfers_notify_download') }}</label>
                            </div>
                            <div class="form-text" id="adminTransferNotifyDownloadHint">{{ t('admin_settings_transfers_notify_download_hint') }}</div>
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'sharing'" role="tabpanel" :id="'adminSettingsPanel-sharing'" :aria-labelledby="'adminSettingsTab-sharing'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_sharing_heading', 'Share Links') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminShareDefaultExpiry">{{ t('admin_settings_sharing_default_expiry', 'Default Expiry (Days)') }}</label>
                            <input id="adminShareDefaultExpiry" name="share_default_expiry_days" type="number" min="1" max="365" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.share_default_expiry_days }" :aria-invalid="fieldErrors.share_default_expiry_days ? 'true' : null" aria-describedby="settingsError-share_default_expiry_days" v-model.number="settings.share_default_expiry_days" :aria-label="t('admin_settings_sharing_default_expiry', 'Default Expiry (Days)')">
                            <div v-if="fieldErrors.share_default_expiry_days" class="invalid-feedback" id="settingsError-share_default_expiry_days">{{ fieldErrors.share_default_expiry_days }}</div>
                            <div class="form-text">{{ t('admin_settings_sharing_default_expiry_hint', 'Preselected for new links.') }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminShareMaxExpiry">{{ t('admin_settings_sharing_max_expiry', 'Max Expiry (Days)') }}</label>
                            <input id="adminShareMaxExpiry" name="share_max_expiry_days" type="number" min="1" max="365" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.share_max_expiry_days }" :aria-invalid="fieldErrors.share_max_expiry_days ? 'true' : null" aria-describedby="settingsError-share_max_expiry_days" v-model.number="settings.share_max_expiry_days" :aria-label="t('admin_settings_sharing_max_expiry', 'Max Expiry (Days)')">
                            <div v-if="fieldErrors.share_max_expiry_days" class="invalid-feedback" id="settingsError-share_max_expiry_days">{{ fieldErrors.share_max_expiry_days }}</div>
                            <div class="form-text">{{ t('admin_settings_sharing_max_expiry_hint', 'Applies to links with an expiry date. Turn on "Require Expiry" to rule out links without one.') }}</div>
                        </div>
                        <div class="col-12">
                            <div class="form-check form-switch mb-1">
                                <input class="form-check-input" type="checkbox" id="adminShareRequireExpiry" v-model="settings.share_require_expiry">
                                <label class="form-check-label small fw-bold" for="adminShareRequireExpiry">{{ t('admin_settings_sharing_require_expiry', 'Require Expiry') }}</label>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="form-check form-switch mb-1">
                                <input class="form-check-input" type="checkbox" id="adminShareRequirePassword" v-model="settings.share_require_password" aria-describedby="adminShareRequirePasswordHelp">
                                <label class="form-check-label small fw-bold" for="adminShareRequirePassword">{{ t('admin_settings_sharing_require_password', 'Require Password') }}</label>
                                <div id="adminShareRequirePasswordHelp" class="form-text">{{ t('admin_settings_sharing_require_password_help') }}</div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="form-check form-switch mb-1">
                                <input class="form-check-input" type="checkbox" id="adminShareShowCreator" v-model="settings.share_show_creator" aria-describedby="adminShareShowCreatorHelp">
                                <label class="form-check-label small fw-bold" for="adminShareShowCreator">{{ t('admin_settings_share_show_creator') }}</label>
                                <div class="form-text" id="adminShareShowCreatorHelp">{{ t('admin_settings_share_show_creator_help') }}</div>
                            </div>
                            <div class="form-check form-switch mb-1">
                                <input class="form-check-input" type="checkbox" id="adminShareFindAccounts" v-model="settings.share_find_accounts" aria-describedby="adminShareFindAccountsHelp">
                                <label class="form-check-label small fw-bold" for="adminShareFindAccounts">{{ t('admin_settings_share_find_accounts') }}</label>
                                <div class="form-text" id="adminShareFindAccountsHelp">{{ t('admin_settings_share_find_accounts_help') }}</div>
                            </div>
                        </div>
                    </div>

                    <h2 class="h6 border-bottom pb-2 mb-3 mt-4">{{ t('admin_settings_sharing_upload_heading', 'Upload-Mode Policy') }}</h2>
                    <div class="row g-3">
                        <div class="col-12">
                            <div class="form-check form-switch mb-1">
                                <input class="form-check-input" type="checkbox" id="adminAllowUploadMode" v-model="settings.allow_public_uploads" aria-describedby="adminAllowUploadModeHelp">
                                <label class="form-check-label small fw-bold" for="adminAllowUploadMode">{{ t('admin_settings_sharing_allow_upload_mode', 'Allow upload links') }}</label>
                                <div id="adminAllowUploadModeHelp" class="form-text">{{ t('admin_settings_sharing_allow_upload_mode_hint', 'Upload links work for folders only and offer no downloads.') }}</div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminShareAllowedExtensions">{{ t('admin_settings_sharing_allowed_types', 'Allowed File Extensions') }}</label>
                            <textarea
                                id="adminShareAllowedExtensions"
                                name="share_upload_allowed_extensions_text"
                                class="form-control form-control-sm"
                                :aria-label="t('admin_settings_sharing_allowed_types', 'Allowed File Extensions')"
                                rows="3"
                                v-model="settings.share_upload_allowed_extensions_text"
                                :placeholder="t('admin_settings_sharing_allowed_types_placeholder', 'pdf\\njpg\\npng')"
                            ></textarea>
                            <div class="form-text">{{ t('admin_settings_sharing_allowed_types_hint', 'Leave empty to allow all types. One extension per line, without dots.') }}</div>
                        </div>
                        <div class="col-md-3">
                            <label class="form-label small fw-bold" for="adminShareQuotaMb">{{ t('admin_settings_sharing_quota_mb', 'Total Quota (MB)') }}</label>
                            <input id="adminShareQuotaMb" name="share_upload_quota_mb" type="number" min="0" max="1024000" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.share_upload_quota_mb }" :aria-invalid="fieldErrors.share_upload_quota_mb ? 'true' : null" aria-describedby="settingsError-share_upload_quota_mb" v-model.number="settings.share_upload_quota_mb" :aria-label="t('admin_settings_sharing_quota_mb', 'Total Quota (MB)')">
                            <div v-if="fieldErrors.share_upload_quota_mb" class="invalid-feedback" id="settingsError-share_upload_quota_mb">{{ fieldErrors.share_upload_quota_mb }}</div>
                            <div class="form-text">{{ t('admin_settings_sharing_quota_mb_hint', '0 disables the quota.') }}</div>
                        </div>
                        <div class="col-md-3">
                            <label class="form-label small fw-bold" for="adminShareMaxFiles">{{ t('admin_settings_sharing_max_files', 'Max Files') }}</label>
                            <input id="adminShareMaxFiles" name="share_upload_max_files" type="number" min="0" max="100000" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.share_upload_max_files }" :aria-invalid="fieldErrors.share_upload_max_files ? 'true' : null" aria-describedby="settingsError-share_upload_max_files" v-model.number="settings.share_upload_max_files" :aria-label="t('admin_settings_sharing_max_files', 'Max Files')">
                            <div v-if="fieldErrors.share_upload_max_files" class="invalid-feedback" id="settingsError-share_upload_max_files">{{ fieldErrors.share_upload_max_files }}</div>
                            <div class="form-text">{{ t('admin_settings_sharing_max_files_hint', '0 disables the file-count limit.') }}</div>
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'governance'" role="tabpanel" :id="'adminSettingsPanel-governance'" :aria-labelledby="'adminSettingsTab-governance'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_governance_heading', 'Uploads & Quotas') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminUploadMaxFileMb">{{ t('admin_settings_governance_max_upload', 'Max Upload Size (MB)') }}</label>
                            <input id="adminUploadMaxFileMb" name="upload_max_file_mb" type="number" min="0" max="10240" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.upload_max_file_mb }" :aria-invalid="fieldErrors.upload_max_file_mb ? 'true' : null" aria-describedby="settingsError-upload_max_file_mb" v-model.number="settings.upload_max_file_mb" :aria-label="t('admin_settings_governance_max_upload', 'Max Upload Size (MB)')">
                            <div v-if="fieldErrors.upload_max_file_mb" class="invalid-feedback" id="settingsError-upload_max_file_mb">{{ fieldErrors.upload_max_file_mb }}</div>
                            <div class="form-text">{{ t('admin_settings_governance_max_upload_hint', '0 disables the limit. Applies to single and chunked uploads.') }}</div>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminQuotaPerUserMb">{{ t('admin_settings_governance_quota', 'Per-User Quota (MB)') }}</label>
                            <input id="adminQuotaPerUserMb" name="quota_per_user_mb" type="number" min="0" max="102400" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.quota_per_user_mb }" :aria-invalid="fieldErrors.quota_per_user_mb ? 'true' : null" aria-describedby="settingsError-quota_per_user_mb" v-model.number="settings.quota_per_user_mb" :aria-label="t('admin_settings_governance_quota', 'Per-User Quota (MB)')">
                            <div v-if="fieldErrors.quota_per_user_mb" class="invalid-feedback" id="settingsError-quota_per_user_mb">{{ fieldErrors.quota_per_user_mb }}</div>
                            <div class="form-text">{{ t('admin_settings_governance_quota_hint', '0 disables the quota. Applies to the user home directory.') }}</div>
                        </div>
                        <div v-if="phpUploadLimitWarning" class="col-12">
                            <div class="alert alert-warning small mb-0"><i class="ri-alert-line me-1" aria-hidden="true"></i>{{ phpUploadLimitWarning }}</div>
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'mounts'" role="tabpanel" :id="'adminSettingsPanel-mounts'" :aria-labelledby="'adminSettingsTab-mounts'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_mounts_heading', 'External Mounts') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminMountAllowlist">{{ t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)') }}</label>
                            <textarea id="adminMountAllowlist" name="mount_root_allowlist_text" class="form-control form-control-sm" :class="{ 'is-invalid': mountRootError }" :aria-invalid="mountRootError ? 'true' : null" aria-describedby="adminMountAllowlistError" @input="mountRootError = ''" rows="4" v-model="settings.mount_root_allowlist_text" :aria-label="t('admin_settings_mounts_allowlist', 'Allowlist (one path per line)')" :placeholder="t('admin_settings_mounts_allowlist_placeholder', '/srv/data\\n/mnt/storage')"></textarea>
                            <div v-if="mountRootError" id="adminMountAllowlistError" class="invalid-feedback d-block" role="alert">{{ mountRootError }}</div>
                            <div class="form-text">{{ t('admin_settings_mounts_allowlist_hint', 'Only paths under these roots can be mounted. Leave empty to disable external mounts.') }}</div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-check form-switch mb-2">
                                <input class="form-check-input" type="checkbox" id="remoteLoginEnabled" v-model="settings.remote_login_enabled">
                                <label class="form-check-label small fw-bold" for="remoteLoginEnabled">{{ t('admin_settings_remote_login_enabled', 'Enable direct remote login') }}</label>
                            </div>
                            <label class="form-label small fw-bold" for="adminRemoteEndpointAllowlist">{{ t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)') }}</label>
                            <textarea id="adminRemoteEndpointAllowlist" name="remote_endpoint_allowlist_text" class="form-control form-control-sm" :class="{ 'is-invalid': endpointError }" :aria-invalid="endpointError ? 'true' : null" aria-describedby="adminRemoteEndpointAllowlistError" @input="endpointError = ''" rows="4" v-model="settings.remote_endpoint_allowlist_text" :aria-label="t('admin_settings_remote_endpoint_allowlist', 'Remote endpoint allowlist (one exact endpoint per line)')" :placeholder="t('admin_settings_remote_endpoint_allowlist_placeholder', 'sftp://files.example.com:22\\nftps://ftp.example.com:990')"></textarea>
                            <div v-if="endpointError" id="adminRemoteEndpointAllowlistError" class="invalid-feedback d-block" role="alert">{{ endpointError }}</div>
                            <div class="form-text">{{ t('admin_settings_remote_endpoint_allowlist_hint', 'Use protocol://hostname:port. Empty means deny all remote connections; wildcards and open networks are not accepted.') }}</div>
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'logging'" role="tabpanel" :id="'adminSettingsPanel-logging'" :aria-labelledby="'adminSettingsTab-logging'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_logging_heading', 'Audit Logging') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label small fw-bold" for="adminLogRetention">{{ t('admin_settings_logging_retention', 'Retention Count') }}</label>
                            <input id="adminLogRetention" name="log_retention_count" type="number" min="100" max="20000" step="100" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.log_retention_count }" :aria-invalid="fieldErrors.log_retention_count ? 'true' : null" aria-describedby="settingsError-log_retention_count" v-model.number="settings.log_retention_count" :aria-label="t('admin_settings_logging_retention', 'Retention Count')">
                            <div v-if="fieldErrors.log_retention_count" class="invalid-feedback" id="settingsError-log_retention_count">{{ fieldErrors.log_retention_count }}</div>
                            <div class="form-text">{{ t('admin_settings_logging_retention_hint', 'How many recent audit log entries to keep (100-20000).') }}</div>
                        </div>
                    </div>
                </div>

                <div v-if="settingsTab === 'security'" role="tabpanel" :id="'adminSettingsPanel-security'" :aria-labelledby="'adminSettingsTab-security'" tabindex="0">
                    <h2 class="h6 border-bottom pb-2 mb-3">{{ t('admin_settings_security_heading', 'Session Security') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label class="form-label small fw-bold" for="adminSessionIdleTimeout">{{ t('admin_settings_security_idle_timeout', 'Idle Timeout (Minutes)') }}</label>
                            <input id="adminSessionIdleTimeout" name="session_idle_timeout_minutes" type="number" min="0" max="1440" class="form-control form-control-sm" :class="{ 'is-invalid': fieldErrors.session_idle_timeout_minutes }" :aria-invalid="fieldErrors.session_idle_timeout_minutes ? 'true' : null" aria-describedby="settingsError-session_idle_timeout_minutes" v-model.number="settings.session_idle_timeout_minutes" :aria-label="t('admin_settings_security_idle_timeout', 'Idle Timeout (Minutes)')">
                            <div v-if="fieldErrors.session_idle_timeout_minutes" class="invalid-feedback" id="settingsError-session_idle_timeout_minutes">{{ fieldErrors.session_idle_timeout_minutes }}</div>
                            <div class="form-text">{{ t('admin_settings_security_idle_timeout_hint', '0 disables idle timeout. Applies to API and UI sessions.') }}</div>
                        </div>
                    </div>

                    <h2 class="h6 border-bottom pb-2 mb-3 mt-4">{{ t('admin_settings_files_heading') }}</h2>
                    <div class="form-check form-switch mb-0">
                        <input class="form-check-input" type="checkbox" id="adminAllowProgramFiles" v-model="settings.allow_program_files" :disabled="!mayAllowPrograms" aria-describedby="adminAllowProgramFilesHelp">
                        <label class="form-check-label small fw-bold" for="adminAllowProgramFiles">{{ t('admin_settings_program_files') }}</label>
                        <div id="adminAllowProgramFilesHelp" class="form-text">{{ t('admin_settings_program_files_hint') }}
                            <template v-if="!mayAllowPrograms"> {{ t('error_program_files_admin') }}</template>
                        </div>
                        <div v-if="settings.allow_program_files" class="alert alert-warning small py-2 mt-2 mb-0" role="status">{{ t('admin_settings_program_files_warning') }}</div>
                    </div>

                    <h2 class="h6 border-bottom pb-2 mb-3 mt-4">{{ t('admin_settings_dav_heading', 'WebDAV') }}</h2>
                    <div class="row g-3">
                        <div class="col-md-12">
                            <div class="form-check form-switch mb-0">
                                <input class="form-check-input" type="checkbox" id="adminDavEnabled" v-model="settings.webdav_enabled">
                                <label class="form-check-label small fw-bold" for="adminDavEnabled">{{ t('admin_settings_dav_enabled', 'Enable WebDAV') }}</label>
                            </div>
                            <div class="form-text mt-1">{{ t('admin_settings_dav_enabled_hint', 'Allow users to access files via WebDAV.') }}</div>
                        </div>
                    </div>
                </div>

                <div class="mt-4 pt-3 border-top admin-settings-savebar">
                    <div class="d-flex flex-wrap align-items-center justify-content-end gap-2">
                        <div v-if="settingsDirty" class="text-warning-emphasis small me-auto" role="status">
                            {{ t('admin_settings_unsaved', 'You have unsaved settings changes.') }}
                        </div>
                        <button v-if="settingsTab === 'email'" type="button" class="btn btn-outline-secondary btn-sm" @click="validateEmailSettings" :disabled="!settings || settingsDirty || emailProtocolUnavailable || isValidatingEmail">
                            {{ isValidatingEmail ? t('admin_settings_validating', 'Validating…') : t('admin_settings_validate', 'Validate') }}
                        </button>
                        <button v-if="settingsTab === 'email'" type="button" class="btn btn-outline-secondary btn-sm" @click="testEmail" :disabled="!settings || settingsDirty || emailIncomplete || emailProtocolUnavailable || isTestingEmail" :title="emailIncomplete ? t('admin_settings_email_incomplete') : null">
                            {{ isTestingEmail ? t('admin_settings_sending', 'Sending…') : t('admin_settings_send_test_email', 'Send Test Email') }}
                        </button>
                        <button type="submit" class="btn btn-primary btn-sm" :disabled="!settingsDirty || isSavingSettings">
                            {{ isSavingSettings ? t('admin_settings_saving', 'Saving…') : t('admin_settings_save', 'Save Settings') }}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    `,
    data() {
        return {
            settings: null,
            settingsOriginal: null,
            settingsTab: this.initialTab || 'email',
            emailValidation: { ok: null, message: '', timeoutId: null },
            error: null,
            isSavingSettings: false,
            mountRootError: '',
            endpointError: '',
            isValidatingEmail: false,
            isTestingEmail: false
        };
    },
    computed: {
        mayAllowPrograms() { return (window.userPermissions || []).includes('*'); },
        settingsGroups() {
            return [
                {
                    key: 'delivery',
                    labelKey: 'admin_settings_group_delivery',
                    labelFallback: 'Mail & Delivery',
                    tabs: [
                        { id: 'email', labelKey: 'admin_settings_tab_email', labelFallback: 'Email' },
                        { id: 'transfers', labelKey: 'admin_settings_tab_transfers', labelFallback: 'Transfers' }
                    ]
                },
                {
                    key: 'sharing',
                    labelKey: 'admin_settings_group_sharing',
                    labelFallback: 'Sharing & Access',
                    tabs: [
                        { id: 'sharing', labelKey: 'admin_settings_tab_sharing', labelFallback: 'Sharing' },
                        { id: 'governance', labelKey: 'admin_settings_tab_governance', labelFallback: 'Limits' },
                        { id: 'mounts', labelKey: 'admin_settings_tab_mounts', labelFallback: 'Mounts' }
                    ]
                },
                {
                    key: 'security',
                    labelKey: 'admin_settings_group_security',
                    labelFallback: 'Security & Audit',
                    tabs: [
                        { id: 'security', labelKey: 'admin_settings_tab_security', labelFallback: 'Security' },
                        { id: 'logging', labelKey: 'admin_settings_tab_logging', labelFallback: 'Logging' }
                    ]
                }
            ];
        },
        /** The answer to the last check, or else whether mails can be sent. */
        emailState() {
            if (this.emailValidation.message) return { type: this.emailValidation.ok ? 'success' : 'danger', text: this.emailValidation.message };
            if (this.settings.email_delivery_ready && !this.settingsDirty) return { type: 'success', text: this.t('admin_settings_email_ready') };
            return { type: 'warning', text: this.t(this.settingsDirty ? 'admin_settings_email_save_first' : this.emailIncomplete ? 'admin_settings_email_incomplete' : 'admin_settings_email_test_required') };
        },
        emailIncomplete() {
            return !this.settings.email_from || (this.settings.email_protocol === 'smtp' && !this.settings.smtp_host);
        },
        emailProtocolUnavailable() {
            return Boolean(this.settings && this.settings.email_protocol === 'sendmail' &&
                ['sendmail_migration_required', 'sendmail_unavailable'].includes(this.settings.email_delivery_reason));
        },
        settingsDirty() {
            if (!this.settings || !this.settingsOriginal) return false;
            try {
                return JSON.stringify(this.settings) !== JSON.stringify(this.settingsOriginal);
            } catch (e) {
                return false;
            }
        },
        /** Messages for fields the server would reject, by field name. */
        fieldErrors() {
            const errors = {};
            if (!this.settings) return errors;
            for (const fields of Object.values(SETTINGS_NUMBER_FIELDS)) {
                for (const [name, [min, max]] of Object.entries(fields)) {
                    const value = this.settings[name];
                    if (value === undefined || value === null) continue;
                    if (name === 'smtp_port' && this.settings.email_protocol !== 'smtp') continue;
                    if (!Number.isInteger(value) || value < min || value > max) {
                        errors[name] = this.t('error_value_range', 'Enter a whole number from {min} to {max}.', { min, max });
                    }
                }
            }
            for (const [name, maximum] of [['default_transfer_expiry', 'transfer_max_expiry_days'], ['share_default_expiry_days', 'share_max_expiry_days']]) {
                if (!errors[name] && !errors[maximum] && this.settings[name] > this.settings[maximum]) {
                    errors[name] = this.t('error_expiry_above_max', 'The default expiry must not exceed the maximum expiry.');
                }
            }
            const { email_from: sender, smtp_host: host, email_protocol: protocol } = this.settings;
            if (String(sender || '').trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(sender).trim())) {
                errors.email_from = this.t('transfer_invalid_email');
            }
            if (protocol === 'smtp' && !/^[a-z0-9.:[\]-]*$/i.test(String(host || '').trim())) {
                errors.smtp_host = this.t('admin_settings_email_host_invalid');
            }
            return errors;
        },
        phpUploadLimitWarning() {
            if (!this.settings) return '';
            const configured = Number(this.settings.upload_max_file_mb) || 0;
            const phpBytes = this.parseIniSize(this.settings.php_upload_max_filesize);
            if (configured > 0 && phpBytes > 0 && phpBytes < configured * 1024 * 1024) {
                return this.t('upload_php_limit_warning', 'The server accepts at most {php} per request.', {
                    php: formatBytes(phpBytes, i18n.locale),
                    configured: configured + ' MB'
                });
            }
            return '';
        }
    },
    watch: {
        settingsTab(newTab) {
            if (this.onTabChange) {
                this.onTabChange(newTab);
            }
        },
        // A result belongs to the settings it was checked with.
        settingsDirty() { if (this.emailValidation.ok === false) this.clearEmailValidation(); },
        initialTab(newTab) {
            if (newTab && newTab !== this.settingsTab) {
                this.settingsTab = newTab;
            }
        }
    },
    mounted() {
        this._beforeUnloadHandler = (event) => {
            if (!this.settingsDirty) return;
            event.preventDefault();
            event.returnValue = '';
        };
        window.addEventListener('beforeunload', this._beforeUnloadHandler);
        this.loadSettings();
    },
    beforeUnmount() {
        if (this._beforeUnloadHandler) {
            window.removeEventListener('beforeunload', this._beforeUnloadHandler);
        }
        this.clearEmailValidation();
    },
    methods: {
        selectTab(tabId) {
            if (!tabId || tabId === this.settingsTab) return;
            this.settingsTab = tabId;
        },
        focusTab(currentId, delta) {
            const tabs = this.settingsGroups.flatMap((group) => group.tabs);
            if (!tabs.length) return;
            let index = tabs.findIndex((tab) => tab.id === currentId);
            if (index < 0) index = 0;
            let next = index + delta;
            if (delta <= -999) next = 0;
            else if (delta >= 999) next = tabs.length - 1;
            else next = (next + tabs.length) % tabs.length;
            const target = tabs[next];
            this.selectTab(target.id);
            this.$nextTick(() => {
                const el = document.getElementById('adminSettingsTab-' + target.id);
                if (el && typeof el.focus === 'function') el.focus();
            });
        },
        useSmtpInstead() {
            if (!this.settings) return;
            this.settings.email_protocol = 'smtp';
            this.$nextTick(() => {
                const host = document.getElementById('adminSmtpHost');
                if (host && typeof host.focus === 'function') host.focus();
            });
        },
        async loadSettings() {
            this.error = null;
            try {
                const settings = await Api.get('settings');
                if (!settings.mount_root_allowlist_text && Array.isArray(settings.mount_root_allowlist)) {
                    settings.mount_root_allowlist_text = settings.mount_root_allowlist.join('\n');
                }
                if (typeof settings.remote_endpoint_allowlist_text !== 'string' && Array.isArray(settings.remote_endpoint_allowlist)) {
                    settings.remote_endpoint_allowlist_text = settings.remote_endpoint_allowlist.map((entry) => {
                        if (typeof entry === 'string') return entry;
                        return `${entry.protocol}://${entry.host}:${entry.port}`;
                    }).join('\n');
                }
                if (!settings.share_upload_allowed_extensions_text && Array.isArray(settings.share_upload_allowed_extensions)) {
                    settings.share_upload_allowed_extensions_text = settings.share_upload_allowed_extensions.join('\n');
                }
                if (!settings.email_protocol) {
                    settings.email_protocol = 'smtp';
                }
                // The form appears with this assignment, so its saved state must be complete by then.
                this.settingsOriginal = JSON.parse(JSON.stringify(settings));
                this.settings = settings;
                this.clearEmailValidation();
            } catch (e) {
                this.error = e.message;
            }
        },
        editableSettings() {
            const fields = ['email_protocol', 'smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'smtp_crypto',
                'email_from', 'email_from_name', 'default_transfer_expiry', 'transfer_max_expiry_days',
                'transfer_default_notify_download', 'log_retention_count', 'session_idle_timeout_minutes',
                'share_default_expiry_days', 'share_require_expiry', 'share_max_expiry_days', 'share_require_password', 'share_show_creator', 'share_find_accounts',
                'upload_max_file_mb', 'share_upload_allowed_extensions_text', 'share_upload_quota_mb',
                'share_upload_max_files', 'quota_per_user_mb', 'allow_public_uploads', 'allow_program_files', 'webdav_enabled',
                'mount_root_allowlist_text', 'remote_login_enabled', 'remote_endpoint_allowlist_text'];
            return Object.fromEntries(fields.filter((key) => Object.hasOwn(this.settings, key))
                .map((key) => [key, this.settings[key]]));
        },
        async saveSettings() {
            if (!this.settingsDirty) return;
            this.error = null;
            const [invalid] = Object.keys(this.fieldErrors);
            if (invalid) return this.showInvalidField(invalid);
            this.isSavingSettings = true;
            try {
                await Api.post('settings', this.editableSettings());
                this.mountRootError = this.endpointError = '';
                // The server tidies lists; the form shows what is stored.
                await this.loadSettings();
                this.toastSuccess(this.t('admin_settings_saved', 'Settings saved.'));
            } catch (e) {
                const [problem, field] = e.key === 'error_mount_root_invalid' ? ['mountRootError', 'adminMountAllowlist']
                    : e.code === 'invalid_remote_endpoint_allowlist' ? ['endpointError', 'adminRemoteEndpointAllowlist'] : [];
                if (problem) {
                    this[problem] = e.message;
                    this.selectTab('mounts');
                    await this.$nextTick();
                    document.getElementById(field)?.focus();
                    return;
                }
                this.reportFailure(e, this.t('admin_settings_save_failed', 'Failed to save settings.'));
            } finally {
                this.isSavingSettings = false;
                this.restoreFocus();
            }
        },
        async showInvalidField(name) {
            const [tab] = Object.entries(SETTINGS_NUMBER_FIELDS).find(([, fields]) => name in fields) || ['email'];
            this.selectTab(tab);
            await this.$nextTick();
            this.$el.querySelector(`[name="${name}"]`)?.focus();
        },
        async testEmail() {
            if (!this.settings) return;
            const email = await this.promptForEmail();
            if (!email) return;
            this.clearEmailValidation();
            this.isTestingEmail = true;
            try {
                const response = await Api.post('settings/test-email', { email, locale: i18n.locale });
                this.settings.email_delivery_ready = response.email_delivery_ready === true;
                this.settings.email_delivery_verified_at = response.email_delivery_verified_at || null;
                this.settingsOriginal = JSON.parse(JSON.stringify(this.settings));
                this.setEmailValidation(true, this.t('admin_settings_test_email_sent', 'Test email sent successfully.'));
                this.toastSuccess(this.t('admin_settings_test_email_sent_short', 'Test email sent.'));
            } catch (e) {
                if (!e.cancelled) this.setEmailValidation(false, this.t('admin_settings_test_failed_prefix', 'Test failed: ') + e.message);
            } finally {
                this.isTestingEmail = false;
            }
        },
        async validateEmailSettings() {
            if (!this.settings) return;
            this.clearEmailValidation();
            this.isValidatingEmail = true;
            try {
                const res = await Api.post('settings/validate-email', {});
                this.setEmailValidation(true, res.message || this.t('admin_settings_validation_success', 'Validation successful'));
            } catch (e) {
                if (!e.cancelled) this.setEmailValidation(false, this.t('admin_settings_validation_failed_prefix', 'Validation failed: ') + e.message);
            } finally {
                this.isValidatingEmail = false;
            }
        },
        setEmailValidation(ok, message) {
            this.clearEmailValidation();
            this.emailValidation.ok = ok;
            this.emailValidation.message = message;
            // What went wrong stays until the next check.
            if (ok) this.emailValidation.timeoutId = setTimeout(() => {
                this.clearEmailValidation();
            }, 5000);
        },
        clearEmailValidation() {
            if (this.emailValidation.timeoutId) {
                clearTimeout(this.emailValidation.timeoutId);
            }
            this.emailValidation.ok = null;
            this.emailValidation.message = '';
            this.emailValidation.timeoutId = null;
        },
        async promptForEmail() {
            const result = await Swal.fire({
                title: this.t('admin_settings_send_test_email', 'Send test email'),
                input: 'email',
                inputLabel: this.t('admin_settings_recipient_email', 'Recipient email'),
                inputPlaceholder: this.t('admin_settings_recipient_email_placeholder', 'name@example.com'),
                showCancelButton: true,
                confirmButtonText: this.t('admin_settings_send', 'Send'),
                inputValidator: (value) => {
                    if (!value) return this.t('admin_settings_email_required', 'Email is required');
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : this.t('email_recipient_required');
                }
            });
            if (!result.isConfirmed) return null;
            return result.value;
        }
    }
};
