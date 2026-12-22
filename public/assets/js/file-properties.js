function useFileProperties(reload) {
    const { computed, onMounted, ref } = Vue;
    const { confirmDialog, showError, showToast } = AppDialogs;
    const propFile = ref(null);
    let propModal = null;
    onMounted(() => { propModal = new bootstrap.Modal(document.getElementById('propModal')); });

    const propertiesTargetSummary = computed(() => {
        if (!propFile.value) return '';
        if (propFile.value.isBulk) {
            const count = Array.isArray(propFile.value.paths) ? propFile.value.paths.length : 0;
            return i18n.t('target_selected_items', { count });
        }
        return StorageNames.path(propFile.value.path);
    });

    const showProperties = () => {
        if (!store.selectedItems.length) return;
        if (store.selectedItems.length === 1) { const [item] = store.selectedItems; propFile.value = { ...item, size: item.type === 'dir' ? null : item.size, isBulk: false }; }
        else {
            const files = store.selectedItems.filter((item) => item.type !== 'dir');
            propFile.value = { name: i18n.t('target_selected_items', { count: store.selectedItems.length }), path: store.cwd,
                size: files.length ? files.reduce((sum, file) => sum + (Number(file.size) || 0), 0) : null, withoutFolders: files.length < store.selectedItems.length, mime: 'multiple', owner: '', group: '', isBulk: true, paths: store.selectedItems.map(f => f.path) };
        }
        propFile.value.recursive = false;
        propModal.show();
    };

    const saveChown = async () => {
        if (!propFile.value) return;
        const owner = String(propFile.value.owner || '').trim();
        const group = String(propFile.value.group || '').trim();
        if ((!owner && !group) || /\s/.test(owner) || /\s/.test(group)) {
            Swal.fire(i18n.t('error'), i18n.t('invalid_owner_group'), 'error');
            return;
        }
        const data = { user: owner, group: group, recursive: propFile.value.recursive };
        if (propFile.value.isBulk) data.paths = propFile.value.paths; else data.path = propFile.value.path;
        const confirmed = await confirmDialog(
            i18n.t('confirm_chown_title'),
            i18n.t('confirm_chown_text', {
                target: propertiesTargetSummary.value,
                owner: data.user || '-',
                group: data.group || '-'
            }),
            i18n.t('confirm_chown_button')
        );
        if (!confirmed) return;
        try {
            await Api.post('chown', data); reload(); showToast(i18n.t('saved'));
        } catch (e) { showError(e); }
    };

    const calcDirSize = async () => {
        if (!propFile.value || propFile.value.type !== 'dir') return;
        try { const res = await Api.get('dirsize', { path: propFile.value.path }); propFile.value.size = res.size; }
        catch (e) { showError(e); }
    };

    return { propFile, propertiesTargetSummary, showProperties, saveChown, calcDirSize };
}
