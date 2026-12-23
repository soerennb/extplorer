/** Messages, confirmations and prompts shared by the file manager. */
const AppDialogs = (() => {
    const i18nText = (key, fallback, params = {}) => {
        const value = i18n.t(key, params);
        return value === key ? fallback : value;
    };
    /** @param action Optional button of the message: `{ label, run }` */
    const showToast = async (title, icon = 'success', timer = 2600, action = null) => {
        const result = await Swal.fire({
            toast: true,
            position: 'top-end',
            icon,
            title,
            showConfirmButton: Boolean(action),
            ...(action ? { confirmButtonText: action.label } : {}),
            timer: action ? Math.max(timer, 8000) : timer,
            timerProgressBar: true
        });
        if (action && result?.isConfirmed) await action.run();
    };
    const showError = (error) => Swal.fire(i18n.t('error'), error.message, 'error');
    /** Show how far a change to several entries is. Short ones finish before the message appears. */
    const trackProgress = (total, done = 0) => {
        const show = () => { store.progress = i18n.t('progress_count', { done, total }); };
        const timer = total > 1 ? setTimeout(() => { show(); }, 600) : null;
        return {
            step: () => { done++; if (store.progress) show(); },
            end: () => { clearTimeout(timer); store.progress = ''; }
        };
    };
    /** Texts among the children stay texts, so names of files cannot become markup. */
    const element = (tag, className, ...children) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        node.append(...children);
        return node;
    };
    /**
     * Run a request for every entry and carry on after a failure.
     * Returns what worked; failures are listed by name in one message.
     */
    const forEachEntry = async (items, send) => {
        const done = [];
        const failures = [];
        const progress = trackProgress(items.length);
        for (const item of items) {
            try { done.push({ item, result: await send(item) }); }
            catch (error) {
                failures.push({ name: item.name || item.path, error });
                if (error.name === 'SessionExpiredError') break;
            }
            progress.step();
        }
        progress.end();
        const report = () => {
            if (items.length === 1) return showError(failures[0].error);
            const rows = failures.slice(0, 10).map(({ name, error }) => element('li', '', element('strong', '', name), ': ' + error.message));
            if (failures.length > rows.length) rows.push(element('li', '', '…'));
            return Swal.fire({
                icon: done.length ? 'warning' : 'error',
                title: i18n.t('error'),
                html: element('div', 'text-start', element('p', '', i18n.t('partial_result', { done: done.length, total: items.length })), element('ul', 'mb-0', ...rows))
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
    /** @param trashIds Entries of the recycle bin that the way back needs */
    const showUndoToast = (message, undo, trashIds = []) => {
        // What was replaced in a folder of someone else is in the recycle bin of its owner.
        const owner = trashIds.find((id) => id?.owner)?.owner;
        if (owner) return showToast(message + ' ' + i18n.t('replaced_in_trash_of', { name: owner }), 'success', 6000);
        store.undoOffer = { message, visible: true, run: undo, trashIds: trashIds.filter(Boolean) };
    };
    /** The entry of the recycle bin that an answer names, or whose recycle bin it is in. */
    const replacedEntry = (result) => (result.replaced_trash_owner ? { owner: result.replaced_trash_owner } : result.replaced_trash_id || null);
    /** The recycle bin no longer holds these entries (or any, without a list), so what depends on them cannot be undone. */
    const forgetUndo = (ids = null) => {
        if (store.undoOffer?.trashIds?.some((id) => !ids || ids.includes(id))) store.undoOffer = null;
    };
    const runUndo = async () => {
        const offer = store.undoOffer;
        if (!offer) return;
        store.undoOffer = null;
        try {
            const message = await offer.run();
            // False: the reason was already shown.
            if (message !== false) showToast(message || i18n.t('undone'));
        } catch (e) {
            // The change is still there, so it can still be taken back.
            store.undoOffer ??= offer;
            showError(e);
        }
    };
    /** A message with the names that entries got because theirs were taken. */
    const withNewNames = (message, names) => {
        if (!names.length) return message;
        const listed = names.slice(0, 3).join(', ') + (names.length > 3 ? ' …' : '');
        return message + ' ' + i18n.t('new_names') + ' ' + listed;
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
    const describeEntry = (label, entry) => {
        const facts = [entry.type === 'dir' ? i18n.t('conflict_folder') : formatBytes(Number(entry.size) || 0, i18n.locale), entry.mtime ? i18n.formatDate(entry.mtime, { timeStyle: 'medium' }) : ''];
        return [element('dt', 'col-4', label), element('dd', 'col-8 mb-1', facts.filter(Boolean).join(' · '))];
    };
    const askConflict = async ({ title, text, replaceNote, keepBothText, existing, incoming, position = '', single = false, mergeable = false }) => {
        let all = false;
        let merged = false;
        const content = element('div', '');
        if (position) content.append(element('p', 'small text-muted mb-1', position));
        content.append(element('p', 'mb-2', text));
        if (existing?.type && incoming) {
            const facts = element('dl', 'row small text-start mb-2', ...describeEntry(i18n.t('conflict_existing'), existing), ...describeEntry(i18n.t('conflict_new'), incoming));
            facts.dataset.testid = 'conflict-facts';
            content.append(facts);
        }
        if (mergeable) {
            const merge = element('button', 'btn btn-primary', i18n.t('conflict_merge'));
            merge.type = 'button';
            merge.dataset.testid = 'conflict-merge';
            merge.addEventListener('click', () => { merged = true; Swal.clickConfirm(); });
            content.append(element('div', 'd-grid gap-1 mb-3', merge, element('span', 'small', i18n.t('conflict_merge_hint'))));
        }
        const notes = [replaceNote, existing?.type === 'dir' ? i18n.t('conflict_replace_folder') : ''];
        content.append(element('p', 'small mb-0', notes.filter(Boolean).join(' ')));
        const result = await Swal.fire({
            icon: 'warning',
            title: title || i18n.t('conflict_title'),
            html: content,
            showCloseButton: true,
            showDenyButton: hasPermission('delete'),
            showCancelButton: true,
            confirmButtonText: keepBothText || i18n.t('upload_conflict_keep_both_short'),
            denyButtonText: i18n.t('upload_conflict_replace_short'),
            denyButtonColor: '#b02a37',
            ...(mergeable ? { customClass: { confirmButton: 'swal2-tonal' } } : {}),
            cancelButtonText: i18n.t(single ? 'cancel' : 'upload_conflict_skip_short'),
            allowOutsideClick: false,
            ...(single ? {} : { input: 'checkbox', inputValue: 0, inputPlaceholder: i18n.t('conflict_apply_all') }),
            willClose: () => { all = Boolean(Swal.getInput()?.checked); }
        });
        if (result.isConfirmed) return { choice: merged ? 'merge' : 'keep_both', all };
        if (result.isDenied) return { choice: 'replace', all };
        return { choice: !single && result.dismiss === 'cancel' ? 'skip' : null, all };
    };

    /**
     * Send requests that leave existing targets alone, and ask when the server reports one.
     * Returns a function that keeps an answer meant for all further conflicts.
     * With `merge` it can also return the status "merge" for two folders; the caller then goes through the content.
     * Folders and files keep separate answers in this case: "replace" for files must not replace whole folders.
     */
    const conflictHandler = ({ merge = false, ...options } = {}) => {
        const answers = {};
        /** @param known Details of the existing entry if an earlier request already found it */
        return async ({ name, path, permanent = false, incoming, position = '', single = options.single }, send, known = null) => {
            const kind = merge && incoming?.type === 'dir' ? 'dir' : 'file';
            const remembered = answers[kind];
            let existing = known;
            if (!known) try {
                return await send(['replace', 'keep_both'].includes(remembered) ? remembered : 'fail');
            } catch (error) {
                if (error.code !== 'target_exists') throw error;
                existing = error.details;
            }
            const mergeable = merge && incoming?.type === 'dir' && existing?.type === 'dir';
            // A file with the name of a folder cannot be merged.
            let choice = remembered === 'merge' && !mergeable ? null : remembered;
            if (!choice) {
                const answer = await askConflict({
                    text: i18n.t('conflict_text', { name, path: StorageNames.path(path) }),
                    replaceNote: i18n.t(permanent ? 'conflict_replace_permanent' : 'conflict_replace_trash'),
                    existing,
                    incoming,
                    position,
                    ...options,
                    single,
                    mergeable
                });
                choice = answer.choice;
                if (answer.all) answers[kind] = choice;
            }
            if (choice === null) return { status: 'canceled' };
            if (choice === 'skip') return { status: 'skipped' };
            if (choice === 'merge') return { status: 'merge' };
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
            confirmButtonColor: '#b45309'
        });
        return Boolean(result.isConfirmed);
    };
    /** Copy text, or show it for copying by hand if the browser refuses. */
    const copyText = async (text) => {
        let copied = false;
        try {
            await navigator.clipboard.writeText(text);
            copied = true;
        } catch (error) {
            // Without HTTPS or permission only the older way may work.
            const focused = document.activeElement;
            const area = document.createElement('textarea');
            area.value = text;
            area.readOnly = true;
            area.className = 'position-fixed opacity-0';
            (focused?.closest?.('.modal') || document.body).appendChild(area);
            area.select();
            try { copied = document.execCommand('copy'); } catch (failure) { copied = false; }
            area.remove();
            focused?.focus?.();
        }
        if (copied) {
            showToast(i18n.t('copied'), 'success', 2000);
            return true;
        }
        await Swal.fire({
            icon: 'info',
            title: i18n.t('copy_failed'),
            text: i18n.t('copy_by_hand'),
            input: 'text',
            inputValue: text,
            inputAttributes: { readonly: 'readonly', 'aria-label': i18n.t('copy_by_hand') },
            didOpen: () => Swal.getInput()?.select()
        });
        return false;
    };
    return { copyText, i18nText, showToast, showError, escapeHtml, forEachEntry, trackProgress, confirmDialog, showUndoToast, replacedEntry, forgetUndo, runUndo, withNewNames, promptName, confirmRecursiveChange, conflictHandler };
})();
