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
    const showUndoToast = (message, undo) => {
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: message,
            showConfirmButton: true,
            confirmButtonText: i18n.t('undo'),
            timer: 6000,
            timerProgressBar: true
        }).then(async (result) => {
            if (!result.isConfirmed || typeof undo !== 'function') return;
            try { await undo(); }
            catch (e) { showError(e); }
        });
    };
    const validateEntryName = (value) => {
        const trimmed = String(value ?? '').trim();
        if (!trimmed) return i18n.t('invalid_name_required');
        if (trimmed === '.' || trimmed === '..') return i18n.t('invalid_name_special');
        if (/[\/\\\x00-\x1f]/.test(trimmed)) return i18n.t('invalid_name_chars');
        return null;
    };

    const promptName = async ({ title, label, inputValue = '', confirmText = i18n.t('create'), context = '' }) => {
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
            inputValidator: (value) => validateEntryName(value)
        };
        if (context) {
            options.html = `<div class="small text-muted mb-2">${escapeHtml(context)}</div>`;
        }
        const result = await Swal.fire(options);
        return result.isConfirmed ? String(result.value ?? '').trim() : null;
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
    return { i18nText, showToast, showError, escapeHtml, confirmDialog, showUndoToast, promptName, confirmRecursiveChange };
})();
