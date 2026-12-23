const { createApp, computed, onMounted, ref, watch, nextTick } = Vue;

const app = createApp({
    render: appTemplateRender,
    components: {
        FileTree
    },
    setup() {
        const userProfile = ref(null);
        const shareModal = ref(null);
        const uploadModal = ref(null);
        const fileHistoryModal = ref(null);
        const transferModal = ref(null);
        const mobileBreadcrumbOpen = ref(false);
        const detailsPaneOpen = ref(localStorage.getItem('extplorer_details_pane') === 'true' && window.innerWidth >= 992);
        const theme = ref(localStorage.getItem('extplorer_theme') || 'auto');
        const mobileActionsOpen = ref(false);
        const sharedLinksModal = ref(null);
        const receiveModal = ref(null);

        // Dialog components are fetched and mounted when they are first opened.
        const dialogComponents = Vue.shallowReactive({});
        const dialogRefs = { userProfile, shareModal, sharedLinksModal, receiveModal, uploadModal, fileHistoryModal, transferModal };
        const withDialog = async (name, use) => {
            try {
                if (!dialogComponents[name]) dialogComponents[name] = Vue.markRaw(await LazyAssets.dialog(name));
                if (!dialogRefs[name].value) await nextTick();
                return await use(dialogRefs[name].value);
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            }
        };

        let webdavModal = null;
        const isMac = /Mac|iPhone|iPad|iPod/.test((typeof navigator !== 'undefined' && (navigator.platform || navigator.userAgent)) || '');
        const shortcutModifier = computed(() => (isMac ? '⌘' : i18n.t('key_ctrl')));

        const { i18nText } = AppDialogs;
        const {
            supports, friendlyTypeLabel, friendlyPermissions, trashExpiryLabel, isImage, getThumbUrl,
            formatSize, formatDate, formatDateExact, mobileMetaLine, getIcon
        } = FileTypes;
        const reload = () => store.reload();
        const { editorTabs, editorTab, editorOpen, editorWrap, toggleEditorWrap, editorTools, findInEditor, openEditor, editorFiles, showTab, closeTab, tabFolder, saveFile, saveChangedFile, applyEditorTheme } = useFileEditor(reload);
        const { propFile, propertiesTargetSummary, showProperties, saveChown, calcDirSize } = useFileProperties(reload);
        const { mobileSearchOpen, focusSearch, openMobileSearch, closeMobileSearch, runSearch, onSearchInput, clearSearch } = useFileSearch(() => settle());
        const operations = useFileOperations(reload, openEditor);

        // --- Watchers ---
        watch(() => [store.cwd, store.isTrashMode], ([newCwd, isTrash]) => {
            mobileBreadcrumbOpen.value = false;
            if (isTrash) {
                mobileSearchOpen.value = false;
                document.title = 'eXtplorer - ' + (i18n.t('trash') === 'trash' ? 'Recycle Bin' : i18n.t('trash'));
                return;
            }
            document.title = 'eXtplorer' + (newCwd ? ' - ' + StorageNames.path(newCwd) : '');
        }, { immediate: true });

        // --- Computed ---
        const isAdmin = computed(() => {
            const role = String(window.userRole || '').toLowerCase();
            const user = String(window.username || '').toLowerCase();
            const perms = window.userPermissions || [];
            return role === 'admin' || user === 'admin' || perms.includes('*') || perms.includes('admin_users') || perms.includes('admin_settings');
        });

        const webDavUrl = computed(() => Api.route('dav'));
        const canUploadHere = computed(() => Boolean(!store.error && store.cwd && store.cwd !== '/' && store.capabilities?.upload !== false));
        /** The text being typed has not been searched for yet. */
        const searchPending = computed(() => !store.isTrashMode && Boolean(store.searchQuery.trim()) && store.searchQuery.trim() !== store.activeQuery);
        const filteredFiles = computed(() => {
            const sortItems = (items) => {
                const key = store.sortBy;
                const mult = store.sortDesc ? -1 : 1;
                return [...items].sort((a, b) => {
                    if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
                    let valA = a[key];
                    let valB = b[key];
                    if (key === 'name') return valA.localeCompare(valB) * mult;
                    if (key === 'type') return (FileTypes.extension(a).localeCompare(FileTypes.extension(b)) || a.name.localeCompare(b.name)) * mult;
                    return (valA - valB) * mult;
                });
            };

            if (store.isTrashMode) {
                return sortItems(store.trashItems);
            }

            // The server has already compared the names of its results.
            if (searchPending.value) {
                const lower = store.searchQuery.toLowerCase();
                const result = store.files.filter(f => StorageNames.name(f).toLowerCase().includes(lower));
                return sortItems(result);
            }

            return store.activeQuery ? sortItems(store.files) : store.files;
        });

        const { focusItem, isSelected, isCut, isTabStop, keepFocused, rowState, handleItemKey, selectOnly, toggle, selectTo } = useListNavigation(filteredFiles, (file) => open(file));
        const { startMarquee, endsMarquee } = useMarqueeSelection(filteredFiles);
        const {
            contextMenu, showContextMenu, hideContextMenu, handleMenuKey, handleTouchStart, handleTouchMove, handleTouchEnd, cancelPress, isTap
        } = useContextMenu(focusItem);
        const { previewState, openPreview, nextPreview, prevPreview, previewError, isPreviewable } = useFilePreview(() => filteredFiles.value, {
            source: (file) => Api.route('api/download') + '?path=' + encodeURIComponent(file.path) + '&inline=1',
            download: (file) => Api.route('api/download') + '?path=' + encodeURIComponent(file.path),
            onOpen: (file) => store.addToRecent(file),
            onError: async (file) => {
                const answer = await fetch(previewState.src).catch(() => null);
                answer?.body?.cancel();
                if (answer?.status === 404) store.removeRecent(file.path);
            }
        });

        const totalPages = computed(() => Math.max(1, Math.ceil(store.pagination.total / store.pagination.pageSize)));
        // Commands that people look for under other names as well.
        const COMMANDS_WITH_WORDS = ['trash', 'archive', 'extract', 'diff', 'history', 'perms', 'new-folder', 'new-file', 'share', 'profile', 'theme', 'help', 'cut', 'logout'];
        const commandActions = computed(() => {
            const unavailable = i18n.t('command_unavailable');
            const oneItem = i18n.t('command_requires_one_selection');
            const someItems = i18n.t('command_requires_selection');
            const fileAction = (id, label, icon, reason, shortcut) =>
                ({ id, label: i18n.t(label), icon, reason, shortcut, enabled: can(id), action: () => run(id) });
            return [
                { id: 'search', label: i18n.t('command_open_search'), icon: 'ri-search-line', shortcut: '/', enabled: !store.isTrashMode, reason: unavailable, action: focusSearch },
                fileAction('upload', 'upload', 'ri-upload-cloud-2-line', i18n.t('upload_select_target_folder')),
                fileAction('new-folder', 'new_folder', 'ri-folder-add-line', i18n.t('new_folder_select_target')),
                fileAction('new-file', 'new_text_file', 'ri-file-add-line', i18n.t('new_folder_select_target')),
                { id: 'send-files', label: i18n.t(transferSetupUrl.value ? 'transfer_setup' : 'send_files'), icon: 'ri-send-plane-line', enabled: transferAvailable.value || Boolean(transferSetupUrl.value), reason: i18n.t('transfer_email_test_required'), action: openTransfer },
                fileAction('share', 'share', 'ri-share-line', oneItem),
                fileAction('edit', 'edit', 'ri-file-edit-line', i18n.t('command_requires_editable_file'), 'E'),
                fileAction('rename', 'rename', 'ri-edit-line', oneItem, 'F2'),
                fileAction('delete', 'delete', 'ri-delete-bin-line', someItems, 'Delete'),
                fileAction('properties', 'properties', 'ri-information-line', someItems),
                fileAction('leave-share', 'folder_share_leave', 'ri-link-unlink', oneItem),
                fileAction('perms', 'perms', 'ri-lock-2-line', someItems),
                fileAction('download', 'download', 'ri-download-line', someItems),
                fileAction('copy', 'copy', 'ri-file-copy-line', someItems, shortcutModifier.value + '+C'),
                fileAction('cut', 'cut', 'ri-scissors-cut-line', someItems, shortcutModifier.value + '+X'),
                fileAction('paste', 'paste', 'ri-clipboard-line', unavailable, shortcutModifier.value + '+V'),
                fileAction('archive', 'archive', 'ri-file-zip-line', someItems),
                fileAction('extract', 'extract', 'ri-folder-zip-line', i18n.t('command_requires_archive')),
                fileAction('diff', 'compare', 'ri-git-merge-line', i18n.t('command_requires_two_files')),
                fileAction('history', 'version_history', 'ri-history-line', oneItem),
                fileAction('show-in-folder', 'show_in_folder', 'ri-folder-open-line', unavailable),
                { id: 'undo', label: i18n.t('undo'), icon: 'ri-arrow-go-back-line', shortcut: shortcutModifier.value + '+Z', enabled: Boolean(store.undoOffer), reason: unavailable, action: () => undoLast() },
                { id: 'go-up', label: i18n.t('up'), icon: 'ri-arrow-up-line', enabled: Boolean(store.cwd) || store.isTrashMode, reason: unavailable, action: goUp },
                { id: 'refresh', label: i18n.t('refresh'), icon: 'ri-refresh-line', enabled: true, action: reload },
                { id: 'details', label: i18n.t('command_toggle_details'), icon: 'ri-layout-right-line', enabled: true, action: toggleDetailsPane },
                { id: 'trash', label: i18n.t('command_toggle_trash'), icon: 'ri-delete-bin-7-line', enabled: true, action: toggleTrash },
                { id: 'grid', label: i18n.t('command_grid_view'), icon: 'ri-grid-fill', enabled: store.viewMode !== 'grid', reason: unavailable, action: () => setViewMode('grid') },
                { id: 'list', label: i18n.t('command_list_view'), icon: 'ri-list-check', enabled: store.viewMode !== 'list', reason: unavailable, action: () => setViewMode('list') },
                { id: 'theme', label: i18n.t('command_toggle_theme'), icon: 'ri-contrast-2-line', enabled: true, action: toggleTheme },
                { id: 'profile', label: i18n.t('command_open_profile'), icon: 'ri-user-settings-line', enabled: true, action: openProfile },
                { id: 'bookmark', label: i18n.t('bookmark_current_folder'), icon: 'ri-star-line', enabled: !store.isTrashMode, reason: unavailable, action: () => toggleBookmark(currentFolderBookmark.value) },
                { id: 'shared-links', label: i18n.t('shared_links'), icon: 'ri-links-line', enabled: true, action: () => openSharedLinks() },
                ...(window.webdavEnabled ? [{ id: 'webdav', label: i18n.t('webdav_connect'), icon: 'ri-link', enabled: true, action: () => showWebDav() }] : []),
                { id: 'hidden', label: i18n.t('show_hidden'), icon: 'ri-eye-line', enabled: !store.isTrashMode, reason: unavailable, action: () => store.toggleHidden() },
                { id: 'help', label: i18n.t('help'), icon: 'ri-question-line', shortcut: '?', enabled: true, action: openHelp },
                { id: 'admin-console', label: i18n.t('command_open_admin_console'), icon: 'ri-settings-3-line', enabled: isAdmin.value, reason: unavailable, action: () => { window.location.href = Api.route('admin'); } },
                ...(installable.value ? [{ id: 'install-app', label: i18n.t('app_install'), icon: 'ri-download-line', enabled: true, action: () => WebApp.install() }] : []),
                { id: 'logout', label: i18n.t('logout'), icon: 'ri-logout-box-r-line', enabled: true, action: () => logout() }
            ].filter((command) => permitted(command.id)).map((command) => (
                { ...command, words: COMMANDS_WITH_WORDS.includes(command.id) ? i18n.t('command_words_' + command.id.replaceAll('-', '_')) : '' }
            ));
        });
        const paginationPages = computed(() => {
            const total = totalPages.value;
            const current = store.pagination.page;
            if (total <= 1) return [];

            const isMobile = store.isMobile;
            const windowSize = isMobile ? 0 : 1;
            const pages = [];
            const addPage = (n) => pages.push({ type: 'page', number: n, key: `p${n}` });
            const addEllipsis = () => pages.push({ type: 'ellipsis', key: `e${pages.length}` });

            if (total <= (isMobile ? 3 : 5)) {
                for (let i = 1; i <= total; i++) addPage(i);
                return pages;
            }

            addPage(1);
            const start = Math.max(2, current - windowSize);
            const end = Math.min(total - 1, current + windowSize);
            if (start > 2) addEllipsis();
            for (let i = start; i <= end; i++) addPage(i);
            if (end < total - 1) addEllipsis();
            addPage(total);

            return pages;
        });

        const containerClass = computed(() => store.viewMode === 'grid' ? 'grid-view' : 'list-view');
        const displayName = (entry) => StorageNames.name(entry);
        /**
         * The start and the end of a long name, because dates, versions and the extension stand at the end.
         * The list shortens the start by itself, tiles need a fixed length. Null for names that fit.
         */
        const nameParts = (entry) => {
            const letters = [...displayName(entry)];
            if (letters.length <= 28) return null;
            const end = letters.slice(-12).join('');
            return store.viewMode === 'grid' ? [letters.slice(0, 14).join('') + '…', end] : [letters.slice(0, -12).join(''), end];
        };
        const displayPath = (path) => StorageNames.path(path);
        /** Folder of a search result. The end of a long path tells results with the same name apart. */
        const resultFolder = (file) => {
            const folders = displayPath(file.path.split('/').slice(0, -1).join('/')).split('/').filter(Boolean);
            return folders.length > 3 ? '…/' + folders.slice(-2).join('/') : '/' + folders.join('/');
        };
        const currentFolderName = () => displayPath(store.cwd).split('/').pop();
        const breadcrumbs = computed(() => {
            if (store.isTrashMode) {
                const label = i18n.t('trash');
                return [{ name: label === 'trash' ? 'Recycle Bin' : label, path: '' }];
            }
            if (!store.cwd) return [];
            const parts = store.cwd.split('/').filter(Boolean);
            const crumbs = [];
            let current = '';
            for (const part of parts) {
                current = current ? `${current}/${part}` : part;
                crumbs.push({ name: StorageNames.name({ name: part, path: current }), path: current });
            }
            return crumbs;
        });
        /** The header has room for the start and the end of a deep path; the dots lead to the last folder left out. */
        const pathCrumbs = computed(() => {
            const all = breadcrumbs.value;
            return all.length > 4 ? [all[0], { ...all[all.length - 3], name: '…', hidden: true }, ...all.slice(-2)] : all;
        });
        const currentFolderBookmark = computed(() => {
            const path = store.cwd || '';
            const name = path ? path.split('/').filter(Boolean).pop() : '/';
            return { name, path, type: 'dir', mime: 'directory' };
        });
        const detailsItem = computed(() => {
            if (store.selectedItems.length === 1) return store.selectedItems[0];
            if (store.selectedItems.length > 1) {
                return {
                    name: i18n.t('target_selected_items', { count: store.selectedItems.length }),
                    path: store.cwd || '',
                    type: 'multiple',
                    mime: i18n.t('multiple_items'),
                    size: store.selectedItems.reduce((sum, item) => sum + (Number(item.size) || 0), 0),
                    mtime: null,
                    isBulk: true
                };
            }
            return null;
        });
        const detailsShareLabel = computed(() => {
            if (!detailsItem.value || detailsItem.value.isBulk) return '';
            if (detailsItem.value.is_shared) return i18n.t('share_status_shared');
            return i18n.t(detailsItem.value.is_shared_by_others ? 'share_status_others' : 'share_status_none');
        });
        const detailsTypeLabel = computed(() => {
            if (!detailsItem.value) return '';
            return friendlyTypeLabel(detailsItem.value);
        });
        const detailsPermissionsLabel = computed(() => {
            if (!detailsItem.value) return '-';
            return friendlyPermissions(detailsItem.value.perms);
        });
        const itemsCountLabel = computed(() => {
            const count = store.pagination.total;
            return count === 1 ? i18n.t('items_count_one') : i18n.t('items_count', { count });
        });
        const { announcement, announce, focusList, settle } = useFocusKeeper(() => {
            const place = store.isTrashMode ? i18n.t('trash') : store.activeQuery ? i18n.t('search_files') : currentFolderName() || i18n.t('root_folder');
            return `${place}: ${itemsCountLabel.value}`;
        });
        const commandPaletteTooltip = computed(() => `${i18n.t('command_palette')} (${shortcutModifier.value}+K)`);

        const emptyStateIcon = computed(() => {
            if (store.isTrashMode) return 'ri-delete-bin-7-line';
            if (store.searchQuery) return 'ri-search-2-line';
            return 'ri-folder-add-line';
        });

        const emptyStateTitle = computed(() => {
            const getT = (k, def) => { const v = i18n.t(k); return v === k ? def : v; };
            if (store.isTrashMode) return getT('trash_empty', 'Trash is Empty');
            if (store.searchQuery) return getT('no_results', 'No Results Found');
            return getT('empty_dir', 'Empty Directory');
        });

        const emptyStateDescription = computed(() => {
            const getT = (k, def) => { const v = i18n.t(k); return v === k ? def : v; };
            if (store.isTrashMode) return getT('trash_empty_desc', 'Items moved to the trash will be deleted permanently after 30 days.');
            if (store.searchQuery) return getT('no_results_desc', 'Try adjusting your search terms to find what you are looking for.');
            return getT('empty_dir_desc', 'This folder is empty. Start by adding new content.');
        });

        // --- Folder colour labels ---
        const folderColorOptions = computed(() => [
            { key: '', label: i18nText('folder_color_default', 'Default') },
            ...FOLDER_COLORS.map((key) => ({ key, label: i18nText('folder_color_' + key, key) }))
        ]);
        const folderColorOf = (f) => (f && f.type === 'dir' ? store.folderColor(f.path) : '');
        const setFolderColor = (f, color) => {
            if (!f || f.type !== 'dir' || !f.path) return;
            hideContextMenu(true);
            store.updateFolderColor(f.path, color).catch((e) => Swal.fire(i18n.t('error'), e.message, 'error'));
        };

        // --- UI & Theme ---
        const applyTheme = () => {
            let t = theme.value;
            if (t === 'auto') t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-bs-theme', t);
            applyEditorTheme();
        };
        const setTheme = (t) => { theme.value = t; localStorage.setItem('extplorer_theme', t); applyTheme(); };
        const toggleTheme = () => { const next = { 'auto': 'light', 'light': 'dark', 'dark': 'auto' }; setTheme(next[theme.value]); };

        // --- Core Actions ---
        const goUp = () => { if (store.isTrashMode) store.exitTrash(); else if (!store.isLoading && store.cwd) { const p = store.cwd.split('/'); p.pop(); store.loadPath(p.join('/')); } };
        const openDropdown = () => document.querySelector('[data-bs-toggle="dropdown"].show');
        const detailsPane = ref(null);
        let detailsOpener = null;
        const toggleDetailsPane = () => {
            detailsPaneOpen.value = !detailsPaneOpen.value;
            localStorage.setItem('extplorer_details_pane', detailsPaneOpen.value ? 'true' : 'false');
            // Small screens show the details as a dialog above the files.
            if (!detailsPaneOpen.value || !store.isMobile) return;
            detailsOpener = document.activeElement;
            nextTick(() => detailsPane.value?.querySelector('.btn-close')?.focus());
        };
        const closeDetailsPane = () => {
            detailsPaneOpen.value = false;
            localStorage.setItem('extplorer_details_pane', 'false');
            const opener = detailsOpener;
            detailsOpener = null;
            nextTick(() => {
                if (opener && opener !== document.body && document.contains(opener) && opener.getClientRects().length > 0) opener.focus();
                else settle();
            });
        };
        /** The change shows at once. If the account did not take it, show what the account has. */
        const changeBookmark = async (change) => {
            const before = [...store.bookmarks];
            try { await change(); }
            catch (error) {
                store.bookmarks = before;
                store.saveBookmarks();
                AppDialogs.showError(error);
            }
        };
        const toggleBookmark = (file) => changeBookmark(() => store.toggleBookmark(file));
        const removeBookmark = (path) => changeBookmark(() => store.removeBookmark(path));
        const mobileActionsSheet = ref(null);
        let mobileActionsOpener = null;
        const openMobileActions = () => {
            mobileActionsOpener = document.activeElement;
            mobileActionsOpen.value = true;
            Vue.nextTick(() => mobileActionsSheet.value?.querySelector('.btn-close')?.focus());
        };
        /** Keep the Tab key inside the open sheet or the details that cover the files. */
        const trapSheetFocus = (event) => {
            if (event.currentTarget === detailsPane.value && !store.isMobile) return;
            const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), summary, a[href]')].filter((element) => element.matches('summary') || !element.closest('details:not([open])'));
            const edge = event.shiftKey ? controls[0] : controls[controls.length - 1];
            if (document.activeElement !== edge) return;
            event.preventDefault();
            (event.shiftKey ? controls[controls.length - 1] : controls[0]).focus();
        };
        /** Show the state of a link in the list without loading it again. */
        const markShared = ({ path, shared }) => {
            for (const file of [...store.files, ...store.selectedItems]) if (file.path === path) file.is_shared = shared;
        };
        const openSharedLinks = () => { closeMobileActions(); return withDialog('sharedLinksModal', (dialog) => dialog.open()); };
        const openShareFromRecord = (share) => {
            if (!share || !share.path) return;
            if (sharedLinksModal.value && typeof sharedLinksModal.value.close === 'function') sharedLinksModal.value.close();
            const parts = String(share.path).split('/');
            const file = { name: parts[parts.length - 1] || share.path, path: share.path, type: share.type || 'file' };
            nextTick(() => withDialog('shareModal', (dialog) => dialog.open(file, true)));
        };
        const toggleMobileBreadcrumb = () => {
            if (store.isTrashMode) return;
            mobileBreadcrumbOpen.value = !mobileBreadcrumbOpen.value;
        };
        const goToPath = (path) => {
            store.loadPath(path);
        };

        const closeOffcanvas = () => {
            const el = document.getElementById('sidebarOffcanvas');
            const instance = bootstrap.Offcanvas.getInstance(el);
            if (instance) instance.hide();
        };

        const recentOpen = ref(localStorage.getItem('extplorer_recent_open') === 'true');
        const toggleRecent = () => {
            recentOpen.value = !recentOpen.value;
            localStorage.setItem('extplorer_recent_open', String(recentOpen.value));
        };
        const clearSelection = () => { store.clearSelection(); settle(); };
        /** In the selection mode only "Clear" and Escape drop what was collected. */
        const clickEmpty = () => {
            if (endsMarquee()) return;
            if (!store.selectionMode) store.clearSelection();
            hideContextMenu();
        };
        /** From the menu of one entry on to choosing more of them by tapping. */
        const startSelecting = () => { store.selectionMode = true; hideContextMenu(true); };
        const touchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        const pasteDockVisible = computed(() => store.isMobile && !detailsPaneOpen.value && !store.isTrashMode
            && store.selectedItems.length === 0 && permitted('paste') && store.clipboard.items.length > 0);
        const showFolderMenu = (event) => {
            if (store.isTrashMode || store.isLoading || store.selectionMode) hideContextMenu();
            else showContextMenu(event, null);
        };
        const selectPage = () => { hideContextMenu(); store.selectedItems = [...filteredFiles.value]; settle(); };
        const pageSelected = computed(() => !store.isTrashMode && !store.activeQuery && store.files.length > 0
            && store.pagination.total > store.files.length && store.selectedItems.length === store.files.length);
        const selectAllPages = async () => {
            try { await store.selectAllPages(); } catch (e) { AppDialogs.showError(e); }
            settle();
        };
        const setViewMode = (mode) => { store.toggleViewMode(mode); settle(); };
        const trashReturnLabel = computed(() => i18n.t('back_to_folder', { name: currentFolderName() || i18n.t('root_folder') }));

        // The offer to undo stays while someone is on it or a dialog covers it.
        let undoSeconds = 0;
        let undoHeld = false;
        const holdUndo = (held) => { undoHeld = held; };
        watch(() => store.undoOffer, (offer) => { undoSeconds = 10; undoHeld = false; if (offer) announce(offer.message); });
        const dismissUndo = () => { if (store.undoOffer) store.undoOffer.visible = false; settle(); };
        const undoLast = async () => { await AppDialogs.runUndo(); settle(); };

        let lastTapOpened = 0;
        const handleItemClick = (e, file) => {
            // A finger opens entries, as in other phone apps. A long press or the selection mode selects them.
            if (e.type === 'click' && isTap() && !store.selectionMode && !store.isTrashMode) {
                hideContextMenu();
                // The second half of a double tap must not open what appeared below the finger.
                if (Date.now() - lastTapOpened < 500) return;
                lastTapOpened = Date.now();
                open(file);
                return;
            }
            if (e.shiftKey && store.selectedItems.length > 0) selectTo(file);
            else if (store.selectionMode || e.ctrlKey || e.metaKey) toggle(file);
            else selectOnly(file);
            hideContextMenu();
        };

        const handleItemDoubleClick = (file) => { if (!isTap()) open(file); };

        const changePage = (d) => { const n = store.pagination.page + d; if (n > 0 && n <= totalPages.value) store.loadPath(store.cwd, n); };
        const goToPage = (n) => { if (n > 0 && n <= totalPages.value) store.loadPath(store.cwd, n); };
        const setPageSize = (event) => {
            const next = Number(event.target.value) || store.pagination.pageSize;
            if (next === store.pagination.pageSize) return;
            store.setPageSize(next);
        };

        /** The question whether to extract, with a list that is filled in as soon as it is known. */
        const archiveQuestion = (file) => {
            const element = (tag, className, text = '') => Object.assign(document.createElement(tag), { className, textContent: text });
            const status = element('p', 'small text-muted mb-0', i18n.t('archive_contents_loading'));
            status.setAttribute('role', 'status');
            const box = element('div', '');
            box.append(element('p', '', i18n.t('extract_question')), status);
            Api.get('archive/contents', { path: file.path }).then(({ files, bytes, items }) => {
                if (!items.length) { status.textContent = i18n.t('archive_contents_empty'); return; }
                status.textContent = i18n.t('archive_contents_summary', { files, size: formatSize(bytes) });
                const list = element('ul', 'archive-contents list-unstyled small text-start');
                // The list scrolls, so the keyboard has to reach it.
                list.tabIndex = 0;
                list.setAttribute('aria-label', i18n.t('archive_contents'));
                list.append(...items.map(({ name, size }) => {
                    const row = element('li', '');
                    row.append(element('span', 'text-break', name), element('span', 'text-muted text-nowrap tabular-nums', size === null ? '' : formatSize(size)));
                    return row;
                }));
                const hidden = files - items.filter((item) => item.size !== null).length;
                if (hidden > 0) list.append(element('li', 'text-muted', i18n.t('archive_contents_more', { count: hidden })));
                box.append(list);
            }).catch((error) => { status.textContent = error.message; });
            return box;
        };

        /** An archive can be extracted. Other files without viewer or editor can still be downloaded. */
        const offerUnsupported = async (file) => {
            store.selectedItems = [file];
            if (can('extract')) {
                const answer = await Swal.fire({
                    icon: 'question',
                    title: file.name,
                    html: archiveQuestion(file),
                    showCloseButton: true,
                    showCancelButton: true,
                    cancelButtonText: i18n.t('cancel'),
                    confirmButtonText: i18n.t('extract'),
                    showDenyButton: can('download'),
                    denyButtonText: i18n.t('download'),
                    customClass: { denyButton: 'swal2-tonal' },
                    width: '36rem'
                });
                if (answer.isConfirmed) run('extract');
                else if (answer.isDenied) run('download');
                return;
            }
            const result = await Swal.fire({
                icon: 'info',
                title: file.name,
                text: i18n.t('preview_not_supported'),
                showCancelButton: true,
                cancelButtonText: i18n.t('close'),
                showConfirmButton: can('download'),
                confirmButtonText: i18n.t('download')
            });
            if (result.isConfirmed) run('download');
        };

        const open = async (file) => {
            if (store.isTrashMode && store.trashItems.includes(file)) { await offerRestore(file); return; }
            if (file.type === 'dir') {
                store.loadPath(file.path);
                closeOffcanvas();
            } else {
                if (FileTypes.opensAsText(file)) {
                    await openEditor(file);
                } else if (isPreviewable(file)) {
                    openPreview(file);
                    closeOffcanvas();
                } else await offerUnsupported(file);
            }
        };

        // --- File Operations ---
        const uploadFile = () => {
            withDialog('uploadModal', (dialog) => dialog.open());
        };
        const queueUpload = (dropped, target) => withDialog('uploadModal', (dialog) => dialog.enqueue(dropped, target));
        /** Files from other apps stay in the browser until they have arrived. */
        const offerReceived = async (failed) => {
            if (failed) AppDialogs.showToast(i18n.t('received_failed'), 'error', 8000);
            const received = await ReceivedFiles.load();
            if (received.files.length) await withDialog('receiveModal', (dialog) => dialog.open(received));
        };
        const uploadReceived = async ({ files, keys, target }) => {
            await store.loadPath(target);
            await queueUpload({ files: files.map((file) => ({ file, relativePath: '' })), emptyFolders: [], unreadable: [] }, target);
            // They may have joined an upload that was running already.
            if (store.uploadQueue.active) await new Promise((resolve) => { const stop = watch(() => store.uploadQueue.active, (active) => { if (!active) { stop(); resolve(); } }); });
            if (!store.uploadQueue.failed) await ReceivedFiles.remove(keys);
        };
        const installable = ref(WebApp.installable());
        WebApp.onChange(() => { installable.value = WebApp.installable(); });
        const cancelUpload = () => withDialog('uploadModal', (dialog) => dialog.cancelAll());

        const openShare = () => {
            withDialog('shareModal', (dialog) => dialog.open(store.selectedItems[0]));
        };

        const openHistory = () => {
            withDialog('fileHistoryModal', (dialog) => dialog.open(store.selectedItems[0]));
        };

        const openHelp = () => showHelpDialog(shortcutModifier.value);
        const closeMobileActions = () => {
            if (!mobileActionsOpen.value) return;
            mobileActionsOpen.value = false;
            mobileActionsOpener?.focus();
        };
        const { toggleTrash, restoreSelected, restoreTrashItem, offerRestore, deletePermanent, emptyTrash } = useTrash(operations.selectedTargetSummary, closeOffcanvas);
        const { can, permitted, run } = useFileActions(canUploadHere, {
            open: () => open(store.selectedItems[0]),
            upload: uploadFile,
            'new-folder': operations.createFolder,
            'new-file': operations.createTextFile,
            'show-in-folder': () => operations.showInFolder(),
            paste: operations.paste,
            download: operations.downloadSelected,
            edit: () => openEditor([...store.selectedItems]),
            rename: operations.renameSelected,
            share: openShare,
            history: openHistory,
            copy: operations.copySelected,
            cut: operations.cutSelected,
            perms: operations.chmodSelected,
            'leave-share': operations.leaveShare,
            delete: operations.deleteSelected,
            properties: showProperties,
            archive: operations.createArchive,
            extract: operations.extractArchive,
            diff: operations.diffSelected,
            restore: restoreSelected,
            'delete-permanent': deletePermanent
        }, () => { hideContextMenu(true); closeMobileActions(); });
        const {
            commandPaletteOpen, commandPaletteQuery, commandPaletteInput, commandPaletteSelectedIndex, commandPaletteActiveId,
            filteredCommandActions, commandPaletteHiddenUnavailable, openCommandPalette, closeCommandPalette,
            moveCommandSelection, runCommand, runSelectedCommand, handlePaletteKey
        } = useCommandPalette(commandActions, settle);

        const handleShortcut = useKeyboardShortcuts({
            can, run, openHelp, focusSearch, files: filteredFiles,
            editor: { isOpen: () => editorOpen.value, save: saveChangedFile },
            palette: { isOpen: () => commandPaletteOpen.value, open: openCommandPalette, handleKey: handlePaletteKey },
            menu: { handleKey: handleMenuKey },
            sheet: {
                isOpen: () => mobileActionsOpen.value || (detailsPaneOpen.value && store.isMobile),
                close: () => (mobileActionsOpen.value ? closeMobileActions() : closeDetailsPane())
            },
            undo: { available: () => Boolean(store.undoOffer), run: undoLast },
            goUp
        });

        // --- Remote/Auth ---
        const { transferAvailable, transferSetupUrl, transferHistoryOnly, loadTransferCapability, ensureTransferAvailable } = useTransferAccess(isAdmin);
        const openProfile = (tab = null) => withDialog('userProfile', (dialog) => dialog.open(tab));
        const openTransfer = async () => {
            if (!(await ensureTransferAvailable())) return;
            await withDialog('transferModal', (dialog) => dialog.open());
        };

        const openTransferHistory = () => withDialog('transferModal', (dialog) => dialog.openHistory());

        const openTransferWithFile = async (file) => {
            if (!(await ensureTransferAvailable())) return;
            await withDialog('transferModal', (dialog) => dialog.openWithFiles([file]));
        };

        const showWebDav = () => webdavModal.show();
        const copyWebDavUrl = () => {
            const i = document.getElementById('webdav_url_input'); i.select(); document.execCommand('copy');
            Swal.fire({ title: i18n.t('copied') || 'Copied!', icon: 'success', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false });
        };

        const { dragIndicatorMode, dropTarget, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop } =
            useFileDragDrop(operations, queueUpload);

        const sortOptions = [['name', 'name'], ['type', 'type'], ['size', 'size'], ['mtime', 'date']].map(([key, label]) => ({ key, label }));
        const setSort = (k) => {
            if (store.sortBy === k) store.sortDesc = !store.sortDesc;
            else { store.sortBy = k; store.sortDesc = false; }
            localStorage.setItem('extplorer_sort_by', store.sortBy);
            localStorage.setItem('extplorer_sort_desc', String(store.sortDesc));
            announce(`${i18n.t('sort_by')}: ${i18n.t(sortOptions.find((option) => option.key === k)?.label || k)}, ${i18n.t(store.sortDesc ? 'sort_descending' : 'sort_ascending')}`);
            if (!store.isTrashMode && !store.searchQuery) {
                store.loadPath(store.cwd, 1);
            }
        };

        const logout = async (provider = false) => {
            if (provider === true) {
                const result = await Swal.fire({ icon: 'info', title: i18n.t('external_logout_title'),
                    text: i18n.t('external_logout_notice'), showCancelButton: true,
                    confirmButtonText: i18n.t('external_logout_continue'), cancelButtonText: i18n.t('cancel') });
                if (!result.isConfirmed) return;
            }
            // The next person at this browser must not find what was shared.
            await ReceivedFiles.clear().catch(() => {});
            const form = document.createElement('form');
            form.method = 'post';
            form.action = Api.route(provider === true ? 'logout/provider' : 'logout');
            const token = document.createElement('input');
            token.type = 'hidden';
            token.name = window.csrfTokenName;
            token.value = window.csrfHash;
            form.appendChild(token);
            document.body.appendChild(form);
            form.submit();
        };

        // Initial Load
        const newSharedFolders = computed(() => Object.values(store.sharedFolders).some((folder) => folder.isNew));
        watch(() => [store.cwd, store.sharedFolders], () => { if (!store.isTrashMode) store.noticeSharedFolder(store.cwd); });

        onMounted(async () => {
            applyTheme();
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (theme.value === 'auto') applyTheme(); });
            // Read first: the history replaces the address.
            const openParam = new URLSearchParams(window.location.search).get('open');
            const receivedParam = new URLSearchParams(window.location.search).get('received');
            const adminDenied = new URLSearchParams(window.location.search).get('notice') === 'admin-denied';
            const { start, guard } = useBrowserHistory([
                { isOpen: () => commandPaletteOpen.value, close: () => closeCommandPalette() },
                { isOpen: () => contextMenu.visible, close: () => hideContextMenu(true) },
                { isOpen: () => Boolean(openDropdown()), close: () => bootstrap.Dropdown.getInstance(openDropdown())?.hide() },
                { isOpen: () => mobileActionsOpen.value, close: closeMobileActions },
                { isOpen: () => detailsPaneOpen.value && store.isMobile, close: closeDetailsPane },
                { isOpen: () => mobileSearchOpen.value && store.isMobile, close: closeMobileSearch }
            ]);
            start();
            watch(() => commandPaletteOpen.value || contextMenu.visible || mobileActionsOpen.value || mobileSearchOpen.value || (detailsPaneOpen.value && store.isMobile), (open) => { if (open) guard(); });
            for (const event of ['show.bs.modal', 'show.bs.offcanvas', 'show.bs.dropdown']) document.addEventListener(event, guard);
            new MutationObserver(() => { if (document.querySelector('body > .swal2-container .swal2-popup:not(.swal2-toast)')) guard(); }).observe(document.body, { childList: true });
            // Until the password is changed the server refuses everything else.
            if (!window.forcePasswordChange) loadTransferCapability();
            WebApp.register().catch((e) => console.warn('App worker unavailable', e));
            if (adminDenied) AppDialogs.showToast(i18n.t('admin_denied'), 'info');

            webdavModal = new bootstrap.Modal(document.getElementById('webdavModal'));

            const contentArea = document.getElementById('contentArea');
            if (contentArea) {
                const updateHeaderShadow = () => {
                    contentArea.classList.toggle('scrolled', contentArea.scrollTop > 0);
                };
                updateHeaderShadow();
                contentArea.addEventListener('scroll', updateHeaderShadow);
            }

            // Without a connection the copy in this browser stays in use.
            if (!window.forcePasswordChange) {
                store.loadFolderColors().catch((e) => console.warn('Folder labels unavailable', e));
                store.loadBookmarks().catch((e) => console.warn('Bookmarks unavailable', e));
            }

            nextTick(() => {
                if (window.forcePasswordChange) {
                    openProfile('security');
                    return;
                }
                if (openParam === 'profile') openProfile();
                offerReceived(receivedParam === 'failed').catch((e) => console.warn('Shared files unavailable', e));
            });

            window.addEventListener('keydown', handleShortcut, true);
            setInterval(() => {
                if (!store.undoOffer?.visible || undoHeld || document.querySelector('.modal.show, .swal2-popup:not(.swal2-toast)')) return;
                if (--undoSeconds <= 0) store.undoOffer.visible = false;
            }, 1000);
        });

        return {
            store, i18n, t: (k, p) => i18n.t(k, p),
            commandPaletteOpen, commandPaletteQuery, commandPaletteInput, commandPaletteSelectedIndex, filteredCommandActions, commandPaletteHiddenUnavailable, commandPaletteActiveId,
            detailsPaneOpen, detailsItem, detailsShareLabel, detailsTypeLabel, detailsPermissionsLabel, currentFolderBookmark,
            mobileBreadcrumbOpen, toggleMobileBreadcrumb,
            mobileActionsOpen, mobileActionsSheet, trapSheetFocus, openMobileActions, clearClipboard: operations.clearClipboard, compareVersion: operations.compareVersion, diffNames: operations.diffNames, closeMobileActions, openSharedLinks, openShareFromRecord, sharedLinksModal,
            friendlyTypeLabel, friendlyPermissions, trashExpiryLabel, restoreTrashItem,
            goUp, goToPath, reload, closeOffcanvas, handleItemClick, handleItemDoubleClick, isSelected, isCut, isTabStop, keepFocused, rowState, handleItemKey, announcement, focusList, handleTouchStart, handleTouchMove, handleTouchEnd, cancelPress, changePage, goToPage, setPageSize, open, saveFile, getIcon, formatSize, formatDate, formatDateExact, mobileMetaLine, containerClass, filteredFiles, displayName, displayPath, resultFolder, breadcrumbs, pathCrumbs,
            openCommandPalette, closeCommandPalette, moveCommandSelection, runCommand, runSelectedCommand,
            detailsPane, toggleDetailsPane, closeDetailsPane, markShared, toggleBookmark, removeBookmark,
            emptyStateIcon, emptyStateTitle, emptyStateDescription,
            supports, isAdmin, canUploadHere, folderColorOptions, folderColorOf, setFolderColor, theme, setTheme, dialogComponents, userProfile, openProfile, shareModal, uploadModal, uploadFile, cancelUpload, fileHistoryModal, transferModal, openTransfer, openTransferWithFile,
            transferAvailable, transferSetupUrl, transferHistoryOnly, openTransferHistory,
            mobileSearchOpen, openMobileSearch, closeMobileSearch,
            runSearch, onSearchInput, clearSearch, openHelp, itemsCountLabel, editorTabs, editorTab, editorFiles, showTab, closeTab, tabFolder, editorWrap, toggleEditorWrap, editorTools, findInEditor, commandPaletteTooltip,
            newSharedFolders, receiveModal, uploadReceived, installable, installApp: WebApp.install, startMarquee, nameParts, recentOpen, toggleRecent, mayRead: hasPermission('read'),
            contextMenu, showContextMenu, hideContextMenu, startSelecting, touchOnly, pasteDockVisible, logout, externalLogoutEnabled: !!window.externalLogoutEnabled, can, permitted, run,
            previewState, nextPreview, prevPreview, previewError, showWebDav, copyWebDavUrl, webDavUrl,
            dragIndicatorMode, dropTarget, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop,
            searchPending, clearSelection, clickEmpty, showFolderMenu, selectPage, pageSelected, selectAllPages, setViewMode, trashReturnLabel,
            holdUndo, dismissUndo, undoLast, showInFolder: operations.showInFolder, targetSummary: operations.selectedTargetSummary, shortcutModifier,
            setSort, sortOptions, isImage, getThumbUrl,
            propFile, propertiesTargetSummary, saveChown, calcDirSize,
            toggleTrash, emptyTrash,
            username: window.username,
            baseUrl: window.baseUrl,
            routeBaseUrl: window.routeBaseUrl || window.baseUrl,
            connectionMode: window.connectionMode,
            webdavEnabled: window.webdavEnabled,
            paginationPages, totalPages
        };
    }
});

(async () => {
    if (typeof i18n !== 'undefined' && typeof i18n.init === 'function') {
        await i18n.init();
    }
    app.mount('#app');
})();
