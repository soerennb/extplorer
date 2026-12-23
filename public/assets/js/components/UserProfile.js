const UserProfile = {
    emits: ['logout'],
    template: `
    <div
        class="modal fade"
        id="userProfileModal"
        tabindex="-1"
        data-bs-backdrop="static"
        aria-labelledby="userProfileModalTitle"
        aria-modal="true"
        role="dialog"
    >
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="h5 modal-title" id="userProfileModalTitle">
                        <i class="ri-user-settings-line me-2"></i>
                        {{ t('profile_settings') || 'Profile & Settings' }}
                    </h2>
                    <button v-if="!forcePasswordChange" type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                </div>
                <div class="modal-body">
                    <div v-if="forcePasswordChange" class="alert alert-warning d-flex align-items-start" role="alert">
                        <i class="ri-alert-line fs-5 me-2 mt-1"></i>
                        <div>
                            <strong>{{ t('password_change_required') || 'Password change required' }}</strong>
                            <div class="small">{{ t('password_change_required_desc') || 'A password change is required before continuing.' }}</div>
                            <button type="button" class="btn btn-outline-secondary btn-sm mt-2" @click="$emit('logout')" data-testid="forced-logout">{{ t('password_change_logout', { name: details.username || '' }) }}</button>
                        </div>
                    </div>

                    <ul v-if="!forcePasswordChange" class="nav nav-tabs profile-tabs mb-3" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button
                                class="nav-link"
                                :class="{ active: activeTab === 'general' }"
                                type="button"
                                role="tab"
                                id="profile-tab-general"
                                :aria-selected="activeTab === 'general' ? 'true' : 'false'"
                                aria-controls="profile-panel-general"
                                @click="setTab('general')"
                            >
                                {{ t('general') || 'General' }}
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button
                                class="nav-link"
                                :class="{ active: activeTab === 'security' }"
                                type="button"
                                role="tab"
                                id="profile-tab-security"
                                :aria-selected="activeTab === 'security' ? 'true' : 'false'"
                                aria-controls="profile-panel-security"
                                @click="setTab('security')"
                            >
                                {{ t('security') || 'Security' }}
                            </button>
                        </li>
                        <li class="nav-item" role="presentation" v-if="canMount">
                            <button
                                class="nav-link"
                                :class="{ active: activeTab === 'mounts' }"
                                type="button"
                                role="tab"
                                id="profile-tab-mounts"
                                :aria-selected="activeTab === 'mounts' ? 'true' : 'false'"
                                aria-controls="profile-panel-mounts"
                                @click="setTab('mounts')"
                            >
                                {{ t('mounts') || 'Mounts' }}
                            </button>
                        </li>
                    </ul>

                    <div
                        v-show="activeTab === 'general'"
                        role="tabpanel"
                        id="profile-panel-general"
                        aria-labelledby="profile-tab-general"
                        tabindex="0"
                    >
                        <div v-if="loading" class="text-center py-4"><div class="spinner-border" role="status" :aria-label="t('loading') || 'Loading'"></div></div>
                        <div v-else class="row">
                            <label class="col-sm-3 col-form-label fw-bold" for="profile-username">{{ t('username') || 'Username' }}</label>
                            <div class="col-sm-9"><input id="profile-username" type="text" readonly class="form-control-plaintext profile-readonly" :value="details.display_name || details.username"></div>

                            <label class="col-sm-3 col-form-label fw-bold" for="profile-role">{{ t('role') || 'Role' }}</label>
                            <div class="col-sm-9"><input id="profile-role" type="text" readonly class="form-control-plaintext profile-readonly" :value="roleLabel(details.role)"></div>

                            <label class="col-sm-3 col-form-label fw-bold" for="profile-home-dir">{{ t('home_dir') || 'Home Directory' }}</label>
                            <div class="col-sm-9"><input id="profile-home-dir" type="text" readonly class="form-control-plaintext profile-readonly" :value="details.home_dir"></div>
                        </div>

                        <form v-if="details.role" class="mt-4 pt-3 border-top" novalidate @submit.prevent="saveEmail">
                            <h3 class="h6 mb-2">{{ t('email_address') }}</h3>
                            <div class="small text-muted mb-2" id="profile-email-hint">{{ t('profile_email_desc') }}</div>
                            <div class="row g-2 align-items-center">
                                <label class="col-sm-3 col-form-label fw-bold" for="profile-email">{{ t('email_address') }}</label>
                                <div class="col-sm-9">
                                    <div class="input-group input-group-sm">
                                        <input id="profile-email" type="email" maxlength="254" autocomplete="email" class="form-control" :class="{ 'is-invalid': emailMessage.type === 'error' }" :aria-invalid="emailMessage.type === 'error' ? 'true' : null" aria-describedby="profile-email-hint profile-email-message" v-model="email" @input="emailMessage = {}">
                                        <button type="submit" class="btn btn-outline-primary" :disabled="emailSaving || email.trim() === (details.email || '')">{{ t('save') }}</button>
                                    </div>
                                    <div id="profile-email-message" class="small mt-1" :class="emailMessage.type === 'error' ? 'text-danger' : 'text-success'" role="status">{{ emailMessage.text }}</div>
                                </div>
                            </div>
                        </form>

                        <div class="mt-4 pt-3 border-top">
                            <h3 class="h6 mb-2">{{ t('language') || 'Language' }}</h3>
                            <div class="small text-muted mb-2">{{ t(remoteSession ? 'language_desc_browser' : 'language_desc') }}</div>
                            <div class="row g-2 align-items-center">
                                <label class="col-sm-3 col-form-label fw-bold" for="profile-language-select">{{ t('language') || 'Language' }}</label>
                                <div class="col-sm-9">
                                    <select
                                        id="profile-language-select"
                                        class="form-select form-select-sm"
                                        v-model="selectedLocale"
                                        @change="updateLocale"
                                    >
                                        <option v-for="loc in availableLocales" :key="loc.code" :value="loc.code">
                                            {{ t(loc.labelKey) || loc.labelFallback }}
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="mt-4 pt-3 border-top">
                            <h3 class="h6 mb-3">{{ t('file_extensions') || 'File Extensions' }}</h3>

                            <div v-if="details.allowed_extensions" class="mb-2">
                                <span class="small fw-bold d-block text-success">{{ t('allowed') || 'Allowed' }}:</span>
                                <span v-for="ext in details.allowed_extensions.split(',')" :key="ext" class="badge bg-success-subtle text-success-emphasis border border-success-subtle me-1">{{ ext.trim() }}</span>
                            </div>

                            <div v-if="details.blocked_extensions" class="mb-2">
                                <span class="small fw-bold d-block text-danger">{{ t('blocked_user') || 'Blocked (User)' }}:</span>
                                <span v-for="ext in details.blocked_extensions.split(',')" :key="ext" class="badge bg-danger-subtle text-danger-emphasis border border-danger-subtle me-1">{{ ext.trim() }}</span>
                            </div>

                            <div v-if="details.system_blocklist && details.system_blocklist.length">
                                <span class="small fw-bold d-block text-secondary">{{ t('blocked_system') || 'Blocked (System)' }}:</span>
                                <span v-for="ext in details.system_blocklist" :key="ext" class="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle me-1">{{ ext }}</span>
                            </div>
                        </div>
                    </div>

                    <div
                        v-show="activeTab === 'security'"
                        role="tabpanel"
                        id="profile-panel-security"
                        aria-labelledby="profile-tab-security"
                        tabindex="0"
                    >
                        <p v-if="details.auth_source === 'external'" class="text-muted" role="status">{{ t('external_auth_managed') }}</p>
                        <template v-else>
                        <h3 class="h6 border-bottom pb-2 mb-3">{{ t('change_password') || 'Change Password' }}</h3>

                        <div v-if="passwordMessage.text" class="alert" :class="passwordMessage.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">
                            {{ passwordMessage.text }}
                        </div>

                        <form @submit.prevent="updatePassword">
                        <input type="hidden" name="username" autocomplete="username" :value="details.username || ''">
                        <div class="mb-3 row">
                            <label class="col-sm-3 col-form-label" for="profile-current-password">{{ t('current_password') || 'Current Password' }}</label>
                            <div class="col-sm-9">
                                <div class="input-group">
                                    <input
                                        id="profile-current-password"
                                        :type="showPassword.current ? 'text' : 'password'"
                                        class="form-control"
                                        v-model="passwordForm.current"
                                        :placeholder="t('current_password_placeholder') || 'Enter current password'"
                                        autocomplete="current-password"
                                    >
                                    <button type="button" class="btn btn-outline-secondary" @click="showPassword.current = !showPassword.current" :aria-label="showPassword.current ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password')" :aria-pressed="showPassword.current ? 'true' : 'false'">
                                        <i :class="showPassword.current ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="mb-3 row">
                            <label class="col-sm-3 col-form-label" for="profile-new-password">{{ t('new_password') || 'New Password' }}</label>
                            <div class="col-sm-9">
                                <div class="input-group">
                                    <input
                                        id="profile-new-password"
                                        :type="showPassword.new ? 'text' : 'password'"
                                        class="form-control"
                                        :class="{ 'is-invalid': passwordTouched && passwordInvalid }"
                                        :aria-invalid="passwordTouched && passwordInvalid ? 'true' : null"
                                        aria-describedby="profile-password-error"
                                        v-model="passwordForm.new"
                                        :placeholder="t('password_min_hint') || 'Min 12 chars'"
                                        autocomplete="new-password"
                                    >
                                    <button type="button" class="btn btn-outline-secondary" @click="showPassword.new = !showPassword.new" :aria-label="showPassword.new ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password')" :aria-pressed="showPassword.new ? 'true' : 'false'">
                                        <i :class="showPassword.new ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                                    </button>
                                </div>

                                <div v-if="passwordForm.new.length > 0 && !passwordUnchanged && passwordChecks.length && passwordChecks.nonWhitespace && passwordChecks.maxBytes" class="profile-strength mt-2" aria-live="polite">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="progress profile-strength-bar flex-grow-1" role="progressbar" :aria-valuenow="passwordStrength.score" aria-valuemin="0" aria-valuemax="4">
                                            <div class="progress-bar" :class="passwordStrength.widthClass + ' ' + passwordStrength.colorClass"></div>
                                        </div>
                                        <span class="small fw-semibold" :class="passwordStrength.textClass">{{ passwordStrength.label }}</span>
                                    </div>
                                </div>

                                <div v-if="passwordTouched && passwordInvalid" id="profile-password-error" class="invalid-feedback d-block">
                                    {{ passwordInvalidMessage }}
                                </div>

                                <ul v-if="passwordForm.new.length > 0" class="profile-password-hints mt-2 mb-0">
                                    <li :class="passwordChecks.length ? 'text-success' : 'text-muted'">{{ t('password_rule_length') || 'At least 12 characters' }}</li>
                                    <li :class="passwordChecks.nonWhitespace ? 'text-success' : 'text-muted'">{{ t('admin_users_password_rule_non_whitespace') }}</li>
                                    <li :class="passwordChecks.maxBytes ? 'text-success' : 'text-muted'">{{ t('admin_users_password_rule_max') }}</li>
                                </ul>
                            </div>
                        </div>

                        <div class="mb-3 row">
                            <label class="col-sm-3 col-form-label" for="profile-confirm-password">{{ t('confirm_new_password') || 'Confirm New Password' }}</label>
                            <div class="col-sm-9">
                                <div class="input-group">
                                    <input
                                        id="profile-confirm-password"
                                        :type="showPassword.confirm ? 'text' : 'password'"
                                        class="form-control"
                                        :class="{ 'is-invalid': passwordTouched && passwordMismatch }"
                                        :aria-invalid="passwordTouched && passwordMismatch ? 'true' : null"
                                        aria-describedby="profile-confirm-error"
                                        v-model="passwordForm.confirm"
                                        :placeholder="t('password_confirm_hint') || 'Re-enter new password'"
                                        autocomplete="new-password"
                                    >
                                    <button type="button" class="btn btn-outline-secondary" @click="showPassword.confirm = !showPassword.confirm" :aria-label="showPassword.confirm ? (t('hide_password') || 'Hide password') : (t('show_password') || 'Show password')" :aria-pressed="showPassword.confirm ? 'true' : 'false'">
                                        <i :class="showPassword.confirm ? 'ri-eye-off-line' : 'ri-eye-line'" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <div v-if="passwordTouched && passwordMismatch" id="profile-confirm-error" class="invalid-feedback d-block">
                                    {{ t('password_mismatch') || 'Passwords do not match' }}
                                </div>
                            </div>
                        </div>

                        <div class="mb-4 row">
                            <div class="col-sm-9 offset-sm-3">
                                <button type="submit" class="btn btn-primary btn-sm" :disabled="passwordSaving || passwordInvalid">
                                    <span v-if="passwordSaving" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                    {{ passwordSaving ? (t('updating') || 'Updating...') : t('change_password') }}
                                </button>
                            </div>
                        </div>
                        </form>

                        <template v-if="!forcePasswordChange">
                        <h3 class="h6 border-bottom pb-2 mb-3 mt-4">{{ t('two_factor_auth') || 'Two-Factor Authentication' }}</h3>

                        <div v-if="twoFaStepperVisible" class="profile-stepper mb-3" role="list">
                            <div class="profile-step" role="listitem" :class="twoFaStepClass(1)">
                                <span class="profile-step-index">1</span>
                                <span class="profile-step-label">{{ t('twofa_step_scan') || 'Scan' }}</span>
                            </div>
                            <div class="profile-step" role="listitem" :class="twoFaStepClass(2)">
                                <span class="profile-step-index">2</span>
                                <span class="profile-step-label">{{ t('twofa_step_verify') || 'Verify' }}</span>
                            </div>
                            <div class="profile-step" role="listitem" :class="twoFaStepClass(3)">
                                <span class="profile-step-index">3</span>
                                <span class="profile-step-label">{{ t('twofa_step_recovery') || 'Recovery Codes' }}</span>
                            </div>
                        </div>

                        <div v-if="twoFaMessage.text" class="alert" :class="twoFaMessage.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">
                            {{ twoFaMessage.text }}
                        </div>

                        <div v-if="details['2fa_enabled']" class="alert alert-success d-flex flex-column gap-2" role="alert">
                            <div class="d-flex align-items-center">
                                <i class="ri-shield-check-line fs-4 me-3"></i>
                                <div>
                                    <strong>{{ t('2fa_active') || '2FA is currently enabled.' }}</strong><br>
                                    <span class="small text-muted">{{ t('2fa_enabled_note') || 'Your account is secured with Time-based One-Time Password.' }}</span>
                                    <span class="small d-block" :class="details.recovery_codes_left < 3 ? 'fw-semibold' : 'text-muted'" data-testid="recovery-codes-left">{{ t('recovery_codes_left', { count: details.recovery_codes_left || 0 }) }}</span>
                                    <button type="button" class="btn btn-outline-secondary btn-sm mt-1" @click="renewRecoveryCodes" :disabled="twoFaLoading" data-testid="recovery-codes-renew">{{ t('recovery_codes_renew') }}</button>
                                </div>
                                <button class="btn btn-outline-danger btn-sm ms-auto" @click="openDisable2fa" :disabled="disable2faState.loading">
                                    <span v-if="disable2faState.loading" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                    {{ t('disable') || 'Disable' }}
                                </button>
                            </div>

                            <div v-if="disable2faState.open" class="card bg-body-tertiary">
                                <div class="card-body">
                                    <h3 class="h6 mb-2">{{ t('disable_2fa_title') || 'Disable two-factor authentication' }}</h3>
                                    <p class="small text-muted mb-3">{{ t('disable_2fa_desc') || 'Re-authenticate with your password or a current authenticator code to continue.' }}</p>

                                    <form @submit.prevent="submitDisable2fa">
                                    <div class="row g-2">
                                        <div class="col-md-6">
                                            <label class="form-label small" for="disable-2fa-password">{{ t('current_password') || 'Current Password' }}</label>
                                            <input
                                                id="disable-2fa-password"
                                                type="password"
                                                class="form-control form-control-sm"
                                                v-model="disable2faState.password"
                                                autocomplete="current-password"
                                            >
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label small" for="disable-2fa-code">{{ t('authenticator_code') || 'Authenticator Code' }}</label>
                                            <input
                                                id="disable-2fa-code"
                                                type="text"
                                                inputmode="numeric"
                                                class="form-control form-control-sm"
                                                v-model="disable2faState.code"
                                                :placeholder="t('authenticator_code_hint') || '123456'"
                                                autocomplete="one-time-code"
                                            >
                                        </div>
                                    </div>

                                    <div class="d-flex justify-content-end gap-2 mt-3">
                                        <button type="button" class="btn btn-link btn-sm text-muted" @click="closeDisable2fa" :disabled="disable2faState.loading">{{ t('cancel') || 'Cancel' }}</button>
                                        <button type="submit" class="btn btn-danger btn-sm" :disabled="disable2faState.loading || !canSubmitDisable2fa">
                                            <span v-if="disable2faState.loading" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                            {{ t('disable_2fa_confirm') || 'Disable 2FA' }}
                                        </button>
                                    </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div v-else>
                            <p class="small text-muted">{{ t('2fa_desc') || 'Protect your account by requiring a code from your mobile device when logging in.' }}</p>
                            <p v-if="!setup.step" class="small text-muted">{{ t('twofa_enable_ends_sessions') }}</p>
                            <button v-if="!setup.step" id="enable-2fa" type="button" class="btn btn-primary btn-sm" @click="start2faSetup" :disabled="twoFaLoading">
                                <span v-if="twoFaLoading" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                {{ t('enable_2fa') || 'Enable 2FA' }}
                            </button>

                            <div v-if="setup.step === 1" class="card bg-body-tertiary mt-3">
                                <div class="card-body text-center">
                                    <h3 class="h6 card-title">{{ t('scan_qr') || 'Scan QR Code' }}</h3>
                                    <p class="small text-muted mb-3">{{ t('scan_qr_hint') || 'Use your authenticator app to scan the QR code, then enter the 6-digit code.' }}</p>
                                    <div class="profile-qr-wrap mb-3">
                                        <img :src="setup.qr" class="qr-image" :alt="t('scan_qr_alt') || 'Two-factor authentication QR code'">
                                    </div>
                                    <a v-if="setup.uri && touchOnly" :href="setup.uri" class="btn btn-primary mb-3" data-testid="open-authenticator">{{ t('open_authenticator') }}</a>
                                    <div class="profile-secret-block mb-2">
                                        <div class="small text-muted">{{ t('manual_entry_code') || 'Manual entry code' }}</div>
                                        <div class="font-monospace user-select-all">{{ setup.secret }}</div>
                                        <button type="button" class="btn btn-outline-secondary btn-sm mt-2" @click="copySecret" :disabled="twoFaLoading">
                                            {{ t('copy_code') || 'Copy code' }}
                                        </button>
                                    </div>
                                    <form class="mb-3 qr-input-group text-start" @submit.prevent="finish2faSetup">
                                        <label class="form-label small" for="enable-2fa-code">{{ t('authenticator_code') || 'Authenticator Code' }}</label>
                                        <div class="input-group input-group-sm">
                                        <input
                                            id="enable-2fa-code"
                                            :aria-invalid="twoFaMessage.type === 'error' ? 'true' : null"
                                            type="text"
                                            class="form-control"
                                            :placeholder="t('authenticator_code_hint') || '123456'"
                                            v-model="setup.code"
                                            inputmode="numeric"
                                            autocomplete="one-time-code"
                                        >
                                        <button type="submit" class="btn btn-success" :disabled="twoFaLoading || !setup.code">
                                            <span v-if="twoFaLoading" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                            {{ t('verify') || 'Verify' }}
                                        </button>
                                        </div>
                                    </form>
                                    <button class="btn btn-link btn-sm text-muted" @click="cancel2faSetup" :disabled="twoFaLoading">{{ t('cancel') || 'Cancel' }}</button>
                                </div>
                            </div>
                        </div>

                        <div v-if="setup.recoveryCodes.length" class="mt-3">
                            <div class="alert alert-warning" role="alert">
                                <h3 class="h6" id="recoveryCodesTitle" tabindex="-1">{{ t('recovery_codes') || 'Recovery Codes' }}</h3>
                                <p class="small mb-2">{{ t('recovery_codes_desc') || 'Save these codes in a safe place. You can use them if you lose access to your device.' }}</p>
                                <p class="small text-muted mb-2">{{ t('recovery_codes_once') || 'These codes will only be shown once.' }}</p>
                                <div class="profile-recovery-list font-monospace small user-select-all mb-3" aria-live="polite">
                                    <div v-for="code in setup.recoveryCodes" :key="code">{{ code }}</div>
                                </div>
                                <div class="d-flex flex-wrap gap-2">
                                    <button type="button" class="btn btn-outline-secondary btn-sm" @click="copyRecoveryCodes">{{ t('copy_recovery_codes') || 'Copy codes' }}</button>
                                    <button type="button" class="btn btn-outline-secondary btn-sm" @click="downloadRecoveryCodes">{{ t('download_recovery_codes') || 'Download codes' }}</button>
                                    <button type="button" class="btn btn-primary btn-sm" @click="completeRecoveryCodes">{{ t('done') || 'Done' }}</button>
                                </div>
                            </div>
                        </div>

                        </template>
                        </template>
                        <section v-if="!forcePasswordChange" aria-labelledby="profile-sessions-title" data-testid="profile-sessions">
                        <h3 class="h6 border-bottom pb-2 mb-3 mt-4" id="profile-sessions-title" tabindex="-1">{{ t('session_list_title') }}</h3>
                        <p class="small text-muted">{{ t('session_list_desc') }}</p>
                        <div v-if="deviceSessionsMessage.text" class="alert" :class="deviceSessionsMessage.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">{{ deviceSessionsMessage.text }}</div>
                        <ul class="list-group mb-2">
                            <li v-for="item in deviceSessions" :key="item.id" class="list-group-item d-flex justify-content-between align-items-center gap-3">
                                <div>
                                    <strong>{{ deviceSessionName(item) }}</strong>
                                    <span v-if="item.current" class="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle ms-2">{{ t('session_current') }}</span>
                                    <div class="small text-muted">{{ t('session_last_seen') }}: {{ formatCredentialDate(item.last_seen_at) }} · {{ item.ip }}</div>
                                    <div class="small text-muted">{{ t('session_since') }}: {{ formatCredentialDate(item.created_at) }}<template v-if="item.remembered"> · {{ t('session_remembered') }}</template></div>
                                </div>
                                <button v-if="!item.current" type="button" class="btn btn-outline-danger btn-sm text-nowrap" @click="endDeviceSession(item)" :disabled="deviceSessionsLoading" :aria-label="t('session_end') + ': ' + deviceSessionName(item)">{{ t('session_end') }}</button>
                            </li>
                        </ul>
                        <button v-if="deviceSessions.length > 1" type="button" class="btn btn-outline-danger btn-sm" @click="endOtherSessions" :disabled="deviceSessionsLoading" data-testid="profile-end-sessions">{{ t('session_end_others') }}</button>
                        </section>
                        <template v-if="details.webdav_enabled !== false && !forcePasswordChange">
                        <h3 class="h6 border-bottom pb-2 mb-3 mt-4">{{ t('webdav_credentials') || 'WebDAV App Passwords' }}</h3>
                        <p v-if="details.auth_source === 'external'" class="small text-muted">{{ t('external_webdav_lifetime') }}</p>
                        <p class="small text-muted">{{ t('webdav_credentials_desc') || 'Use a separate, revocable password for WebDAV clients. The secret is shown only once.' }}</p>
                        <p v-if="details.webdav_username" class="small">{{ t('username') }}: <code>{{ details.webdav_username }}</code></p>
                        <div v-if="webDavMessage.text" class="alert" :class="webDavMessage.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">{{ webDavMessage.text }}</div>
                        <div v-if="webDavSecret" id="profile-webdav-secret" class="alert alert-warning" role="alert" tabindex="-1">
                            <strong class="d-block mb-2">{{ t('webdav_secret_once') || 'Copy this password now. It will not be shown again.' }}</strong>
                            <code class="user-select-all text-break">{{ webDavSecret }}</code>
                            <button type="button" class="btn btn-outline-secondary btn-sm d-block mt-2" @click="copyWebDavSecret">{{ t('copy_password') }}</button>
                        </div>
                        <div class="input-group input-group-sm mb-3">
                            <label class="visually-hidden" for="profile-webdav-label">{{ t('webdav_device_label') || 'Device name' }}</label>
                            <input id="profile-webdav-label" name="webdav_device_label" type="text" class="form-control" maxlength="64" v-model="webDavLabel" :aria-label="t('webdav_device_label') || 'Device name'" :placeholder="t('webdav_label_placeholder') || 'Device name'">
                            <button type="button" class="btn btn-primary" @click="createWebDavCredential" :disabled="webDavLoading || !webDavLabel.trim()">
                                <span v-if="webDavLoading" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                {{ t('webdav_create') || 'Create app password' }}
                            </button>
                        </div>
                        <div v-if="webDavCredentials.length" class="list-group list-group-flush border rounded">
                            <div v-for="credential in webDavCredentials" :key="credential.id" class="list-group-item d-flex justify-content-between align-items-center">
                                <div><strong>{{ credential.label }}</strong><div class="small text-muted">{{ formatCredentialDate(credential.created_at) }}</div><div v-if="credential.expires_at" class="small text-muted">{{ t('external_webdav_expires') }}: {{ formatCredentialDate(credential.expires_at) }}</div></div>
                                <button type="button" class="btn btn-outline-danger btn-sm" @click="deleteWebDavCredential(credential)" :disabled="webDavLoading">{{ t('revoke') || 'Revoke' }}</button>
                            </div>
                        </div>
                        <div v-else-if="!webDavLoading" class="small text-muted">{{ t('webdav_empty') || 'No WebDAV app passwords.' }}</div>
                        </template>
                    </div>

                    <div
                        v-show="activeTab === 'mounts'"
                        role="tabpanel"
                        id="profile-panel-mounts"
                        aria-labelledby="profile-tab-mounts"
                        tabindex="0"
                    >
                        <h3 class="h6 border-bottom pb-2 mb-3">{{ t('manage_mounts') || 'Manage Virtual Mounts' }}</h3>
                        <p class="small text-muted">{{ t('mounts_desc') || 'Mount external directories as folders in your root view.' }}</p>
                        <div class="alert alert-light border small">
                            <i class="ri-shield-keyhole-line me-1" aria-hidden="true"></i>
                            {{ t('mounts_permission_hint', 'Only the folders and servers that the administrator allows can be added.') }}
                        </div>

                        <div v-if="mountMessage.text" class="alert" :class="mountMessage.type === 'success' ? 'alert-success' : 'alert-danger'" role="alert">
                            {{ mountMessage.text }}
                        </div>

                        <div v-if="mountsLoading" class="text-center py-3"><div class="spinner-border spinner-border-sm" role="status" :aria-label="t('loading') || 'Loading'"></div></div>
                        <div v-else>
                            <div v-if="mounts.length === 0" class="text-center py-4 text-muted small">
                                {{ t('no_mounts') || 'No mounts defined.' }}
                            </div>
                            <div v-else class="list-group list-group-flush mb-4 border rounded">
                                <div v-for="mount in mounts" :key="mount.id" class="list-group-item d-flex justify-content-between align-items-center">
                                    <div class="me-3">
                                        <div class="fw-bold d-flex align-items-center gap-2">
                                            {{ mount.name }}
                                            <span class="badge text-bg-light border">{{ mountTypeLabel(mount.type) }}</span>
                                        </div>
                                        <div class="small text-muted font-monospace">{{ mountSummary(mount) }}</div>
                                    </div>
                                    <div class="d-flex gap-2">
                                        <button class="btn btn-outline-secondary btn-sm" :aria-label="t('edit_mount') + ': ' + mount.name" @click="startEditMount(mount)" :disabled="mountSaving || mountsLoading">
                                            <i class="ri-edit-line"></i>
                                        </button>
                                        <button class="btn btn-outline-danger btn-sm" :aria-label="t('remove') + ': ' + mount.name" @click="removeMount(mount.id)" :disabled="mountRemovingId === mount.id">
                                            <span v-if="mountRemovingId === mount.id" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                                            <i v-else class="ri-delete-bin-line"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="card bg-body-tertiary">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <h3 class="h6 mb-0">{{ mountMode === 'edit' ? (t('edit_mount') || 'Edit Mount') : (t('add_mount') || 'Add New Mount') }}</h3>
                                        <button v-if="mountMode === 'edit'" type="button" class="btn btn-link btn-sm text-muted" @click="cancelEditMount" :disabled="mountSaving">{{ t('cancel_edit') || 'Cancel edit' }}</button>
                                    </div>

                                    <div v-if="mountTestResult.text" class="alert py-2" :class="mountTestResult.type === 'success' ? 'alert-success' : 'alert-danger'" role="status" aria-live="polite">
                                        {{ mountTestResult.text }}
                                    </div>

                                    <div class="row g-2">
                                        <div class="col-md-4">
                                            <label class="form-label small" for="mount-name">{{ t('mount_name') || 'Name (Folder Name)' }}</label>
                                            <input
                                                id="mount-name"
                                                type="text"
                                                class="form-control form-control-sm"
                                                :class="mountErrors.name ? 'is-invalid' : ''"
                                                v-model="mountForm.name"
                                                :placeholder="t('mount_name_placeholder') || 'e.g. Projects'"
                                            >
                                            <div v-if="mountErrors.name" class="invalid-feedback d-block">{{ mountErrors.name }}</div>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="form-label small" for="mount-type">{{ t('mount_type') || 'Type' }}</label>
                                            <select id="mount-type" class="form-select form-select-sm" v-model="mountForm.type" :disabled="mountSaving">
                                                <option value="local">{{ t('mount_type_local') || 'Local' }}</option>
                                                <option value="ftp" :disabled="mountOptions.strict">{{ t('mount_type_ftp') || 'FTP' }}{{ mountOptions.strict ? ' – ' + t('mount_ftp_disabled') : '' }}</option>
                                                <option value="ftps">{{ t('mount_type_ftps') || 'FTPS' }}</option>
                                                <option value="sftp">{{ t('mount_type_sftp') || 'SFTP' }}</option>
                                            </select>
                                        </div>
                                        <div class="col-md-4" v-if="mountForm.type === 'local'">
                                            <label class="form-label small" for="mount-path">{{ t('mount_path') || 'Path (Local Server Path)' }}</label>
                                            <input
                                                id="mount-path"
                                                type="text"
                                                class="form-control form-control-sm"
                                                :class="mountErrors.path ? 'is-invalid' : ''"
                                                v-model="mountForm.config.path"
                                                :placeholder="t('mount_path_placeholder') || '/absolute/path/on/server'"
                                            >
                                            <div v-if="mountErrors.path" class="invalid-feedback d-block">{{ mountErrors.path }}</div>
                                        </div>
                                    </div>

                                    <div v-if="allowedTargets" class="form-text text-break">
                                        <template v-if="allowedTargets.length">{{ t('mount_allowed_targets') }} <code v-for="target in allowedTargets" :key="target" class="me-2">{{ target }}</code></template>
                                        <template v-else>{{ t('mount_no_allowed_targets') }}</template>
                                    </div>

                                    <div v-if="mountForm.type !== 'local'" class="mt-2">
                                        <div class="row g-2">
                                            <div class="col-md-6">
                                                <label class="form-label small" for="mount-host">{{ t('mount_host') || 'Host' }}</label>
                                                <input
                                                    id="mount-host"
                                                    type="text"
                                                    class="form-control form-control-sm"
                                                    :class="mountErrors.host ? 'is-invalid' : ''"
                                                    v-model="mountForm.config.host"
                                                    :placeholder="t('mount_host_placeholder') || 'example.com'"
                                                >
                                                <div v-if="mountErrors.host" class="invalid-feedback d-block">{{ mountErrors.host }}</div>
                                            </div>
                                            <div class="col-md-2">
                                                <label class="form-label small" for="mount-port">{{ t('mount_port') || 'Port' }}</label>
                                                <input
                                                    id="mount-port"
                                                    type="number"
                                                    class="form-control form-control-sm"
                                                    v-model.number="mountForm.config.port"
                                                    min="1"
                                                    max="65535"
                                                >
                                            </div>
                                            <div class="col-md-4">
                                                <label class="form-label small" for="mount-root">{{ t('mount_root') || 'Root Path' }}</label>
                                                <input
                                                    id="mount-root"
                                                    type="text"
                                                    class="form-control form-control-sm"
                                                    v-model="mountForm.config.root"
                                                    :placeholder="t('mount_root_placeholder') || '/'"
                                                >
                                            </div>
                                        </div>
                                        <div class="row g-2 mt-1" v-if="mountForm.type === 'sftp'">
                                            <div class="col-12">
                                                <label class="form-label small" for="mount-host-key-fingerprint">{{ t('mount_host_key_fingerprint') || 'SFTP host-key fingerprint' }}</label>
                                                <input id="mount-host-key-fingerprint" type="text" :required="mountOptions.strict" class="form-control form-control-sm" v-model="mountForm.config.host_key_fingerprint" placeholder="SHA256:..." autocomplete="off" spellcheck="false">
                                                <div v-if="mountErrors.fingerprint" class="invalid-feedback d-block">{{ mountErrors.fingerprint }}</div>
                                                <div class="form-text">{{ t(mountOptions.strict ? 'mount_fingerprint_required' : 'mount_fingerprint_recommended') }}</div>
                                            </div>
                                        </div>
                                        <div class="row g-2 mt-1" v-if="mountForm.type === 'ftps'">
                                            <div class="col-12">
                                                <label class="form-label small" for="mount-tls-spki-pin">{{ t('mount_tls_spki_pin') || 'FTPS certificate SHA-256 pin (optional)' }}</label>
                                                <input id="mount-tls-spki-pin" type="text" class="form-control form-control-sm" v-model="mountForm.config.tls_spki_pin" placeholder="AA:BB:..." autocomplete="off" spellcheck="false">
                                                <div class="form-text">{{ t('mount_tls_spki_pin_hint') || 'The system CA store is always checked in strict mode.' }}</div>
                                            </div>
                                        </div>
                                        <div class="row g-2 mt-1" v-if="mountForm.type === 'sftp'">
                                            <div class="col-md-4">
                                                <label class="form-label small" for="mount-auth-method">{{ t('mount_auth_method') || 'Authentication' }}</label>
                                                <select id="mount-auth-method" class="form-select form-select-sm" v-model="mountForm.config.auth_method">
                                                    <option value="password">{{ t('mount_auth_password') || 'Password' }}</option>
                                                    <option value="private_key">{{ t('mount_auth_private_key') || 'Public key' }}</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div v-if="mountForm.type === 'sftp' && mountForm.config.auth_method === 'private_key'" class="row g-2 mt-1">
                                            <div class="col-md-6">
                                                <label class="form-label small" for="mount-private-key">{{ t('mount_private_key') || 'Private key' }}</label>
                                                <textarea id="mount-private-key" class="form-control form-control-sm font-monospace" rows="4" v-model="mountForm.config.private_key" :placeholder="mountForm.hasPrivateKey ? (t('mount_private_key_keep') || 'Leave blank to keep current key') : '-----BEGIN OPENSSH PRIVATE KEY-----'"></textarea>
                                            </div>
                                            <div class="col-md-6">
                                                <label class="form-label small" for="mount-public-key">{{ t('mount_public_key') || 'Public key' }}</label>
                                                <textarea id="mount-public-key" class="form-control form-control-sm font-monospace" rows="4" v-model="mountForm.config.public_key" :placeholder="mountForm.hasPublicKey ? (t('mount_public_key_keep') || 'Leave blank to keep current key') : 'ssh-ed25519 AAAA...'"></textarea>
                                            </div>
                                            <div class="col-12">
                                                <label class="form-label small" for="mount-private-key-passphrase">{{ t('mount_private_key_passphrase') || 'Private-key passphrase' }}</label>
                                                <input id="mount-private-key-passphrase" type="password" class="form-control form-control-sm" v-model="mountForm.config.private_key_passphrase" autocomplete="new-password">
                                            </div>
                                        </div>
                                        <div class="row g-2 mt-1">
                                            <div class="col-md-6">
                                                <label class="form-label small" for="mount-user">{{ t('mount_user') || 'Username' }}</label>
                                                <input
                                                    id="mount-user"
                                                    type="text"
                                                    class="form-control form-control-sm"
                                                    :class="mountErrors.user ? 'is-invalid' : ''"
                                                    v-model="mountForm.config.user"
                                                    :placeholder="t('mount_user_placeholder') || 'user'"
                                                >
                                                <div v-if="mountErrors.user" class="invalid-feedback d-block">{{ mountErrors.user }}</div>
                                            </div>
                                            <div class="col-md-6">
                                                <label class="form-label small" for="mount-pass">{{ t('mount_pass') || 'Password' }}</label>
                                                <input
                                                    id="mount-pass"
                                                    type="password"
                                                    class="form-control form-control-sm"
                                                    :class="mountErrors.pass ? 'is-invalid' : ''"
                                                    v-model="mountForm.config.pass"
                                                    :placeholder="mountForm.hasStoredPass ? (t('mount_pass_keep') || 'Leave blank to keep current password') : (t('password_placeholder') || '••••••••')"
                                                    autocomplete="new-password"
                                                    :disabled="mountForm.type === 'sftp' && mountForm.config.auth_method === 'private_key'"
                                                >
                                                <div v-if="mountErrors.pass" class="invalid-feedback d-block">{{ mountErrors.pass }}</div>
                                                <div v-else-if="mountForm.hasStoredPass" class="form-text small">{{ t('mount_pass_keep_hint') || 'Leave the password empty to keep the existing one.' }}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="mt-3 d-flex flex-wrap justify-content-end gap-2">
                                        <button type="button" class="btn btn-outline-secondary btn-sm" @click="testMount" :disabled="mountTesting || mountSaving || !canTestMount">
                                            <span v-if="mountTesting" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                            {{ t('test_connection') || 'Test connection' }}
                                        </button>
                                        <button type="button" class="btn btn-primary btn-sm" @click="saveMount" :disabled="mountSaving || !canSubmitMount">
                                            <span v-if="mountSaving" class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                                            {{ mountMode === 'edit' ? (t('mount_save') || 'Save Mount') : (t('mount_add') || 'Add Mount') }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
    setup() {
        const { ref, reactive, computed, onMounted, watch, nextTick } = Vue;
        const details = ref({});
        const loading = ref(false);
        const activeTab = ref('general');
        const remoteSession = Boolean(window.remoteSession);
        const messages = [];
        /** Results of the security section. The next action clears them, so an old error never stands next to a new result. */
        const notices = {
            create() {
                messages.push(reactive({ type: '', text: '' }));
                return messages.at(-1);
            },
            clear() {
                for (const message of messages) Object.assign(message, { type: '', text: '' });
            }
        };

        const availableLocales = computed(() => i18n.availableLocaleOptions || []);
        const selectedLocale = ref(i18n.locale || (typeof i18n.preferredLocale === 'function' ? i18n.preferredLocale() : 'en'));

        const email = ref('');
        const emailSaving = ref(false);
        const emailMessage = ref({});
        const forcePasswordChange = ref(!!window.forcePasswordChange);
        const showPassword = reactive({ current: false, new: false, confirm: false });
        const profileTabKey = 'extplorer_profile_tab';
        let modalInstance = null;
        let modalEl = null;
        let lastActiveElement = null;

        const canMount = computed(() => {
            const perms = window.userPermissions || [];
            return perms.includes('*') || perms.includes('mount_external');
        });

        const validTabs = computed(() => (canMount.value ? ['general', 'security', 'mounts'] : ['general', 'security']));
        const normalizeTab = (tab) => (validTabs.value.includes(tab) ? tab : 'general');
        const readStoredTab = () => {
            try {
                const stored = localStorage.getItem(profileTabKey);
                if (stored) {
                    return normalizeTab(stored);
                }
            } catch (e) {
                // Ignore storage failures
            }
            return 'general';
        };
        const persistTab = (tab) => {
            try {
                localStorage.setItem(profileTabKey, tab);
            } catch (e) {
                // Ignore storage failures
            }
        };

        const loadDetails = async () => {
            loading.value = true;
            try {
                details.value = await Api.get('profile/details');
                email.value = details.value.email || '';
                emailMessage.value = {};
            } catch (e) {
                console.error(e);
            } finally {
                loading.value = false;
            }
        };

        const saveEmail = async () => {
            emailSaving.value = true;
            try {
                const saved = await Api.put('profile/email', { email: email.value.trim() });
                details.value.email = email.value = saved.email;
                emailMessage.value = { type: 'success', text: t(saved.email ? 'profile_email_saved' : 'profile_email_removed') };
            } catch (error) {
                emailMessage.value = { type: 'error', text: error.message };
            } finally {
                emailSaving.value = false;
                await nextTick();
                document.getElementById('profile-email')?.focus();
            }
        };

        /** Until a required new password was set, the server answered everything else with an error. */
        const reloadAccount = async () => {
            await loadDetails();
            await loadCredentials();
            if (typeof store !== 'undefined') store.reload();
        };

        const setTab = async (tab, options = {}) => {
            const { persist = true } = options;
            const nextTab = normalizeTab(tab);
            activeTab.value = nextTab;
            notices.clear();
            if (persist && !forcePasswordChange.value) {
                persistTab(nextTab);
            }
            if (nextTab === 'mounts') {
                resetMountMessages();
                await loadMounts();
            } else if (nextTab === 'security' && !forcePasswordChange.value) {
                await loadCredentials();
            }
        };

        const copyText = (text) => AppDialogs.copyText(text);

        const updateLocale = async () => {
            const nextLocale = selectedLocale.value || 'en';
            try {
                await i18n.setLocale(nextLocale);
            } catch (e) {
                Swal.fire(i18n.t('error'), i18n.t('language_not_stored', { reason: e.message }), 'error');
                return;
            } finally {
                selectedLocale.value = i18n.locale;
            }
            Swal.fire({
                icon: 'success',
                title: t('language_updated') || 'Language updated',
                timer: 1200,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        };

        watch(() => i18n.locale, (val) => {
            if (val && selectedLocale.value !== val) {
                selectedLocale.value = val;
            }
        });

        watch(canMount, (allowed) => {
            if (!allowed && activeTab.value === 'mounts') {
                setTab('general', { persist: false });
            }
        });

        const { mountOptions, allowedTargets, mounts, mountsLoading, mountSaving, mountTesting, mountRemovingId, mountMode, editingMountId, mountMessage, mountTestResult, mountErrors, mountForm, clearMountErrors, resetMountMessages, resetMountForm, setMountMessage, loadMounts, validateMountForm, canSubmitMount, canTestMount, startEditMount, cancelEditMount, saveMount, testMount, removeMount, mountSummary, mountTypeLabel } = useProfileMounts(t);
        const { webDavCredentials, webDavLabel, webDavSecret, webDavLoading, webDavMessage, loadWebDavCredentials, createWebDavCredential, deleteWebDavCredential, copyWebDavSecret, formatCredentialDate } = useProfileWebDav(t, copyText, notices);
        const { deviceSessions, deviceSessionsLoading, deviceSessionsMessage, loadDeviceSessions, deviceSessionName, endDeviceSession, endOtherSessions } = useProfileSessions(t, notices);
        /** Changing the password or the second step also ends other sessions and app passwords. */
        const loadCredentials = () => Promise.all([loadDeviceSessions(), details.value.webdav_enabled !== false ? loadWebDavCredentials() : null]);
        const { passwordForm, passwordSaving, passwordMessage, twoFaMessage, twoFaLoading, setup, disable2faState, passwordChecks, passwordStrength, passwordTouched, passwordMismatch, passwordUnchanged, passwordInvalidMessage, passwordInvalid, twoFaStepperVisible, twoFaStepClass, canSubmitDisable2fa, setTwoFaMessage, setPasswordMessage, updatePassword, start2faSetup, renewRecoveryCodes, cancel2faSetup, finish2faSetup, openDisable2fa, closeDisable2fa, submitDisable2fa, copySecret, copyRecoveryCodes, downloadRecoveryCodes, completeRecoveryCodes } = useProfileSecurity(t, details, forcePasswordChange, loadCredentials, copyText, reloadAccount, notices, () => {
            modalInstance?.hide();
            AppDialogs.showToast(t('password_updated'));
        });

        const open = async (tab = null) => {
            lastActiveElement = document.activeElement;
            await loadDetails();
            if (forcePasswordChange.value) {
                await setTab('security', { persist: false });
            } else if (tab) {
                await setTab(tab);
            } else {
                await setTab(readStoredTab(), { persist: false });
            }
            if (!modalInstance) {
                modalInstance = new bootstrap.Modal(modalEl, {
                    // While a new password is required, the listener below keeps the dialog open.
                    backdrop: 'static',
                });
            }
            modalInstance.show();
            await nextTick();
            const panelId = activeTab.value === 'general' ? 'profile-panel-general' : activeTab.value === 'security' ? 'profile-panel-security' : 'profile-panel-mounts';
            const panel = document.getElementById(panelId);
            panel?.focus();
        };

        /** Recovery codes and app passwords are shown only once. */
        const askBeforeClosing = async () => {
            const codes = setup.recoveryCodes.length > 0;
            const { isConfirmed } = await Swal.fire({
                icon: 'warning', title: t(codes ? 'recovery_codes_close_title' : 'webdav_secret_close_title'), text: t(codes ? 'recovery_codes_close_text' : 'secret_close_text'),
                showCancelButton: true, focusCancel: true, confirmButtonText: t('secret_close_confirm'), cancelButtonText: t('cancel')
            });
            if (!isConfirmed) return;
            completeRecoveryCodes();
            webDavSecret.value = '';
            modalInstance.hide();
        };

        onMounted(() => {
            modalEl = document.getElementById('userProfileModal');
            if (!modalEl) return;

            modalEl.addEventListener('hide.bs.modal', (event) => {
                if (forcePasswordChange.value) {
                    event.preventDefault();
                } else if (setup.recoveryCodes.length || webDavSecret.value) {
                    event.preventDefault();
                    askBeforeClosing();
                }
            });

            modalEl.addEventListener('hidden.bs.modal', () => {
                const fallback = document.querySelector('[data-testid="user-menu"]')
                    || document.querySelector('[data-testid="admin-user-menu"]')
                    || document.querySelector('.navbar-brand');
                if (lastActiveElement && document.contains(lastActiveElement) && lastActiveElement.getClientRects().length > 0 && typeof lastActiveElement.focus === 'function') {
                    lastActiveElement.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        const roleLabel = (name) => ({ admin: t('role_name_admin'), user: t('role_name_user') }[name] || name);
        return {
            roleLabel,
            activeTab,
            availableLocales,
            selectedLocale,
            updateLocale,
            details,
            remoteSession, email, emailSaving, emailMessage, saveEmail,
            loading,
            passwordForm,
            showPassword,
            passwordSaving,
            passwordMessage,
            passwordChecks,
            passwordStrength,
            passwordTouched, passwordUnchanged,
            passwordMismatch,
            passwordInvalid,
            passwordInvalidMessage,
            setup,
            twoFaLoading,
            twoFaMessage,
            twoFaStepperVisible,
            twoFaStepClass,
            disable2faState,
            deviceSessions, deviceSessionsLoading, deviceSessionsMessage, deviceSessionName, endDeviceSession, endOtherSessions,
            webDavCredentials,
            webDavLabel,
            webDavSecret,
            webDavLoading,
            webDavMessage,
            canSubmitDisable2fa,
            canMount,
            mounts,
            mountsLoading,
            mountForm,
            mountMode,
            mountSaving,
            mountTesting,
            mountRemovingId,
            mountMessage,
            mountTestResult,
            mountErrors,
            canSubmitMount,
            canTestMount,
            setTab,
            mountOptions, allowedTargets,
            loadMounts,
            saveMount,
            testMount,
            removeMount,
            startEditMount,
            cancelEditMount,
            updatePassword,
            touchOnly: window.matchMedia('(hover: none) and (pointer: coarse)').matches, start2faSetup, renewRecoveryCodes,
            cancel2faSetup,
            finish2faSetup,
            openDisable2fa,
            closeDisable2fa,
            submitDisable2fa,
            createWebDavCredential,
            deleteWebDavCredential,
            copyWebDavSecret,
            formatCredentialDate,
            copySecret,
            copyRecoveryCodes,
            downloadRecoveryCodes,
            completeRecoveryCodes,
            mountSummary,
            mountTypeLabel,
            open,
            forcePasswordChange,
            t,
        };
    },
};

function t(key, params = {}) {
    return i18n.t(key, params);
}
