/** The text editor dialog, including the question about unsaved changes. */
function useFileEditor(reload) {
    const { onMounted, ref } = Vue;
    const { showError } = AppDialogs;
    const editorFile = ref(null);
    const editorLoading = ref(false);
    const editorDirty = ref(false);
    const editorReadOnly = ref(false);
    const editorSaveStatus = ref('');
    let aceEditor = null;
    let editorModal = null;
    let editorAllowClose = false;
    let editorSuppressChange = false;
    let editorLoadedValue = '';

    const applyEditorTheme = () => {
        const dark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
        if (aceEditor) aceEditor.setTheme(dark ? 'ace/theme/monokai' : 'ace/theme/chrome');
    };
    const openEditor = async (file) => {
        try {
            editorLoading.value = true;
            editorDirty.value = false;
            editorAllowClose = false;
            editorSaveStatus.value = '';
            const [res] = await Promise.all([Api.get('content', { path: file.path }), LazyAssets.ace()]);
            store.addToRecent(file);
            editorFile.value = file;
            editorReadOnly.value = !FileTypes.isEditable(file);
            editorModal.show();
            const setContent = () => {
                if (!aceEditor) return;
                editorSuppressChange = true;
                editorLoadedValue = res.content;
                aceEditor.setValue(res.content, -1);
                aceEditor.session.setMode("ace/mode/" + FileTypes.editorMode(file));
                aceEditor.setReadOnly(editorReadOnly.value);
                editorSuppressChange = false;
                editorDirty.value = false;
                editorLoading.value = false;
                applyEditorAccessibility(res.name || file.name);
                if (editorModal && editorModal._element) aceEditor.resize();
            };
            if (aceEditor) setContent();
            else document.getElementById('editorModal').addEventListener('shown.bs.modal', setContent, { once: true });
        } catch(e) { editorLoading.value = false; showError(e); }
    };

    const applyEditorAccessibility = (fileName) => {
        if (!aceEditor || !aceEditor.textInput || typeof aceEditor.textInput.getElement !== 'function') return;
        const element = aceEditor.textInput.getElement();
        if (!element) return;
        element.setAttribute('aria-label', i18n.t('editor_content_label', { name: fileName || editorFile.value?.name || '' }));
        if (!element.id) element.id = 'aceEditorTextInput';
        if (!element.getAttribute('name')) element.setAttribute('name', 'file_content');
    };
    const saveFile = async () => {
        if (!editorFile.value || !aceEditor || editorReadOnly.value) return;
        try {
            await Api.post('save', { path: editorFile.value.path, content: aceEditor.getValue() });
            editorLoadedValue = aceEditor.getValue();
            editorDirty.value = false;
            editorAllowClose = true;
            editorSaveStatus.value = i18n.t('saved');
            editorModal.hide();
            Swal.fire(i18n.t('saved'), '', 'success');
            reload();
        } catch(e) { editorSaveStatus.value = e.message || i18n.t('error'); showError(e); }
    };
    const saveChangedFile = () => { if (editorDirty.value && !editorLoading.value) saveFile(); };

    onMounted(() => {
        editorModal = new bootstrap.Modal(document.getElementById('editorModal'));
        const editorModalEl = document.getElementById('editorModal');
        editorModalEl.addEventListener('shown.bs.modal', () => {
            if (!aceEditor) {
                aceEditor = ace.edit("aceEditor");
                applyEditorTheme();
                if (store.isMobile) aceEditor.setFontSize(14);
                aceEditor.session.on('change', () => { if (!editorSuppressChange) editorDirty.value = aceEditor.getValue() !== editorLoadedValue; });
                applyEditorAccessibility(editorFile.value?.name);
            }
            aceEditor.resize();
        });
        editorModalEl.addEventListener('hide.bs.modal', async (event) => {
            if (!editorDirty.value || editorAllowClose) return;
            event.preventDefault();
            const result = await Swal.fire({
                icon: 'warning',
                title: i18n.t('editor_unsaved_title'),
                text: i18n.t('editor_unsaved_text'),
                showCancelButton: true,
                showCloseButton: true,
                confirmButtonText: i18n.t('editor_discard'),
                cancelButtonText: i18n.t('editor_keep_editing'),
                focusCancel: true
            });
            if (result.isConfirmed) {
                editorAllowClose = true;
                editorDirty.value = false;
                editorModal.hide();
            }
        });
        editorModalEl.addEventListener('hidden.bs.modal', () => {
            editorAllowClose = false;
            editorDirty.value = false;
            editorLoading.value = false;
            editorFile.value = null;
            editorSaveStatus.value = '';
        });
    });
    return { editorFile, editorLoading, editorDirty, editorReadOnly, editorSaveStatus, openEditor, saveFile, saveChangedFile, applyEditorTheme };
}
