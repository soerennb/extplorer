/** The text editor dialog, including the question about unsaved changes. */
function useFileEditor(reload) {
    const { onMounted, ref } = Vue;
    const { showError, showToast } = AppDialogs;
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
    let editorRevision = '';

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
            editorRevision = res.revision;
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
                aceEditor.resize();
                aceEditor.focus();
            };
            // The dialog takes the focus when it is shown, so the text gets it afterwards.
            document.getElementById('editorModal').addEventListener('shown.bs.modal', setContent, { once: true });
        } catch(e) { editorLoading.value = false; showError(e); }
    };

    const applyEditorAccessibility = (fileName) => {
        if (!aceEditor || !aceEditor.textInput || typeof aceEditor.textInput.getElement !== 'function') return;
        const element = aceEditor.textInput.getElement();
        if (!element) return;
        element.setAttribute('aria-label', i18n.t('editor_content_label', { name: fileName || editorFile.value?.name || '' }));
        element.setAttribute('aria-describedby', 'editorKeyboardHint');
        if (!element.id) element.id = 'aceEditorTextInput';
        if (!element.getAttribute('name')) element.setAttribute('name', 'file_content');
    };
    /** Save under the first free name next to the file. The empty revision refuses existing files. */
    const saveCopy = async (file, content) => {
        const [, stem, extension] = file.name.match(/^(.+?)(\.[^.]+)?$/);
        const folder = file.path.slice(0, -file.name.length);
        for (let number = 1; ; number++) {
            const name = `${stem} (${number})${extension || ''}`;
            try {
                const result = await Api.post('save', { path: folder + name, content, revision: '' });
                return { file: { ...file, name, path: folder + name }, result };
            } catch (e) { if (e.code !== 'content_changed' || number >= 99) throw e; }
        }
    };
    /** @returns {Promise<'copy'|'overwrite'|null>} */
    const askAboutChangedFile = async (file) => {
        const answer = await Swal.fire({
            icon: 'warning',
            title: i18n.t('editor_conflict_title'),
            text: i18n.t('editor_conflict_text', { name: file.name })
                + (FileTypes.supports(file, 'versions') ? ' ' + i18n.t('editor_conflict_versions') : ''),
            showCancelButton: true,
            showDenyButton: true,
            showCloseButton: true,
            confirmButtonText: i18n.t('editor_conflict_copy'),
            denyButtonText: i18n.t('editor_conflict_overwrite'),
            denyButtonColor: '#b02a37',
            cancelButtonText: i18n.t('editor_keep_editing')
        });
        return answer.isConfirmed ? 'copy' : (answer.isDenied ? 'overwrite' : null);
    };
    const storeContent = async (file, content) => {
        try {
            return { file, result: await Api.post('save', { path: file.path, content, revision: editorRevision }) };
        } catch (e) {
            if (e.code !== 'content_changed') throw e;
            const choice = await askAboutChangedFile(file);
            if (choice === 'copy') return saveCopy(file, content);
            return choice && { file, result: await Api.post('save', { path: file.path, content }) };
        }
    };
    const saveFile = async () => {
        if (!editorFile.value || !aceEditor || editorReadOnly.value) return false;
        const content = aceEditor.getValue();
        // The same text twice in a row is not announced again.
        editorSaveStatus.value = '';
        try {
            const saved = await storeContent(editorFile.value, content);
            if (!saved) return false;
            editorFile.value = saved.file;
            editorRevision = saved.result.revision;
            // The user may have typed on while the request was running.
            editorLoadedValue = content;
            editorDirty.value = aceEditor.getValue() !== content;
            editorSaveStatus.value = i18n.t('editor_saved');
            reload();
            return true;
        } catch (e) { editorSaveStatus.value = ''; showError(e); return false; }
    };
    const saveChangedFile = () => { if (editorDirty.value && !editorLoading.value) saveFile(); };

    onMounted(() => {
        window.addEventListener('beforeunload', (event) => {
            if (editorDirty.value) event.preventDefault();
        });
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
                showDenyButton: true,
                showCloseButton: true,
                confirmButtonText: i18n.t('save'),
                denyButtonText: i18n.t('editor_discard'),
                denyButtonColor: '#b02a37',
                cancelButtonText: i18n.t('editor_keep_editing')
            });
            const saved = result.isConfirmed && await saveFile();
            if (saved) showToast(i18n.t('saved'));
            if (saved || result.isDenied) {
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
