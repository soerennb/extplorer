async function showHelpDialog(shortcutModifier) {
    const rows = [
        [i18n.t('shortcut_command_palette'), `${shortcutModifier}+K`],
        [i18n.t('shortcut_search'), '/'],
        [i18n.t('shortcut_rename'), 'F2'],
        [i18n.t('shortcut_edit'), 'E'],
        [i18n.t('shortcut_delete'), i18n.t('key_delete')],
        [i18n.t('shortcut_clipboard'), `${shortcutModifier}+C, X, V`],
        [i18n.t('shortcut_undo'), `${shortcutModifier}+Z`],
        [i18n.t('up'), `${i18n.t('key_alt')}+↑`],
        [i18n.t('shortcut_select_all'), `${shortcutModifier}+A`],
        [i18n.t('shortcut_select'), i18n.t('key_space')],
        [i18n.t('shortcut_select_range'), `${i18n.t('key_shift')}+↑ ↓ ← →`],
        [i18n.t('shortcut_menu'), `${i18n.t('key_shift')}+F10`],
        [i18n.t('shortcut_open'), i18n.t('key_enter')],
        [i18n.t('shortcut_escape'), i18n.t('key_escape')],
        [i18n.t('shortcut_save'), `${shortcutModifier}+S`],
        [i18n.t('shortcut_help'), '?']
    ];
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const touchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const quickStart = [
        ...(touchOnly ? [[i18n.t('help_quick_touch_title'), i18n.t('help_quick_touch_desc')]] : []),
        [i18n.t('help_quick_upload_title'), i18n.t('help_quick_upload_desc')],
        [i18n.t('help_quick_share_title'), i18n.t('help_quick_share_desc')],
        [i18n.t('help_quick_trash_title'), i18n.t('help_quick_trash_desc')],
        [i18n.t('help_quick_shortcuts_title'), i18n.t('help_quick_shortcuts_desc', { modifier: shortcutModifier })]
    ];
    const concepts = [
        i18n.t('help_concept_permissions'),
        i18n.t('help_concept_share'),
        i18n.t('help_concept_webdav'),
        i18n.t('help_concept_trash'),
        i18n.t('help_concept_versions'),
        i18n.t('help_concept_archives'),
        i18n.t('help_concept_colors'),
        i18n.t('search_wildcard_hint')
    ];
    const content = el('div', 'text-start small');
    content.append(el('h3', 'h6 mb-2', i18n.t('help_quick_start', 'Quick start')));
    const quickList = el('ol', 'ps-3 mb-3');
    quickStart.forEach(([title, desc]) => {
        const item = el('li', 'mb-2');
        item.append(el('strong', '', title), el('br'), el('span', 'text-muted', desc));
        quickList.append(item);
    });
    content.append(quickList, el('h3', 'h6 mb-2', i18n.t('help_concepts_title', 'Good to know')));
    const conceptList = el('ul', 'ps-3 mb-3');
    concepts.forEach((line) => conceptList.append(el('li', '', line)));
    content.append(
        conceptList,
        el('h3', 'h6 mb-2', i18n.t('keyboard_shortcuts')),
        el('p', 'small text-muted mb-2', i18n.t('help_shortcuts_desc'))
    );
    const table = el('table', 'table table-sm small mb-3');
    const tbody = el('tbody');
    rows.forEach(([label, key]) => {
        const row = el('tr');
        const keyCell = el('td', 'text-end');
        keyCell.append(el('kbd', '', key));
        row.append(el('td', 'text-start', label), keyCell);
        tbody.append(row);
    });
    table.append(tbody);
    const singleKeys = el('div', 'form-check mb-3');
    const singleKeysBox = el('input', 'form-check-input');
    Object.assign(singleKeysBox, { type: 'checkbox', id: 'helpSingleKeys', checked: store.singleKeys });
    singleKeysBox.addEventListener('change', () => store.setSingleKeys(singleKeysBox.checked));
    const singleKeysLabel = el('label', 'form-check-label', i18n.t('single_keys_enabled'));
    singleKeysLabel.htmlFor = singleKeysBox.id;
    singleKeys.append(singleKeysBox, singleKeysLabel);
    const docs = el('a', '', i18n.t('open_documentation'));
    docs.href = 'https://github.com/soerennb/extplorer/blob/main/docs/user-guide.md';
    docs.target = '_blank';
    docs.rel = 'noopener noreferrer';
    const docsLine = el('p', 'small mb-0');
    docsLine.append(docs, ` · eXtplorer ${window.appVersion || ''}`);
    content.append(table, singleKeys, docsLine);
    const search = el('input', 'form-control form-control-sm mt-2 mb-3');
    Object.assign(search, { type: 'search', placeholder: i18n.t('help_search') });
    search.setAttribute('aria-label', i18n.t('help_search'));
    const none = el('p', 'text-muted', i18n.t('help_no_match'));
    none.setAttribute('role', 'status');
    none.hidden = true;
    const entries = [...content.querySelectorAll('li, tr')];
    const others = [...content.children].filter((node) => !node.matches('ol, ul, table'));
    search.addEventListener('input', () => {
        const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
        for (const entry of entries) entry.hidden = !words.every((word) => entry.textContent.toLowerCase().includes(word));
        // Headings and notes without their list would only be in the way.
        for (const node of others) node.hidden = words.length > 0;
        none.hidden = entries.some((entry) => !entry.hidden);
    });
    content.prepend(search, none);
    await Swal.fire({
        title: i18n.t('help_title') || i18n.t('keyboard_shortcuts'),
        showCloseButton: true,
        html: content,
        confirmButtonText: i18n.t('close')
    });
}
