/**
 * Shared by the sections of the admin console. A section with an edit form names the form's
 * data field in `adminForm`; the form then takes part in the question about unsaved changes.
 */
const AdminShared = {
    data() {
        return { savedForm: '' };
    },
    created() {
        this.formOpener = null;
        // Said here because the page was reloaded after saving
        const saved = sessionStorage.getItem('adminSaved');
        if (saved) {
            sessionStorage.removeItem('adminSaved');
            this.toastSuccess(saved);
        }
        if (this.$options.adminForm) this.$watch(this.$options.adminForm, (form) => { if (!form) this.restoreFocus(this.formOpener); });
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
        /** Built-in roles and groups have fixed names; people read a translated one. */
        roleName(name) {
            return { admin: this.t('role_name_admin'), user: this.t('role_name_user') }[name] || name;
        },
        groupName(name) {
            return name === 'Administrators' ? this.t('group_name_administrators') : name;
        },
        /** Bytes of a PHP size such as 64M */
        parseIniSize(value) {
            const match = String(value || '').trim().match(/^(\d+(?:\.\d+)?)\s*([kmgt]?)b?$/i);
            if (!match) return 0;
            return Math.round(Number(match[1]) * 1024 ** ' kmgt'.indexOf(match[2].toLowerCase() || ' '));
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
        /** Report a failed change; a cancelled identity check is the user's own decision. */
        reportFailure(error, message) {
            if (error.cancelled) return;
            this.error = error.message;
            this.toastError(message);
        },
        /** Give the focus to this element, or to the first action of the section if it is gone. */
        restoreFocus(element = null) {
            const usable = (candidate) => candidate && document.contains(candidate) && candidate.getClientRects().length > 0 && !candidate.disabled;
            const restore = () => {
                if (document.activeElement && document.activeElement !== document.body) return;
                const target = usable(element) ? element : this.$el.querySelector?.('.btn-primary:not([disabled]), .nav-link.active');
                target?.focus();
            };
            this.$nextTick(restore);
            // Dialogs give the focus back only after their closing animation.
            setTimeout(restore, 300);
        },
        /**
         * What a change to the own account means for this page. The session goes on with the new rights if it can.
         * @param {string} savedMessage Shown after the page was loaded again
         * @returns {Promise<boolean>} Whether the page is left
         */
        async followOwnChange(response, savedMessage) {
            if (response?.own_rights_changed && !response.sign_in_again) {
                this[this.$options.adminForm] = null;
                if (!response.admin_access) await Swal.fire({
                    icon: 'info',
                    title: this.t('admin_own_access_lost_title'),
                    text: this.t('admin_own_access_lost_text'),
                    confirmButtonText: this.t('admin_back_to_file_manager', 'Back to File Manager')
                });
                // The page was built for the rights before.
                if (response.admin_access) {
                    sessionStorage.setItem('adminSaved', savedMessage);
                    window.location.reload();
                } else window.location.href = Api.route('');
                return true;
            }
            if (!response?.sign_in_again) return false;
            await Swal.fire({
                icon: 'success',
                title: this.t('admin_own_account_title', 'Saved. Please sign in again.'),
                text: this.t('admin_own_account_text', 'This change affects your own account, so all its sessions have ended.'),
                confirmButtonText: this.t('sign_in_again', 'Sign in again'),
                allowOutsideClick: false,
                allowEscapeKey: false
            });
            window.location.href = Api.route('login');
            return true;
        },
        /** Links outlive the right to create them. After taking it away, offer to end them. */
        async offerToStopLinks(response) {
            const count = response?.links_left || 0;
            if (!count) return;
            const { isConfirmed } = await Swal.fire({
                icon: 'warning',
                title: this.t('admin_links_left_title', '', { count }),
                text: this.t('admin_links_left_text'),
                showCancelButton: true,
                focusCancel: true,
                confirmButtonText: this.t('admin_links_left_stop'),
                cancelButtonText: this.t('admin_links_left_keep'),
                confirmButtonColor: '#b02a37'
            });
            if (!isConfirmed) return;
            try {
                const { stopped } = await Api.post('shares/stop-without-right', {});
                this.toastSuccess(this.t('admin_links_stopped', '', { count: stopped }));
            } catch (e) {
                this.reportFailure(e);
            }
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
            this.formOpener = document.activeElement;
            this[this.$options.adminForm] = values;
            this.savedForm = JSON.stringify(values);
            this.$nextTick(() => {
                const form = this.$el.querySelector('.admin-form');
                form?.scrollIntoView({ block: 'nearest' });
                // On a touch screen the keyboard would cover the form before anybody has read it.
                const heading = window.matchMedia('(pointer: coarse)').matches ? form?.querySelector('h2, h3, .admin-form-title') : null;
                if (heading) heading.tabIndex = -1;
                (heading || form?.querySelector('input:not([disabled]):not([type="hidden"]), select:not([disabled])'))?.focus();
            });
        },
        async closeForm() {
            if (await this.confirmDiscard()) this[this.$options.adminForm] = null;
        }
    }
};
