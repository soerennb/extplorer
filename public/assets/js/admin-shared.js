/**
 * Shared by the sections of the admin console. A section with an edit form names the form's
 * data field in `adminForm`; the form then takes part in the question about unsaved changes.
 */
const AdminShared = {
    data() {
        return { savedForm: '' };
    },
    methods: {
        t(key, fallback = '', params = {}) {
            const value = i18n.t(key, params);
            if (value !== key) return value;
            return Object.entries(params).reduce((text, [name, param]) => text.replaceAll(`{${name}}`, param), fallback || key);
        },
        permissionLabel(permission) {
            if (permission === '*') return this.t('admin_perm_all', 'All permissions (administrator)');
            const unknown = this.permissionCatalog?.length > 0 && !this.permissionCatalog.includes(permission);
            return unknown ? this.t('admin_perm_unknown', 'Unknown: {name}', { name: permission }) : this.t('admin_perm_' + permission, permission);
        },
        toast(icon, title) {
            Swal.fire({ toast: true, position: 'top-end', icon, title, showConfirmButton: false, timer: 2500, timerProgressBar: true });
        },
        toastSuccess(message) {
            this.toast('success', message);
        },
        toastError(message) {
            this.toast('error', message);
        },
        async confirmDanger(title, text, confirmText) {
            const result = await Swal.fire({
                icon: 'warning',
                title,
                text,
                showCancelButton: true,
                focusCancel: true,
                confirmButtonText: confirmText,
                cancelButtonText: this.t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            return Boolean(result.isConfirmed);
        },
        hasUnsavedChanges() {
            const form = this[this.$options.adminForm];
            return Boolean(form) && JSON.stringify(form) !== this.savedForm;
        },
        /** Ask before a changed form is lost. True when the user may leave it. */
        async confirmDiscard() {
            return !this.hasUnsavedChanges() || this.confirmDanger(
                this.t('admin_settings_discard_title', 'Discard unsaved changes?'),
                this.t('admin_discard_text', 'Your changes have not been saved yet.'),
                this.t('admin_settings_discard_confirm', 'Discard changes')
            );
        },
        /** Show the form with these values, below the list or as a sheet, and move the focus into it. */
        openForm(values) {
            this[this.$options.adminForm] = values;
            this.savedForm = JSON.stringify(values);
            this.$nextTick(() => {
                const form = this.$el.querySelector('.admin-form');
                form?.scrollIntoView({ block: 'nearest' });
                form?.querySelector('input:not([disabled]):not([type="hidden"]), select:not([disabled])')?.focus();
            });
        },
        async closeForm() {
            if (await this.confirmDiscard()) this[this.$options.adminForm] = null;
        }
    }
};
