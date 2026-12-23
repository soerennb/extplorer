function useProfileWebDav(t, copyText, notices) {
    const { ref } = Vue;
    const webDavCredentials = ref([]);

    const webDavLabel = ref('');

    const webDavSecret = ref('');

    const webDavLoading = ref(false);

    const webDavMessage = notices.create();

    const loadWebDavCredentials = async () => {
        webDavLoading.value = true;
        try {
            const response = await Api.get('profile/webdav-credentials');
            webDavCredentials.value = response.items || [];
        } catch (e) {
            webDavMessage.type = 'error';
            webDavMessage.text = e.message || (t('webdav_load_failed') || 'Failed to load WebDAV credentials.');
        } finally {
            webDavLoading.value = false;
        }
    };

    const createWebDavCredential = async () => {
        if (!webDavLabel.value.trim()) return;
        webDavLoading.value = true;
        notices.clear();
        webDavSecret.value = '';
        try {
            const response = await Api.post('profile/webdav-credentials', { label: webDavLabel.value.trim() });
            webDavSecret.value = response.secret || '';
            webDavLabel.value = '';
            Vue.nextTick(() => {
                const secret = document.getElementById('profile-webdav-secret');
                secret?.scrollIntoView({ block: 'center' });
                secret?.focus();
            });
            await loadWebDavCredentials();
        } catch (e) {
            if (e.cancelled) return;
            webDavMessage.type = 'error';
            webDavMessage.text = e.message || (t('webdav_create_failed') || 'Failed to create WebDAV credential.');
        } finally {
            webDavLoading.value = false;
        }
    };

    const deleteWebDavCredential = async ({ id, label }) => {
        const { isConfirmed } = await Swal.fire({
            icon: 'warning', title: t('webdav_revoke_title'), text: i18n.t('webdav_revoke_text', { name: label }),
            showCancelButton: true, confirmButtonText: t('revoke'), cancelButtonText: t('cancel')
        });
        if (!isConfirmed) return;
        webDavLoading.value = true;
        notices.clear();
        try {
            await Api.delete('profile/webdav-credentials/' + encodeURIComponent(id));
            webDavSecret.value = '';
            await loadWebDavCredentials();
            webDavMessage.type = 'success';
            webDavMessage.text = i18n.t('webdav_revoked', { name: label });
        } catch (e) {
            if (e.cancelled) return;
            webDavMessage.type = 'error';
            webDavMessage.text = e.message || (t('webdav_delete_failed') || 'Failed to revoke WebDAV credential.');
        } finally {
            webDavLoading.value = false;
        }
    };

    const copyWebDavSecret = () => copyText(webDavSecret.value, t('copy_code_success') || 'Password copied');

    const formatCredentialDate = (timestamp) => i18n.formatDate(Number(timestamp));
    return { webDavCredentials, webDavLabel, webDavSecret, webDavLoading, webDavMessage, loadWebDavCredentials, createWebDavCredential, deleteWebDavCredential, copyWebDavSecret, formatCredentialDate };
}
