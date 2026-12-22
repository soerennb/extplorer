/** Messages, confirmations and prompts shared by the file manager. */
const AppDialogs = (() => {
    const i18nText = (key, fallback, params = {}) => {
        const value = i18n.t(key, params);
        return value === key ? fallback : value;
    };
    const showToast = (title, icon = 'success', timer = 2600) => {
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon,
            title,
            showConfirmButton: false,
            timer,
            timerProgressBar: true
        });
    };
    const showError = (error) => Swal.fire(i18n.t('error'), error.message, 'error');
    /**
     * Run a request for every entry and carry on after a failure.
     * Returns what worked; failures are listed by name in one message.
     */
    const forEachEntry = async (items, send) => {
        const done = [];
        const failures = [];
        for (const item of items) {
            try { done.push({ item, result: await send(item) }); }
            catch (error) {
                failures.push({ name: item.name || item.path, error });
                if (error.name === 'SessionExpiredError') break;
            }
        }
        const report = () => {
            if (items.length === 1) return showError(failures[0].error);
            const rows = failures.slice(0, 10).map(({ name, error }) => `<li><strong>${escapeHtml(name)}</strong>: ${escapeHtml(error.message)}</li>`);
            return Swal.fire({
                icon: done.length ? 'warning' : 'error',
                title: i18n.t('error'),
                html: `<div class="text-start"><p>${escapeHtml(i18n.t('partial_result', { done: done.length, total: items.length }))}</p>`
                    + `<ul class="mb-0">${rows.join('')}${failures.length > rows.length ? '<li>…</li>' : ''}</ul></div>`
            });
        };
        return { done, failed: failures.length > 0, report };
    };
    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const confirmDialog = async (title, text, confirmButtonText, danger = false) => {
        const result = await Swal.fire({
            icon: 'warning',
            title,
            text,
            showCancelButton: true,
            showCloseButton: true,
            confirmButtonText,
            cancelButtonText: i18n.t('cancel'),
            focusCancel: true,
            ...(danger ? { confirmButtonColor: '#b02a37' } : {})
        });
        return Boolean(result.isConfirmed);
    };
    /** Offer to take a change back. The bar belongs to the page, so dialogs do not remove it; Ctrl+Z uses the same offer. */
    const showUndoToast = (message, undo) => { store.undoOffer = { message, visible: true, run: undo }; };
    const runUndo = async () => {
        const offer = store.undoOffer;
        if (!offer) return;
        store.undoOffer = null;
        try {
            await offer.run();
            showToast(i18n.t('undone'));
        } catch (e) { showError(e); }
    };
    const validateEntryName = (value) => {
        const trimmed = String(value ?? '').trim();
        if (!trimmed) return i18n.t('invalid_name_required');
        if (trimmed === '.' || trimmed === '..') return i18n.t('invalid_name_special');
        if (/[\/\\\x00-\x1f]/.test(trimmed)) return i18n.t('invalid_name_chars');
        return null;
    };

    /**
     * Ask for a name. The part before the extension is selected, so typing replaces it.
     * @param submit Request to run with the name. While it fails the dialog stays open and shows why.
     * @returns The name, or what `submit` returned; null when the user cancels
     */
    const promptName = async ({ title, label, inputValue = '', confirmText = i18n.t('create'), context = '', keepExtension = true, submit = null }) => {
        let outcome;
        const options = {
            title,
            input: 'text',
            inputLabel: label,
            inputValue,
            inputAttributes: { 'aria-label': label, autocomplete: 'off' },
            showCancelButton: true,
            showCloseButton: true,
            confirmButtonText: confirmText,
            cancelButtonText: i18n.t('cancel'),
            inputValidator: (value) => validateEntryName(value),
            didOpen: () => {
                const stem = keepExtension ? inputValue.replace(/(?<=.)(\.tar\.gz|\.[^.]+)$/i, '') : inputValue;
                Swal.getInput()?.setSelectionRange(0, stem.length);
            },
            ...(submit ? {
                showLoaderOnConfirm: true,
                allowOutsideClick: () => !Swal.isLoading(),
                preConfirm: async (value) => {
                    try {
                        outcome = await submit(String(value ?? '').trim());
                        return value;
                    } catch (error) {
                        Swal.showValidationMessage(escapeHtml(error.message));
                        return false;
                    }
                }
            } : {})
        };
        if (context) {
            options.html = `<div class="small text-muted mb-2">${escapeHtml(context)}</div>`;
        }
        const result = await Swal.fire(options);
        if (!result.isConfirmed) return null;
        return submit ? outcome : String(result.value ?? '').trim();
    };
    /**
     * Ask what to do with an existing entry. `choice` is replace, keep_both or skip, and null when the user cancels.
     * Keeping both is the default because it never loses data.
     */
    const askConflict = async ({ title, text, replaceNote, keepBothText, single = false }) => {
        let all = false;
        const result = await Swal.fire({
            icon: 'warning',
            title: title || i18n.t('conflict_title'),
            text: `${text} ${replaceNote}`,
            showCloseButton: true,
            showDenyButton: hasPermission('delete'),
            showCancelButton: true,
            confirmButtonText: keepBothText || i18n.t('upload_conflict_keep_both_short'),
            denyButtonText: i18n.t('upload_conflict_replace_short'),
            denyButtonColor: '#b02a37',
            cancelButtonText: i18n.t(single ? 'cancel' : 'upload_conflict_skip_short'),
            allowOutsideClick: false,
            ...(single ? {} : { input: 'checkbox', inputValue: 0, inputPlaceholder: i18n.t('conflict_apply_all') }),
            willClose: () => { all = Boolean(Swal.getInput()?.checked); }
        });
        if (result.isConfirmed) return { choice: 'keep_both', all };
        if (result.isDenied) return { choice: 'replace', all };
        return { choice: !single && result.dismiss === 'cancel' ? 'skip' : null, all };
    };

    /**
     * Send requests that leave existing targets alone, and ask when the server reports one.
     * Returns a function that keeps an answer meant for all further conflicts.
     */
    const conflictHandler = (options = {}) => {
        let remembered = null;
        return async ({ name, path, permanent = false }, send) => {
            try {
                return await send(['replace', 'keep_both'].includes(remembered) ? remembered : 'fail');
            } catch (error) {
                if (error.code !== 'target_exists') throw error;
            }
            let choice = remembered;
            if (!choice) {
                const answer = await askConflict({
                    text: i18n.t('conflict_text', { name, path: '/' + (path || '') }),
                    replaceNote: i18n.t(permanent ? 'conflict_replace_permanent' : 'conflict_replace_trash'),
                    ...options
                });
                choice = answer.choice;
                if (answer.all) remembered = choice;
            }
            if (choice === null) return { status: 'canceled' };
            if (choice === 'skip') return { status: 'skipped' };
            return send(choice);
        };
    };
    const confirmRecursiveChange = async (title, text) => {
        const result = await Swal.fire({
            icon: 'warning',
            title,
            text,
            showCancelButton: true,
            confirmButtonText: i18n.t('confirm_recursive_apply'),
            cancelButtonText: i18n.t('cancel'),
            confirmButtonColor: '#d97706'
        });
        return Boolean(result.isConfirmed);
    };
    return { i18nText, showToast, showError, escapeHtml, forEachEntry, confirmDialog, showUndoToast, runUndo, promptName, confirmRecursiveChange, conflictHandler };
})();
