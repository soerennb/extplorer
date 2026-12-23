/** Whether files can be sent by email, and where to set that up. */
function useTransferAccess(isAdmin) {
    const { computed, ref } = Vue;
    const transferCapability = ref(null);
    const transferAvailable = computed(() => transferCapability.value?.available === true);
    /** Without email nothing new can be sent, but what was sent can still be ended. */
    const transferHistoryOnly = computed(() => transferCapability.value?.available === false && transferCapability.value.has_history === true);
    /** Who may set up email sees where the feature waits, instead of nothing at all. */
    const transferSetupUrl = computed(() => (transferCapability.value?.available === false && transferCapability.value.reason !== 'unavailable'
        && (window.userPermissions || []).some((name) => name === '*' || name === 'admin_settings') ? transferSettingsUrl.value : ''));
    const transferSettingsUrl = computed(() => {
        if (transferCapability.value?.settings_url) return transferCapability.value.settings_url;
        return isAdmin.value ? `${window.routeBaseUrl || window.baseUrl}admin#settings/email` : '';
    });

    const loadTransferCapability = async () => {
        if (!hasPermission('share')) return false;
        try {
            transferCapability.value = await Api.get('transfer/capability');
        } catch (error) {
            transferCapability.value = {
                available: false,
                reason: 'unavailable',
                settings_url: isAdmin.value ? `${window.routeBaseUrl || window.baseUrl}admin#settings/email` : null
            };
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
    return { transferAvailable, transferSetupUrl, transferHistoryOnly, loadTransferCapability, ensureTransferAvailable };
}
