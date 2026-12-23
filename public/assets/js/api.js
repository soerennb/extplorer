const Api = {
    mutationQueue: Promise.resolve(),
    csrfRevision: 0,
    route(path) {
        return new URL(path, window.routeBaseUrl || window.baseUrl).href;
    },
    serializeMutation(send) {
        const pending = this.mutationQueue.then(send, send);
        this.mutationQueue = pending.catch(() => {});
        return pending;
    },
    sessionExpiredDialogOpen: false,
    stepUpDialogOpen: false,
    stepUpGrant: null,
    escapeHtml(text) {
        return String(text ?? '').replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
    },
    genericServerError() {
        if (window.i18n && typeof window.i18n.t === 'function') {
            return window.i18n.t('unexpected_error_generic', 'An unexpected server error occurred. Please try again.');
        }
        return 'An unexpected server error occurred. Please try again.';
    },
    genericNetworkError() {
        if (window.i18n && typeof window.i18n.t === 'function') {
            return window.i18n.t('network_error_generic', 'Unable to reach the server. Please check your connection and try again.');
        }
        return 'Unable to reach the server. Please check your connection and try again.';
    },
    localizedErrorFromPayload(payload) {
        if (!payload || typeof payload !== 'object') {
            return '';
        }

        if (payload.message_key && typeof window.i18n?.t === 'function') {
            const text = window.i18n.t(payload.message_key, payload.message_params || {});
            if (text && text !== payload.message_key) return text;
        }

        const translationKeys = {
            current_password_incorrect: 'current_password_incorrect',
            admin_delegation_denied: 'admin_delegation_denied',
            target_exists: 'target_exists',
            target_not_replaceable: 'target_not_replaceable',
            replace_not_allowed: 'replace_not_allowed',
            invalid_remote_endpoint_allowlist: 'admin_settings_remote_endpoint_allowlist_invalid',
            ...Object.fromEntries(['invalid_email_settings', 'email_not_configured', 'sendmail_path_read_only',
                'sendmail_migration_required', 'sendmail_unavailable', 'email_saved_settings_only',
                'email_recipient_required', 'email_delivery_failed', 'email_validation_failed',
                'email_probe_rate_limited'].map((key) => [key, key]))
        };
        const key = translationKeys[payload.error];
        if (!key || !window.i18n || typeof window.i18n.t !== 'function') {
            return '';
        }

        const translated = window.i18n.t(key);
        return translated && translated !== key ? translated : '';
    },
    async parseResponseBody(res) {
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isJson = contentType.includes('application/json') || contentType.includes('+json');

        if (isJson) {
            try {
                return await res.json();
            } catch (e) {
                return null;
            }
        }

        const text = await res.text();
        if (!text) {
            return null;
        }

        try {
            return JSON.parse(text);
        } catch (e) {
            return { message: text };
        }
    },
    errorFromPayload(payload, fallback = '') {
        if (payload && typeof payload === 'object') {
            const localizedMessage = this.localizedErrorFromPayload(payload);
            if (localizedMessage) {
                return localizedMessage;
            }
            return payload.messages?.error || payload.message || payload.error || payload.title || fallback || this.genericServerError();
        }

        if (typeof payload === 'string' && payload.trim() !== '') {
            return payload.trim();
        }

        return fallback || this.genericServerError();
    },
    isSessionExpiredPayload(payload, status = 0) {
        return status === 401 && payload && typeof payload === 'object'
            && (payload.code === 'session_expired' || payload.code === 'auth_required');
    },
    isStepUpRequiredPayload(payload, status = 0) {
        return status === 428 && payload && typeof payload === 'object'
            && payload.error === 'step_up_required'
            && typeof payload.action === 'string'
            && payload.action !== '';
    },
    async requestStepUp(action, twoFactor = true) {
        if (this.stepUpDialogOpen) {
            return null;
        }

        this.stepUpDialogOpen = true;
        try {
            if (window.externalAuthentication) {
                return await this.requestExternalStepUp(action);
            }
            if (!window.Swal || typeof Swal.fire !== 'function') {
                return null;
            }

            let token = null;
            const result = await Swal.fire({
                icon: 'warning',
                title: (window.i18n && i18n.t('step_up_title')) || 'Confirm your identity',
                html: `
                    <div class="text-start">
                        <p>${(window.i18n && i18n.t(twoFactor ? 'step_up_description' : 'step_up_description_password')) || 'Enter your current password and, when enabled, your authenticator code.'}</p>
                        <label class="form-label" for="step-up-password">${(window.i18n && i18n.t('current_password')) || 'Current password'}</label>
                        <input id="step-up-password" type="password" class="form-control mb-3" autocomplete="current-password">
                        <div id="step-up-code-group">
                            <label class="form-label" for="step-up-code">${(window.i18n && i18n.t('step_up_code_placeholder')) || 'Authenticator code'}</label>
                            <input id="step-up-code" type="text" inputmode="numeric" class="form-control" autocomplete="one-time-code" maxlength="8">
                        </div>
                    </div>
                `,
                didOpen: () => {
                    if (!twoFactor) document.getElementById('step-up-code-group')?.remove();
                    for (const id of ['step-up-password', 'step-up-code']) {
                        document.getElementById(id)?.addEventListener('keydown', (event) => {
                            if (event.key !== 'Enter') return;
                            event.preventDefault();
                            Swal.clickConfirm();
                        });
                    }
                    document.getElementById('step-up-password')?.focus();
                },
                showLoaderOnConfirm: true,
                showCancelButton: true,
                confirmButtonText: (window.i18n && i18n.t('step_up_confirm')) || 'Continue',
                cancelButtonText: (window.i18n && i18n.t('cancel')) || 'Cancel',
                allowOutsideClick: false,
                preConfirm: async () => {
                    const password = document.getElementById('step-up-password')?.value || '';
                    const code = document.getElementById('step-up-code')?.value || '';
                    if (!password) {
                        Swal.showValidationMessage((window.i18n && i18n.t('step_up_password_required')) || 'Current password is required.');
                        return false;
                    }
                    // A wrong password or code can be corrected here; the change is not lost.
                    try {
                        const response = await this.request('security/step-up', 'POST', { action, password, code }, null, true);
                        token = typeof response.token === 'string' ? response.token : null;
                        return true;
                    } catch (error) {
                        Swal.showValidationMessage(this.escapeHtml(error.message));
                        return false;
                    }
                }
            });
            return result.isConfirmed ? token : null;
        } finally {
            this.stepUpDialogOpen = false;
        }
    },
    async requestExternalStepUp(action) {
        const t = (key) => window.i18n ? i18n.t(key) : key;
        let popup = null;
        let transaction = null;
        let waiting = false;
        let finished = false;
        let cancelled = false;
        try {
            const confirmation = await Swal.fire({
                icon: 'info', title: t('step_up_title'), text: t('external_auth_confirm'),
                showCancelButton: true, confirmButtonText: t('step_up_confirm'), cancelButtonText: t('cancel'),
                preConfirm: () => {
                    // Open on the click, before any network await, to avoid popup blocking.
                    popup = window.open('about:blank', '_blank', 'popup,width=540,height=720');
                    if (!popup) {
                        Swal.showValidationMessage(t('external_auth_popup_blocked'));
                        return false;
                    }
                    popup.opener = null;
                    return true;
                }
            });
            if (!confirmation.isConfirmed || !popup) return null;
            transaction = await this.request('security/step-up', 'POST', { action }, null, true);
            const start = new URL(transaction.start_url, window.location.href);
            if (transaction.method !== 'external' || start.origin !== window.location.origin) throw new Error(t('external_auth_failed'));
            popup.location.replace(start.href);
            waiting = true;
            Swal.fire({
                title: t('step_up_title'), text: t('external_auth_waiting'),
                showConfirmButton: false, showCancelButton: true, cancelButtonText: t('cancel'),
                allowOutsideClick: false
            }).then((result) => { if (!finished && result.isDismissed) cancelled = true; });
            const deadline = Date.now() + 300000;
            while (Date.now() < deadline) {
                if (cancelled) return null;
                // Poll with a memory-only proof; no grant or proof goes into a URL or storage.
                const result = await this.request('security/step-up/exchange', 'POST', {
                    challenge: transaction.challenge, exchange_secret: transaction.exchange_secret
                }, null, true);
                if (cancelled) return null;
                if (typeof result.token === 'string') return result.token;
                // A provider's COOP header can sever the window proxy; completion
                // and cancellation are determined by our exchange and original page.
                await new Promise((resolve) => setTimeout(resolve, 1000));
            }
            throw new Error(t('external_auth_failed'));
        } finally {
            finished = true;
            if (waiting) Swal.close();
            if (popup && !popup.closed) popup.close();
            if (transaction) {
                await this.request('security/step-up/cancel', 'POST', { challenge: transaction.challenge }, null, true).catch(() => {});
            }
        }
    },
    sessionExpiredMessage(payload) {
        if (payload && payload.code === 'auth_required') {
            return (window.i18n && i18n.t('auth_required_message'))
                || 'Please sign in to continue.';
        }
        return (window.i18n && i18n.t('session_expired_message'))
            || 'Your session has expired. Sign in again to continue.';
    },
    handleSessionExpired(payload = {}) {
        if (this.sessionExpiredDialogOpen) {
            return;
        }
        this.sessionExpiredDialogOpen = true;

        const title = (window.i18n && i18n.t('session_expired_title')) || 'Session expired';
        const message = this.sessionExpiredMessage(payload);
        const confirmText = (window.i18n && i18n.t('sign_in_again')) || 'Sign in again';
        const currentReturn = window.location.pathname + window.location.search;
        const expiredParam = payload.code === 'session_expired' ? 'expired=1&' : '';
        const loginUrl = window.baseUrl
            ? this.route('login') + '?' + expiredParam + 'return=' + encodeURIComponent(currentReturn || '/')
            : (payload.login_url || 'login');

        if (window.Swal && typeof Swal.fire === 'function') {
            const leave = () => { window.location.href = loginUrl; };
            // Signing in happens in another tab, so nothing entered on this page is lost.
            const resume = async () => {
                if (!(await this.recoverCsrf()) || !this.sessionExpiredDialogOpen) return;
                window.removeEventListener('focus', resume);
                this.sessionExpiredDialogOpen = false;
                Swal.exclusive = false;
                Swal.fire({ toast: true, position: 'top-end', icon: 'success', title: i18n.t('session_restored'), showConfirmButton: false, timer: 5000 });
            };
            window.addEventListener('focus', resume);
            Swal.fire({
                icon: 'warning',
                title,
                text: (window.i18n && i18n.t('session_expired_keep')) || message,
                confirmButtonText: confirmText,
                showCancelButton: true,
                cancelButtonText: (window.i18n && i18n.t('session_expired_leave')) || 'Leave this page',
                allowOutsideClick: false,
                allowEscapeKey: false,
                preConfirm: () => {
                    if (!window.open(loginUrl, '_blank')) leave();
                    return false;
                }
            }).then((result) => { if (result.dismiss === 'cancel') leave(); });
            // A message of the failed action must not replace this dialog.
            Swal.exclusive = true;
            return;
        }

        window.location.href = loginUrl;
    },
    blockForSessionExpired(payload = {}) {
        this.handleSessionExpired(payload);
        const error = new Error(this.sessionExpiredMessage(payload));
        error.name = 'SessionExpiredError';
        throw error;
    },
    async handleNonOk(res, payload, fallback = '') {
        if (this.isSessionExpiredPayload(payload, res.status)) {
            return this.blockForSessionExpired(payload);
        }
        const error = new Error(this.errorFromPayload(payload, fallback || res.statusText || this.genericServerError()));
        error.code = payload?.error;
        error.key = payload?.message_key;
        error.details = payload?.messages?.details;
        throw error;
    },
    refreshCsrfToken(res) {
        if (!res || !res.headers || typeof res.headers.get !== 'function') {
            return;
        }

        const token = res.headers.get('X-CSRF-HASH');
        if (token) {
            window.csrfHash = token;
        }
    },
    async readErrorMessage(res, fallback = '') {
        const payload = await this.parseResponseBody(res);
        if (this.isSessionExpiredPayload(payload, res.status)) {
            return this.blockForSessionExpired(payload);
        }
        const statusFallback = fallback || (res.status ? `HTTP ${res.status}` : '');
        return this.errorFromPayload(payload, statusFallback);
    },
    get(endpoint, params = {}) { return this.read('api/' + endpoint, params); },
    async read(endpoint, params = {}) {
        const url = new URL(this.route(endpoint));
        Object.keys(params).forEach((key) => url.searchParams.append(key, params[key]));
        await this.mutationQueue;
        const revision = this.csrfRevision;
        let res;
        try { res = await fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } }); }
        catch (error) { throw Object.assign(new Error(this.genericNetworkError()), { offline: true }); }
        if (revision === this.csrfRevision) this.refreshCsrfToken(res);
        const payload = await this.parseResponseBody(res);
        if (!res.ok) return this.handleNonOk(res, payload);
        return payload ?? {};
    },
    post(endpoint, data = {}, options = {}) { return this.request(endpoint, 'POST', data, null, false, options); },
    put(endpoint, data = {}, options = {}) { return this.request(endpoint, 'PUT', data, null, false, options); },
    delete(endpoint, data = {}, options = {}) { return this.request(endpoint, 'DELETE', data, null, false, options); },
    async recoverCsrf() {
        try {
            const response = await fetch(this.route('api/profile/details'), { headers: { 'X-Requested-With': 'XMLHttpRequest' } });
            this.refreshCsrfToken(response);
            return response.ok;
        } catch (error) { return false; /* The next request will report an unavailable connection. */ }
    },
    /**
     * Another tab may have replaced the CSRF token. The server refuses such a request before it does anything
     * and sends the current token along, so it is safe to send it once more.
     */
    async sendWithFreshToken(send) {
        const first = await send();
        return first.res.status === 403 && first.payload?.error === 'csrf_mismatch' ? send() : first;
    },
    async request(endpoint, method, data = {}, stepUpToken = null, stepUpRetried = false, options = {}) {
        const { res, payload } = await this.serializeMutation(() => this.sendWithFreshToken(async () => {
            const headers = { 'Content-Type': options.contentType || 'application/json', 'X-Requested-With': 'XMLHttpRequest' };
            if (window.csrfHash) headers['X-CSRF-TOKEN'] = window.csrfHash;
            // The step-up token lives only in memory; the session alone cannot use the grant.
            const grant = stepUpToken || this.stepUpGrant;
            if (grant) headers['X-Extplorer-Step-Up'] = grant;
            this.csrfRevision++;
            let res;
            try {
                res = await fetch(this.route('api/' + endpoint), {
                    method, headers, body: options.contentType ? data : JSON.stringify(data), signal: options.signal
                });
            } catch (error) {
                if (error.name === 'AbortError') { await this.recoverCsrf(); throw error; }
                throw new Error(this.genericNetworkError());
            }
            this.refreshCsrfToken(res);
            return { res, payload: await this.parseResponseBody(res) };
        }));
        if (!res.ok) {
            // The network queue is released before prompting: step-up itself is a mutation.
            if (!stepUpRetried && this.isStepUpRequiredPayload(payload, res.status)) {
                this.stepUpGrant = null;
                const token = await this.requestStepUp(payload.action, payload.two_factor !== false);
                if (token) {
                    this.stepUpGrant = token;
                    return this.request(endpoint, method, data, token, true, options);
                }
                const error = new Error((window.i18n && i18n.t('step_up_cancelled')) || 'Authentication was cancelled. No changes were saved.');
                // Callers do not report what the user decided.
                error.cancelled = true;
                throw error;
            }
            return this.handleNonOk(res, payload);
        }
        return payload ?? {};
    },
    async upload(endpoint, form, { signal, onProgress = () => {} } = {}) {
        const { res, payload } = await this.serializeMutation(() => this.sendWithFreshToken(() => new Promise((resolve, reject) => {
            if (signal?.aborted) { reject(new DOMException('Upload canceled', 'AbortError')); return; }
            const xhr = new XMLHttpRequest();
            const abort = () => xhr.abort();
            const cleanup = () => signal?.removeEventListener('abort', abort);
            xhr.open('POST', this.route(endpoint));
            xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            if (window.csrfHash) xhr.setRequestHeader('X-CSRF-TOKEN', window.csrfHash);
            this.csrfRevision++;
            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable) onProgress(event.loaded / event.total);
            };
            xhr.onload = () => {
                cleanup();
                const res = { status: xhr.status, ok: xhr.status >= 200 && xhr.status < 300,
                    headers: { get: (name) => xhr.getResponseHeader(name) } };
                this.refreshCsrfToken(res);
                let payload;
                try { payload = xhr.responseText ? JSON.parse(xhr.responseText) : {}; }
                catch (error) { payload = { message: xhr.responseText }; }
                resolve({ res, payload });
            };
            xhr.onerror = () => { cleanup(); reject(new Error(this.genericNetworkError())); };
            xhr.onabort = async () => { cleanup(); await this.recoverCsrf(); reject(new DOMException('Upload canceled', 'AbortError')); };
            signal?.addEventListener('abort', abort, { once: true });
            xhr.send(form);
        })));
        if (!res.ok) return this.handleNonOk(res, payload);
        return payload;
    },
    initGlobalErrorHandlers() {
        if (window.__extplorerGlobalErrorHandlers) {
            return;
        }
        window.__extplorerGlobalErrorHandlers = true;

        const showError = (message) => {
            if (window.Swal && typeof Swal.fire === 'function') {
                Swal.fire((window.i18n && i18n.t('error')) || 'Error', message || this.genericServerError(), 'error');
                return;
            }
            console.error(message || this.genericServerError());
        };

        window.addEventListener('unhandledrejection', (event) => {
            const reason = event && event.reason ? event.reason : null;
            if (reason?.name === 'SessionExpiredError' || reason?.name === 'AbortError' || reason?.cancelled) return;
            const message = this.errorFromPayload(reason, this.genericServerError());
            showError(message);
            if (event && typeof event.preventDefault === 'function') {
                event.preventDefault();
            }
        });

        window.addEventListener('error', (event) => {
            const msg = event && event.message ? event.message : this.genericServerError();
            showError(msg);
        });
    }
};

Api.initGlobalErrorHandlers();
