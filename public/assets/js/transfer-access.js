/** Whether files can be sent by email, and where to set that up. */
function useTransferAccess(isAdmin) {
    const { computed, ref } = Vue;
    const transferCapability = ref(null);
    const transferCapabilityLoading = ref(true);
    const transferAvailable = computed(() => transferCapability.value?.available === true);
    const transferSettingsUrl = computed(() => {
        if (transferCapability.value?.settings_url) return transferCapability.value.settings_url;
        return isAdmin.value ? `${window.routeBaseUrl || window.baseUrl}admin#settings/email` : '';
    });

    const loadTransferCapability = async () => {
        if (!hasPermission('share')) return false;
        transferCapabilityLoading.value = true;
        try {
            transferCapability.value = await Api.get('transfer/capability');
        } catch (error) {
            transferCapability.value = {
                available: false,
                reason: 'unavailable',
                settings_url: isAdmin.value ? `${window.routeBaseUrl || window.baseUrl}admin#settings/email` : null
            };
        } finally {
            transferCapabilityLoading.value = false;
        }
        return transferAvailable.value;
    };

    const redirectToTransferSettings = async () => {
        if (transferSettingsUrl.value) {
            window.location.href = transferSettingsUrl.value;
            return false;
        }

        if (window.Swal) {
            await Swal.fire(
                i18n.t('transfer_email_unavailable'),
                i18n.t('transfer_email_admin_required'),
                'info'
            );
        }
        return false;
    };

    const ensureTransferAvailable = async () => {
        const available = await loadTransferCapability();
        return available || redirectToTransferSettings();
    };
    // Only administrators can change it, and one look is enough.
    const hintDismissed = ref(localStorage.getItem('extplorer_transfer_hint_hidden') === 'true');
    const showTransferHint = computed(() => hasPermission('share') && Boolean(transferSettingsUrl.value) && !transferCapabilityLoading.value && !transferAvailable.value && !hintDismissed.value);
    const dismissTransferHint = () => {
        hintDismissed.value = true;
        localStorage.setItem('extplorer_transfer_hint_hidden', 'true');
    };
    return { transferAvailable, transferSettingsUrl, showTransferHint, dismissTransferHint, loadTransferCapability, ensureTransferAvailable };
}
