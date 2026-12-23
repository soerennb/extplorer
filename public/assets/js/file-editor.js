/**
 * How the lines of a text are indented, so that typing goes on in the same way.
 * @returns {'2'|'4'|'8'|'tab'}
 */
function detectIndent(text, mode = 'text') {
    const lines = text.split('\n', 2000);
    const tabs = lines.filter((line) => /^\t+\S/.test(line)).length;
    // " * " continues a comment and says nothing about the step.
    const widths = lines.map((line) => /^( {2,})[^\s*]/.exec(line)?.[1].length).filter(Boolean);
    if (tabs > widths.length || (tabs + widths.length === 0 && ['makefile', 'golang'].includes(mode))) return 'tab';
    if (widths.length === 0) return '4';
    if (widths.filter((width) => width % 4 === 2).length > widths.length / 10) return '2';
    return widths.every((width) => width % 8 === 0) ? '8' : '4';
}

/** The text editor dialog, including the question about unsaved changes. */
function useFileEditor(reload) {
    const { onMounted, reactive, ref } = Vue;
    const { showError, showToast } = AppDialogs;
    const editorFile = ref(null);
    const editorLoading = ref(false);
    const editorDirty = ref(false);
    const editorReadOnly = ref(false);
    const editorSaveStatus = ref('');
    const editorWrap = ref(false);
    let aceEditor = null;
    let editorModal = null;
    let editorAllowClose = false;
    let editorSuppressChange = false;
    let editorLoadedValue = '';
    let editorRevision = '';

    const applyEditorTheme = () => {
        const dark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
        if (aceEditor) {
            aceEditor.setTheme(dark ? 'ace/theme/monokai' : 'ace/theme/chrome');
            aceEditor.container.classList.toggle('editor-dark', dark);
        }
    };
    /** Long lines of prose break, lines of code do not, unless the user chose otherwise. */
    const applyEditorWrap = () => {
        const saved = localStorage.getItem('extplorer_editor_wrap');
        editorWrap.value = saved === null ? ['text', 'markdown'].includes(FileTypes.editorMode(editorFile.value)) : saved === '1';
        aceEditor.session.setUseWrapMode(editorWrap.value);
    };
    const toggleEditorWrap = () => {
        localStorage.setItem('extplorer_editor_wrap', editorWrap.value ? '0' : '1');
        applyEditorWrap();
        aceEditor.focus();
    };
    const FONT_SIZES = { min: 10, max: 32, usual: 14 };
    const savedView = () => { try { return JSON.parse(localStorage.getItem('extplorer_editor_view')) || {}; } catch { return {}; } };
    /** Size and view stay for every file; language and indentation belong to the open one. */
    const editorTools = reactive({
        view: { size: FONT_SIZES.usual, numbers: true, invisibles: false, guide: false, ...savedView() },
        sizes: FONT_SIZES, languages: FileTypes.EDITOR_LANGUAGES,
        language: 'text', indent: '4', encoding: 'UTF-8', line: 1, column: 1, selected: 0, canUndo: false, canRedo: false,
        applyView() {
            const { size, numbers, invisibles, guide } = editorTools.view;
            aceEditor.setOptions({ fontSize: size, showGutter: numbers, showInvisibles: invisibles, showPrintMargin: guide, printMarginColumn: 80 });
        },
        changeView(name, value) {
            editorTools.view[name] = value;
            localStorage.setItem('extplorer_editor_view', JSON.stringify(editorTools.view));
            editorTools.applyView();
        },
        zoom(step) {
            const size = step ? editorTools.view.size + step : FONT_SIZES.usual;
            editorTools.changeView('size', Math.min(FONT_SIZES.max, Math.max(FONT_SIZES.min, size)));
        },
        setLanguage(mode) {
            editorTools.language = mode;
            aceEditor.session.setMode('ace/mode/' + mode);
        },
        setIndent(indent) {
            editorTools.indent = indent;
            aceEditor.session.setOptions({ useSoftTabs: indent !== 'tab', tabSize: Number(indent) || 4 });
        },
        undo() { aceEditor.undo(); aceEditor.focus(); },
        redo() { aceEditor.redo(); aceEditor.focus(); },
        async askLine() {
            const last = aceEditor.session.getLength();
            const { value, isConfirmed } = await Swal.fire({
                title: i18n.t('editor_goto'), input: 'number', inputValue: editorTools.line, returnFocus: false,
                inputLabel: i18n.t('editor_goto_label', { last }), inputAttributes: { min: 1, max: last, step: 1 },
                inputValidator: (line) => (Number(line) >= 1 && Number(line) <= last ? null : i18n.t('editor_goto_label', { last })),
                showCancelButton: true, confirmButtonText: i18n.t('editor_goto_go'), cancelButtonText: i18n.t('cancel')
            });
            if (isConfirmed) aceEditor.gotoLine(Number(value), 0, false);
            aceEditor.focus();
        }
    });
    const followCursor = () => {
        const { row, column } = aceEditor.getCursorPosition();
        Object.assign(editorTools, { line: row + 1, column: column + 1, selected: aceEditor.getSelectedText().length });
    };
    const followHistory = () => {
        const history = aceEditor.session.getUndoManager();
        Object.assign(editorTools, { canUndo: history.canUndo(), canRedo: history.canRedo() });
    };
    const createEditor = () => {
        aceEditor = ace.edit('aceEditor');
        applyEditorTheme();
        aceEditor.renderer.setPadding(16);
        aceEditor.renderer.setScrollMargin(12, 12, 0, 16);
        editorTools.applyView();
        // These need parts of Ace that are not shipped.
        for (const name of ['showSettingsMenu', 'openCommandPalette', 'openCommandPallete']) aceEditor.commands.removeCommand(name);
        aceEditor.commands.addCommand({ name: 'gotoline', bindKey: { win: 'Ctrl-L', mac: 'Command-L' }, exec: editorTools.askLine, readOnly: true });
        aceEditor.session.on('change', () => { if (!editorSuppressChange) editorDirty.value = aceEditor.getValue() !== editorLoadedValue; });
        aceEditor.on('changeSelection', followCursor);
        aceEditor.on('input', followHistory);
    };
    const findInEditor = () => aceEditor?.execCommand('find');
    /** The search bar of the editor in the language of the interface */
    const translateEditorSearch = (file) => ace.config.setMessages({
        'text-input.aria-label': i18n.t('editor_row', { name: file.name, row: '$0' }),
        'search-box.find.placeholder': i18n.t('editor_find'), 'search-box.find-all.text': i18n.t('editor_find_all'),
        'search-box.replace.placeholder': i18n.t('editor_replace'), 'search-box.replace-next.text': i18n.t('editor_replace_one'),
        'search-box.replace-all.text': i18n.t('editor_replace_all'), 'search-box.toggle-replace.title': i18n.t('editor_replace'),
        'search-box.toggle-regexp.title': i18n.t('editor_find_pattern'), 'search-box.toggle-case.title': i18n.t('editor_find_case'),
        'search-box.toggle-whole-word.title': i18n.t('editor_find_word'), 'search-box.toggle-in-selection.title': i18n.t('editor_find_selection'),
        'search-box.search-counter': '$0 / $1'
    });
    const openEditor = async (file) => {
        try {
            editorLoading.value = true;
            editorDirty.value = false;
            editorAllowClose = false;
            editorSaveStatus.value = '';
            const [res] = await Promise.all([Api.get('content', { path: file.path, encoding: 'auto' }), LazyAssets.ace()]);
            store.addToRecent(file);
            editorFile.value = file;
            editorRevision = res.revision;
            editorTools.encoding = res.encoding;
            // The table of bytes is no text that could be saved.
            editorReadOnly.value = res.encoding === 'binary' || !FileTypes.isEditable(file);
            editorModal.show();
            const setContent = () => {
                if (!aceEditor) return;
                translateEditorSearch(file);
                editorSuppressChange = true;
                editorLoadedValue = res.content;
                aceEditor.setValue(res.content, -1);
                // Otherwise undoing would empty the file.
                aceEditor.session.getUndoManager().reset();
                followHistory();
                followCursor();
                editorTools.setLanguage(res.encoding === 'binary' ? 'text' : FileTypes.editorMode(file));
                editorTools.setIndent(detectIndent(res.content, editorTools.language));
                applyEditorWrap();
                aceEditor.setReadOnly(editorReadOnly.value);
                editorSuppressChange = false;
                editorDirty.value = false;
                editorLoading.value = false;
                applyEditorAccessibility(res.name || file.name);
                aceEditor.resize(true);
                aceEditor.renderer.updateFull(true);
                aceEditor.container.classList.remove('invisible');
                aceEditor.focus();
            };
            // The dialog takes the focus when it is shown, so the text gets it afterwards.
            document.getElementById('editorModal').addEventListener('shown.bs.modal', setContent, { once: true });
        } catch(e) {
            editorLoading.value = false;
            if (['error_file_missing', 'error_not_found'].includes(e.key)) store.removeRecent(file.path);
            showError(e);
        }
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
                const result = await Api.post('save', { path: folder + name, content, encoding: editorTools.encoding, revision: '' });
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
        const encoding = editorTools.encoding;
        try {
            return { file, result: await Api.post('save', { path: file.path, content, encoding, revision: editorRevision }) };
        } catch (e) {
            if (e.code === 'encoding_lacks_character') {
                const { isConfirmed } = await Swal.fire({
                    icon: 'question', title: i18n.t('editor_encoding_title'), text: i18n.t('editor_encoding_text', { encoding }),
                    showCancelButton: true, confirmButtonText: i18n.t('editor_encoding_save'), cancelButtonText: i18n.t('editor_keep_editing')
                });
                if (!isConfirmed) return null;
                editorTools.encoding = 'UTF-8';
                return storeContent(file, content);
            }
            if (e.code !== 'content_changed') throw e;
            const choice = await askAboutChangedFile(file);
            if (choice === 'copy') return saveCopy(file, content);
            return choice && { file, result: await Api.post('save', { path: file.path, content, encoding }) };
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
            // The button is off now; without this the focus would go to the next one.
            if (document.activeElement === document.body || document.activeElement?.closest('#editorModal')) aceEditor.focus();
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
                createEditor();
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
            // The next file must not open with this text. Ace draws nothing while it is closed, so the old lines are hidden, too.
            if (aceEditor) {
                aceEditor.container.classList.add('invisible');
                editorSuppressChange = true;
                aceEditor.session.setValue('');
                editorSuppressChange = false;
                editorTools.setLanguage('text');
            }
            Object.assign(editorTools, { encoding: 'UTF-8', line: 1, column: 1, selected: 0, canUndo: false, canRedo: false });
        });
    });
    return { editorFile, editorLoading, editorDirty, editorReadOnly, editorSaveStatus, editorWrap, toggleEditorWrap, editorTools, findInEditor, openEditor, saveFile, saveChangedFile, applyEditorTheme };
}
