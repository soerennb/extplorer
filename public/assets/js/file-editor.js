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

/** The text editor dialog with a tab for every open file, including the questions about unsaved changes. */
function useFileEditor(reload) {
    const { computed, markRaw, nextTick, onMounted, reactive, ref, shallowRef } = Vue;
    const { showError, showToast } = AppDialogs;
    const newTab = (file) => reactive({
        file, session: null, loading: false, dirty: false, readOnly: false, status: '', loaded: '', revision: '',
        encoding: 'UTF-8', language: 'text', indent: '4'
    });
    const NO_TAB = newTab(null);
    const editorTabs = ref([]);
    const activeTab = shallowRef(null);
    const editorTab = computed(() => activeTab.value || NO_TAB);
    /** The dialog is on the screen. */
    const editorOpen = ref(false);
    const editorWrap = ref(false);
    let aceEditor = null;
    let editorModal = null;
    let asking = false;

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
        editorWrap.value = saved === null ? ['text', 'markdown'].includes(FileTypes.editorMode(editorTab.value.file)) : saved === '1';
        aceEditor.session.setUseWrapMode(editorWrap.value);
    };
    const toggleEditorWrap = () => {
        localStorage.setItem('extplorer_editor_wrap', editorWrap.value ? '0' : '1');
        applyEditorWrap();
        aceEditor.focus();
    };
    const indentOptions = (indent) => ({ useSoftTabs: indent !== 'tab', tabSize: Number(indent) || 4 });
    const FONT_SIZES = { min: 10, max: 32, usual: 14 };
    const savedView = () => { try { return JSON.parse(localStorage.getItem('extplorer_editor_view')) || {}; } catch { return {}; } };
    /** Size and view stay for every file; language and indentation belong to the open one. */
    const editorTools = reactive({
        view: { size: FONT_SIZES.usual, numbers: true, invisibles: false, guide: false, ...savedView() },
        sizes: FONT_SIZES, languages: FileTypes.EDITOR_LANGUAGES,
        line: 1, column: 1, selected: 0, canUndo: false, canRedo: false,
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
            editorTab.value.language = mode;
            editorTab.value.session.setMode('ace/mode/' + mode);
        },
        setIndent(indent) {
            editorTab.value.indent = indent;
            editorTab.value.session.setOptions(indentOptions(indent));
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
    /** Read the file of a tab. Text that was not saved stays, and so does the position when nothing changed. */
    const loadTab = async (tab) => {
        if (tab.loading || tab.dirty) return;
        tab.loading = true;
        try {
            const { file } = tab;
            const [res] = await Promise.all([Api.get('content', { path: file.path, encoding: 'auto' }), LazyAssets.ace()]);
            store.addToRecent(file);
            if (tab.session && (tab.dirty || res.revision === tab.revision)) return;
            const binary = res.encoding === 'binary';
            const language = binary ? 'text' : FileTypes.editorMode(file);
            const indent = detectIndent(res.content, language);
            const session = markRaw(ace.createEditSession(res.content, 'ace/mode/' + language));
            session.setOptions(indentOptions(indent));
            session.on('change', () => { tab.dirty = session.getValue() !== tab.loaded; });
            const previous = tab.session;
            // The table of bytes is no text that could be saved.
            Object.assign(tab, { session, language, indent, loaded: res.content, revision: res.revision, encoding: res.encoding, readOnly: binary || !FileTypes.isEditable(file) });
            if (tab === activeTab.value) drawTab();
            previous?.destroy();
        } catch (e) {
            if (['error_file_missing', 'error_not_found'].includes(e.key)) store.removeRecent(tab.file.path);
            throw e;
        } finally {
            tab.loading = false;
        }
    };
    /** Show the text of the active tab. Until it is there, nothing of another file may be visible. */
    const drawTab = (focus = true) => {
        const { session, file, readOnly } = editorTab.value;
        if (!aceEditor) return;
        // Hidden text loses the focus. The dialog takes it meanwhile, so that its keys keep working.
        if (!session && aceEditor.container.contains(document.activeElement)) document.getElementById('editorModal').focus();
        aceEditor.container.classList.toggle('invisible', !session);
        if (!session) return;
        translateEditorSearch(file);
        aceEditor.setSession(session);
        // Undo must not take back what was typed before the tab was left.
        session.getUndoManager().startNewGroup();
        aceEditor.setReadOnly(readOnly);
        applyEditorWrap();
        followHistory();
        followCursor();
        applyEditorAccessibility(file.name);
        aceEditor.resize(true);
        aceEditor.renderer.updateFull(true);
        if (focus) aceEditor.focus();
    };
    const revealTab = () => document.querySelector('.editor-tab-item.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const showTab = async (tab) => {
        // Otherwise a screen reader would hear about the last saving again.
        tab.status = '';
        activeTab.value = tab;
        if (editorOpen.value) drawTab();
        nextTick(revealTab);
        if (tab.session) return;
        try { await loadTab(tab); } catch (e) { removeTab(tab); showError(e); }
    };
    const removeTab = (tab) => {
        const index = editorTabs.value.indexOf(tab);
        if (index < 0) return;
        editorTabs.value.splice(index, 1);
        if (tab === activeTab.value) {
            const next = editorTabs.value[Math.min(index, editorTabs.value.length - 1)];
            activeTab.value = null;
            if (next) showTab(next);
            else if (editorOpen.value) editorModal.hide();
        }
        // The editor must not hold the text any more when it is taken apart.
        if (aceEditor && aceEditor.session === tab.session) {
            aceEditor.container.classList.add('invisible');
            aceEditor.setSession(ace.createEditSession('', 'ace/mode/text'));
        }
        tab.session?.destroy();
    };
    const findTab = (path) => editorTabs.value.find((tab) => tab.file.path === path);
    /**
     * Open files in tabs and show the first one. The others are read when their tab is shown.
     * @param {object|object[]} files
     */
    const openEditor = async (files) => {
        const wanted = [].concat(files);
        let opened = null;
        while (wanted.length > 0) {
            opened = findTab(wanted[0].path) || newTab(wanted[0]);
            // The file may have changed since its tab was opened.
            try { await loadTab(opened); break; } catch (e) { showError(e); wanted.shift(); }
        }
        if (wanted.length === 0) return;
        for (const file of wanted) if (!findTab(file.path)) editorTabs.value.push(file === wanted[0] ? opened : newTab(file));
        showTab(findTab(wanted[0].path));
        editorModal.show();
    };
    const editorFiles = useEditorFiles(() => editorTab.value.file, openEditor, () => aceEditor?.focus());
    const stepTab = (step) => {
        const tabs = editorTabs.value;
        if (tabs.length > 1) showTab(tabs[(tabs.indexOf(activeTab.value) + step + tabs.length) % tabs.length]);
    };
    /** Files with the same name are told apart by their folder. */
    const tabFolder = (tab) => (editorTabs.value.some((other) => other !== tab && other.file.name === tab.file.name)
        ? tab.file.path.split('/').at(-2) || '' : '');
    /** Ask about unsaved changes. True when the tabs may be closed. */
    const settleTabs = async (tabs) => {
        const unsaved = tabs.filter((tab) => tab.dirty);
        if (unsaved.length === 0) return true;
        if (asking) return false;
        asking = true;
        try {
            const result = await Swal.fire({
                icon: 'warning',
                title: i18n.t('editor_unsaved_title'),
                text: i18n.t('editor_unsaved_text') + ' ' + unsaved.map((tab) => tab.file.name).join(', '),
                showCancelButton: true,
                showDenyButton: true,
                showCloseButton: true,
                confirmButtonText: i18n.t(unsaved.length > 1 ? 'editor_save_all' : 'save'),
                denyButtonText: i18n.t('editor_discard'),
                denyButtonColor: '#b02a37',
                cancelButtonText: i18n.t('editor_keep_editing')
            });
            if (result.isDenied) return true;
            if (!result.isConfirmed) return false;
            for (const tab of unsaved) {
                if (await saveTab(tab) && !tab.dirty) continue;
                // This one still needs the user.
                if (tab !== activeTab.value) showTab(tab);
                return false;
            }
            showToast(i18n.t('saved'));
            return true;
        } finally { asking = false; }
    };
    const closeTab = async (tab) => {
        if (tab.dirty && tab !== activeTab.value) showTab(tab);
        if (await settleTabs([tab])) removeTab(tab);
        else aceEditor?.focus();
    };

    const applyEditorAccessibility = (fileName) => {
        if (!aceEditor || !aceEditor.textInput || typeof aceEditor.textInput.getElement !== 'function') return;
        const element = aceEditor.textInput.getElement();
        if (!element) return;
        element.setAttribute('aria-label', i18n.t('editor_content_label', { name: fileName }));
        element.setAttribute('aria-describedby', 'editorKeyboardHint');
        if (!element.id) element.id = 'aceEditorTextInput';
        if (!element.getAttribute('name')) element.setAttribute('name', 'file_content');
    };
    /** Save under the first free name next to the file. The empty revision refuses existing files. */
    const saveCopy = async (tab, content) => {
        const { file, encoding } = tab;
        const [, stem, extension] = file.name.match(/^(.+?)(\.[^.]+)?$/);
        const folder = file.path.slice(0, -file.name.length);
        for (let number = 1; ; number++) {
            const name = `${stem} (${number})${extension || ''}`;
            try {
                const result = await Api.post('save', { path: folder + name, content, encoding, revision: '' });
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
    const storeContent = async (tab, content) => {
        const { file, encoding, revision } = tab;
        try {
            return { file, result: await Api.post('save', { path: file.path, content, encoding, revision }) };
        } catch (e) {
            if (e.code === 'encoding_lacks_character') {
                const { isConfirmed } = await Swal.fire({
                    icon: 'question', title: i18n.t('editor_encoding_title'), text: i18n.t('editor_encoding_text', { encoding }),
                    showCancelButton: true, confirmButtonText: i18n.t('editor_encoding_save'), cancelButtonText: i18n.t('editor_keep_editing')
                });
                if (!isConfirmed) return null;
                tab.encoding = 'UTF-8';
                return storeContent(tab, content);
            }
            if (e.code !== 'content_changed') throw e;
            const choice = await askAboutChangedFile(file);
            if (choice === 'copy') return saveCopy(tab, content);
            return choice && { file, result: await Api.post('save', { path: file.path, content, encoding }) };
        }
    };
    const saveTab = async (tab) => {
        if (!tab.session || tab.readOnly) return false;
        const content = tab.session.getValue();
        // The same text twice in a row is not announced again.
        tab.status = '';
        try {
            const saved = await storeContent(tab, content);
            if (!saved) return false;
            // The user may have typed on while the request was running.
            Object.assign(tab, { file: saved.file, revision: saved.result.revision, loaded: content, dirty: tab.session.getValue() !== content, status: i18n.t('editor_saved') });
            // The button is off now; without this the focus would go to the next one.
            if (editorOpen.value && (document.activeElement === document.body || document.activeElement?.closest('#editorModal'))) aceEditor.focus();
            reload();
            return true;
        } catch (e) { showError(e); return false; }
    };
    const saveFile = () => saveTab(editorTab.value);
    const saveChangedFile = () => { if (editorTab.value.dirty && !editorTab.value.loading) saveFile(); };

    onMounted(() => {
        window.addEventListener('beforeunload', (event) => {
            if (editorTabs.value.some((tab) => tab.dirty)) event.preventDefault();
        });
        const element = document.getElementById('editorModal');
        editorModal = new bootstrap.Modal(element);
        element.addEventListener('show.bs.modal', () => { editorOpen.value = true; });
        // The dialog takes the focus when it is shown, so the text gets it afterwards.
        element.addEventListener('shown.bs.modal', () => {
            if (!aceEditor) createEditor();
            drawTab();
            revealTab();
        });
        element.addEventListener('keydown', (event) => {
            if (!event.altKey || event.ctrlKey || event.metaKey || !['PageUp', 'PageDown'].includes(event.key)) return;
            event.preventDefault();
            event.stopPropagation();
            stepTab(event.key === 'PageUp' ? -1 : 1);
        }, true);
        // With several files, Escape closes only the active one. Search, menus and the file list use the key first.
        const closeOne = (event) => {
            if (event.key !== 'Escape' || editorTabs.value.length < 2) return;
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) closeTab(activeTab.value);
        };
        element.querySelector('.modal-content').addEventListener('keydown', closeOne);
        // A click beside the controls gives the focus to the dialog itself, where Bootstrap would close everything.
        element.addEventListener('keydown', (event) => { if (event.target === element) closeOne(event); }, true);
        element.addEventListener('hide.bs.modal', async (event) => {
            if (!editorTabs.value.some((tab) => tab.dirty)) return;
            event.preventDefault();
            if (!await settleTabs([...editorTabs.value])) return;
            editorTabs.value.forEach((tab) => { tab.dirty = false; });
            editorModal.hide();
        });
        element.addEventListener('hidden.bs.modal', () => {
            editorOpen.value = false;
            // Ace draws nothing while it is closed. The old lines must not appear when the dialog opens again.
            aceEditor?.container.classList.add('invisible');
            activeTab.value = null;
            [...editorTabs.value].forEach(removeTab);
            editorFiles.reset();
        });
    });
    return { editorTabs, editorTab, editorOpen, editorWrap, toggleEditorWrap, editorTools, findInEditor, openEditor, editorFiles, showTab, closeTab, tabFolder, saveFile, saveChangedFile, applyEditorTheme };
}
