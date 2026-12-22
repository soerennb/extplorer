const { createApp, computed, onMounted, ref, watch, nextTick } = Vue;

const app = createApp({
    render: appTemplateRender,
    components: {
        FileTree
    },
    setup() {
        const editorFile = ref(null);
        const propFile = ref(null);
        const userProfile = ref(null);
        const shareModal = ref(null);
        const uploadModal = ref(null);
        const fileHistoryModal = ref(null);
        const transferModal = ref(null);
        const transferCapability = ref(null);
        const transferCapabilityLoading = ref(true);
        const commandPaletteOpen = ref(false);
        const commandPaletteQuery = ref('');
        const commandPaletteInput = ref(null);
        const commandPaletteSelectedIndex = ref(0);
        const mobileBreadcrumbOpen = ref(false);
        const detailsPaneOpen = ref(localStorage.getItem('extplorer_details_pane') === 'true' && window.innerWidth >= 992);
        const contextMenu = Vue.reactive({ visible: false, x: 0, y: 0, file: null });
        const theme = ref(localStorage.getItem('extplorer_theme') || 'auto');
        const editorLoading = ref(false);
        const editorDirty = ref(false);
        const editorSaveStatus = ref('');
        const mobileSearchOpen = ref(false);
        const mobileActionsOpen = ref(false);
        const emailSetupDismissed = ref(localStorage.getItem('extplorer_email_setup_dismissed') === '1');
        const sharedLinksModal = ref(null);

        // Dialog components are fetched and mounted when they are first opened.
        const dialogComponents = Vue.shallowReactive({});
        const dialogRefs = { userProfile, shareModal, sharedLinksModal, uploadModal, fileHistoryModal, transferModal };
        const withDialog = async (name, use) => {
            try {
                if (!dialogComponents[name]) dialogComponents[name] = Vue.markRaw(await LazyAssets.dialog(name));
                if (!dialogRefs[name].value) await nextTick();
                return await use(dialogRefs[name].value);
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            }
        };

        let commandPaletteReturnFocus = null;
        let aceEditor = null;
        let editorModal = null;
        let diffModal = null;
        let propModal = null;
        let webdavModal = null;
        let editorAllowClose = false;
        let editorSuppressChange = false;
        let editorLoadedValue = '';
        let searchTimer = null;
        const isMac = /Mac|iPhone|iPad|iPod/.test((typeof navigator !== 'undefined' && (navigator.platform || navigator.userAgent)) || '');
        const shortcutModifier = isMac ? '⌘' : 'Ctrl';

        // --- Watchers ---
        watch(() => [store.cwd, store.isTrashMode], ([newCwd, isTrash]) => {
            mobileBreadcrumbOpen.value = false;
            if (isTrash) {
                mobileSearchOpen.value = false;
                document.title = 'eXtplorer - ' + (i18n.t('trash') === 'trash' ? 'Recycle Bin' : i18n.t('trash'));
                return;
            }
            document.title = 'eXtplorer' + (newCwd ? ' - /' + newCwd : '');
        }, { immediate: true });

        // --- Computed ---
        const supports = (file, capability) => Boolean(file) && file.capabilities?.[capability] !== false;
        const isAdmin = computed(() => {
            const role = String(window.userRole || '').toLowerCase();
            const user = String(window.username || '').toLowerCase();
            const perms = window.userPermissions || [];
            return role === 'admin' || user === 'admin' || perms.includes('*') || perms.includes('admin_users') || perms.includes('admin_settings');
        });

        const webDavUrl = computed(() => Api.route('dav'));
        const canUploadHere = computed(() => Boolean(store.cwd && store.cwd !== '/' && store.capabilities?.upload !== false));
        const propertiesTargetSummary = computed(() => {
            if (!propFile.value) return '';
            if (propFile.value.isBulk) {
                const count = Array.isArray(propFile.value.paths) ? propFile.value.paths.length : 0;
                return i18n.t('target_selected_items', { count });
            }
            return '/' + (propFile.value.path || '');
        });

        const filteredFiles = computed(() => {
            const sortItems = (items) => {
                const key = store.sortBy;
                const mult = store.sortDesc ? -1 : 1;
                return [...items].sort((a, b) => {
                    if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
                    let valA = a[key];
                    let valB = b[key];
                    if (key === 'name') return valA.localeCompare(valB) * mult;
                    return (valA - valB) * mult;
                });
            };

            if (store.isTrashMode) {
                return sortItems(store.trashItems);
            }

            if (store.searchQuery) {
                const lower = store.searchQuery.toLowerCase();
                const result = store.files.filter(f => f.name.toLowerCase().includes(lower));
                return sortItems(result);
            }

            return store.files;
        });

        const { previewState, openPreview, nextPreview, prevPreview, isPreviewable } = useFilePreview(() => filteredFiles.value);

        const totalPages = computed(() => Math.max(1, Math.ceil(store.pagination.total / store.pagination.pageSize)));
        const commandActions = computed(() => {
            const hasSelection = store.selectedItems.length > 0;
            const hasSingleSelection = store.selectedItems.length === 1;
            const hasClipboard = store.clipboard && store.clipboard.items && store.clipboard.items.length > 0;
            const unavailable = i18n.t('command_unavailable');
            return [
                { id: 'search', label: i18n.t('command_open_search'), icon: 'ri-search-line', shortcut: '/', enabled: !store.isTrashMode, reason: unavailable, action: focusSearch },
                { id: 'upload', label: i18n.t('upload'), icon: 'ri-upload-cloud-2-line', enabled: !store.isLoading && canUploadHere.value, reason: i18n.t('upload_select_target_folder'), action: uploadFile },
                { id: 'new-folder', label: i18n.t('new_folder'), icon: 'ri-folder-add-line', enabled: !store.isLoading && !store.isTrashMode, reason: unavailable, action: createFolder },
                { id: 'send-files', label: i18n.t('send_files'), icon: 'ri-send-plane-line', enabled: transferAvailable.value === true, reason: i18n.t('transfer_email_test_required'), action: openTransfer },
                { id: 'share', label: i18n.t('share'), icon: 'ri-share-line', enabled: hasSingleSelection && !store.isTrashMode && supports(store.selectedItems[0], 'share'), reason: i18n.t('command_requires_one_selection'), action: openShare },
                { id: 'edit', label: i18n.t('edit'), icon: 'ri-file-edit-line', shortcut: 'E', enabled: hasSingleSelection && isEditable(store.selectedItems[0]), reason: i18n.t('command_requires_editable_file'), action: editSelected },
                { id: 'rename', label: i18n.t('rename'), icon: 'ri-edit-line', shortcut: 'F2', enabled: hasSingleSelection && !store.isTrashMode, reason: i18n.t('command_requires_one_selection'), action: renameSelected },
                { id: 'delete', label: i18n.t('delete'), icon: 'ri-delete-bin-line', shortcut: 'Delete', enabled: hasSelection && !store.isTrashMode, reason: i18n.t('command_requires_selection'), action: deleteSelected },
                { id: 'properties', label: i18n.t('properties'), icon: 'ri-information-line', enabled: hasSelection, reason: i18n.t('command_requires_selection'), action: showProperties },
                { id: 'perms', label: i18n.t('perms'), icon: 'ri-lock-2-line', enabled: hasSelection && !store.isTrashMode, reason: i18n.t('command_requires_selection'), action: chmodSelected },
                { id: 'download', label: i18n.t('download'), icon: 'ri-download-line', enabled: hasSingleSelection && !store.isTrashMode, reason: i18n.t('command_requires_one_selection'), action: downloadSelected },
                { id: 'copy', label: i18n.t('copy'), icon: 'ri-file-copy-line', enabled: hasSelection && !store.isTrashMode, reason: i18n.t('command_requires_selection'), action: copySelected },
                { id: 'paste', label: i18n.t('paste'), icon: 'ri-clipboard-line', enabled: hasClipboard && !store.isLoading && !store.isTrashMode, reason: unavailable, action: paste },
                { id: 'go-up', label: i18n.t('up_one_level'), icon: 'ri-arrow-up-line', enabled: Boolean(store.cwd), reason: unavailable, action: goUp },
                { id: 'refresh', label: i18n.t('refresh'), icon: 'ri-refresh-line', enabled: true, action: reload },
                { id: 'details', label: i18n.t('command_toggle_details'), icon: 'ri-layout-right-line', enabled: true, action: toggleDetailsPane },
                { id: 'trash', label: i18n.t('command_toggle_trash'), icon: 'ri-delete-bin-7-line', enabled: true, action: toggleTrash },
                { id: 'grid', label: i18n.t('command_grid_view'), icon: 'ri-grid-fill', enabled: store.viewMode !== 'grid', reason: unavailable, action: () => store.toggleViewMode('grid') },
                { id: 'list', label: i18n.t('command_list_view'), icon: 'ri-list-check', enabled: store.viewMode !== 'list', reason: unavailable, action: () => store.toggleViewMode('list') },
                { id: 'theme', label: i18n.t('command_toggle_theme'), icon: 'ri-contrast-2-line', enabled: true, action: toggleTheme },
                { id: 'profile', label: i18n.t('command_open_profile'), icon: 'ri-user-settings-line', enabled: true, action: openProfile },
                { id: 'help', label: i18n.t('help'), icon: 'ri-question-line', shortcut: '?', enabled: true, action: openHelp },
                { id: 'admin-console', label: i18n.t('command_open_admin_console'), icon: 'ri-settings-3-line', enabled: isAdmin.value, reason: unavailable, action: () => { window.location.href = Api.route('admin'); } }
            ];
        });
        const filteredCommandActions = computed(() => {
            const q = commandPaletteQuery.value.trim().toLowerCase();
            if (q) {
                const matches = commandActions.value.filter((command) => command.label.toLowerCase().includes(q));
                return [...matches].sort((a, b) => Number(b.enabled) - Number(a.enabled));
            }
            return commandActions.value.filter((command) => command.enabled);
        });
        const commandPaletteHiddenUnavailable = computed(() => {
            if (commandPaletteQuery.value.trim()) return 0;
            return commandActions.value.filter((command) => !command.enabled).length;
        });
        const commandPaletteActiveId = computed(() => {
            const command = filteredCommandActions.value[commandPaletteSelectedIndex.value];
            return command ? 'command-option-' + command.id : null;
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
                crumbs.push({ name: part, path: current });
            }
            return crumbs;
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
            return detailsItem.value.is_shared ? i18n.t('share_status_shared') : i18n.t('share_status_private');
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
        const commandPaletteTooltip = computed(() => `${i18n.t('command_palette')} (${shortcutModifier}+K)`);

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

        const i18nText = (key, fallback, params = {}) => {
            const value = i18n.t(key, params);
            return value === key ? fallback : value;
        };
        const showToast = (title, icon = 'success', timer = 2600) => {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon,
                title,
                showConfirmButton: false,
                timer,
                timerProgressBar: true
            });
        };
        const friendlyTypeLabel = (file) => {
            if (!file) return '';
            if (file.isBulk || file.type === 'multiple') return i18n.t('multiple_items');
            if (file.type === 'dir') return i18n.t('folder_type');
            const ext = String(file.extension || (file.name && file.name.includes('.') ? file.name.split('.').pop() : '') || '').toLowerCase();
            const kinds = [
                [['txt', 'log'], 'file_kind_text', 'Text document'],
                [['md', 'markdown'], 'file_kind_markdown', 'Markdown document'],
                [['pdf'], 'file_kind_pdf', 'PDF document'],
                [['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'], 'file_kind_image', 'Image'],
                [['mp4', 'webm', 'mov', 'ogv', 'mkv'], 'file_kind_video', 'Video'],
                [['mp3', 'wav', 'ogg', 'flac', 'm4a'], 'file_kind_audio', 'Audio'],
                [['zip', 'tar', 'gz', 'rar', '7z'], 'file_kind_archive', 'Archive'],
                [['csv', 'xls', 'xlsx', 'ods'], 'file_kind_spreadsheet', 'Spreadsheet'],
                [['doc', 'docx', 'odt', 'rtf'], 'file_kind_document', 'Document'],
                [['php', 'js', 'css', 'html', 'json', 'xml', 'sql', 'py', 'rb', 'sh', 'ts'], 'file_kind_code', 'Source code']
            ];
            for (const [exts, key, fallback] of kinds) {
                if (exts.includes(ext)) {
                    const label = i18nText(key, fallback);
                    return ext ? `${label} (.${ext})` : label;
                }
            }
            if (file.mime && !/^application\/octet-stream$/i.test(file.mime)) {
                return ext ? `${file.mime} (.${ext})` : file.mime;
            }
            return ext ? `${i18nText('file_kind_file', 'File')} (.${ext})` : i18nText('file_kind_file', 'File');
        };
        const friendlyPermissions = (mode) => {
            const raw = String(mode || '').trim();
            if (!/^[0-7]{3,4}$/.test(raw)) return raw || '—';
            const digits = raw.slice(-3).split('').map(Number);
            const roles = [
                [i18nText('perm_owner', 'Owner'), digits[0]],
                [i18nText('perm_group', 'Group'), digits[1]],
                [i18nText('perm_others', 'Others'), digits[2]]
            ];
            const labels = {
                4: i18nText('perm_read', 'Read'),
                2: i18nText('perm_write', 'Write'),
                1: i18nText('perm_execute', 'Execute')
            };
            return roles.map(([role, digit]) => {
                const actions = [4, 2, 1].filter((bit) => (digit & bit) !== 0).map((bit) => labels[bit]);
                return `${role}: ${actions.length ? actions.join(', ') : i18nText('perm_none', 'None')}`;
            }).join(' · ');
        };
        const trashExpiryLabel = (file) => {
            const deletedAt = Number(file && (file.deletedAt || file.mtime)) || 0;
            if (!deletedAt) return '';
            const remaining = Math.ceil((deletedAt + 30 * 86400 - Math.floor(Date.now() / 1000)) / 86400);
            if (remaining <= 0) return i18nText('trash_expired', 'Retention expired');
            if (remaining === 1) return i18nText('trash_expires_in_one', 'Expires in 1 day');
            return i18nText('trash_expires_in', 'Expires in {days} days', { days: remaining });
        };

        // --- Helpers ---
        const isImage = (f) => supports(f, 'thumbnail') && f.type !== 'dir' && ['jpg','jpeg','png','gif','webp','svg'].includes(f.extension?.toLowerCase());
        const isArchive = (f) => f.type !== 'dir' && ['zip','tar','gz'].includes(f.extension?.toLowerCase());
        const getThumbUrl = (f) => (window.routeBaseUrl || window.baseUrl) + 'api/thumb?path=' + encodeURIComponent(f.path);
        const formatSize = (b) => {
            if (b === 0 || !b) return b === 0 ? '' : '-';
            const k = 1024, sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
            const i = Math.floor(Math.log(b) / Math.log(k));
            return parseFloat((b / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        };
        const formatDate = (t) => t ? i18n.formatDate(t) : '-';
        // Phones hide the size and date columns, so rows carry both in a second line.
        const mobileMetaLine = (file) => [
            file.type === 'dir' ? '' : formatSize(file.size),
            file.mtime ? i18n.formatDate(file.mtime, { timeStyle: 'short' }) : '',
        ].filter(Boolean).join(' · ');
        const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        // Icon + colour family per file kind. `ft-*` classes map to the categorical palette in app-experience.css.
        const FILE_KINDS = [
            { kind: 'image', icon: 'ri-image-fill', exts: ['jpg','jpeg','png','gif','svg','webp','bmp','ico','avif','heic','tif','tiff'] },
            { kind: 'video', icon: 'ri-movie-fill', exts: ['mp4','webm','mov','mkv','avi','m4v'] },
            { kind: 'audio', icon: 'ri-music-2-fill', exts: ['mp3','wav','ogg','flac','m4a','aac','opus'] },
            { kind: 'pdf', icon: 'ri-file-pdf-2-fill', exts: ['pdf'] },
            { kind: 'archive', icon: 'ri-file-zip-fill', exts: ['zip','tar','gz','tgz','rar','7z','bz2','xz'] },
            { kind: 'doc', icon: 'ri-file-word-2-fill', exts: ['doc','docx','odt','rtf','pages'] },
            { kind: 'sheet', icon: 'ri-file-excel-2-fill', exts: ['xls','xlsx','ods','csv','tsv','numbers'] },
            { kind: 'slides', icon: 'ri-file-ppt-2-fill', exts: ['ppt','pptx','odp','key'] },
            { kind: 'code', icon: 'ri-code-s-slash-fill', exts: ['php','js','mjs','ts','css','scss','html','htm','json','xml','sql','sh','py','rb','go','java','c','h','cpp','vue','yml','yaml','ini','conf','toml','env','htaccess','gitignore'] },
            { kind: 'text', icon: 'ri-file-text-fill', exts: ['txt','md','markdown','log','rst'] },
        ];
        const fileKind = (f) => {
            const ext = String(f?.extension || '').toLowerCase();
            return FILE_KINDS.find((entry) => entry.exts.includes(ext)) || { kind: 'other', icon: 'ri-file-3-fill' };
        };
        const getIcon = (f) => {
            if (f.is_mount && f.is_external) {
                if (f.mount_type === 'ftp' || f.mount_type === 'ssh2') return 'ri-cloud-fill ft ft-mount-remote';
                return 'ri-hard-drive-2-fill ft ft-mount';
            }
            if (f.type === 'dir') {
                const color = store.folderColor(f.path);
                return 'ri-folder-fill folder-icon' + (color ? ' folder-c-' + color : '');
            }
            const { kind, icon } = fileKind(f);
            return icon + ' ft ft-' + kind;
        };

        // --- Folder colour labels ---
        const folderColorOptions = computed(() => [
            { key: '', label: i18nText('folder_color_default', 'Default') },
            ...FOLDER_COLORS.map((key) => ({ key, label: i18nText('folder_color_' + key, key) }))
        ]);
        const folderColorOf = (f) => (f && f.type === 'dir' ? store.folderColor(f.path) : '');
        const setFolderColor = (f, color) => {
            if (!f || f.type !== 'dir' || !f.path) return;
            hideContextMenu();
            store.updateFolderColor(f.path, color).catch((e) => Swal.fire(i18n.t('error'), e.message, 'error'));
        };

        // --- UI & Theme ---
        const applyTheme = () => {
            let t = theme.value;
            if (t === 'auto') t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-bs-theme', t);
            if (aceEditor) aceEditor.setTheme(t === 'dark' ? "ace/theme/monokai" : "ace/theme/chrome");
        };
        const setTheme = (t) => { theme.value = t; localStorage.setItem('extplorer_theme', t); applyTheme(); };
        const toggleTheme = () => { const next = { 'auto': 'light', 'light': 'dark', 'dark': 'auto' }; setTheme(next[theme.value]); };

        // --- Trash Actions ---
        const toggleTrash = () => {
            if (store.isTrashMode) {
                store.exitTrash();
            } else {
                store.loadTrash();
                closeOffcanvas();
            }
        };

        const restoreSelected = async () => {
            if (!store.selectedItems.length) return;
            try {
                store.isLoading = true;
                for (const item of store.selectedItems) {
                    await Api.post('trash/restore', { id: item.id });
                }
                store.loadTrash();
                Swal.fire(i18n.t('restored') || 'Restored', '', 'success');
            } catch(e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            finally { store.isLoading = false; }
        };

        const restoreTrashItem = async (item) => {
            if (!item || !item.id) return;
            try {
                store.isLoading = true;
                await Api.post('trash/restore', { id: item.id });
                await store.loadTrash();
                showToast(i18n.t('restored') || 'Restored');
            } catch (e) {
                Swal.fire(i18n.t('error'), e.message, 'error');
            } finally {
                store.isLoading = false;
            }
        };

        const confirmDialog = async (title, text, confirmButtonText, danger = false) => {
            const result = await Swal.fire({
                icon: 'warning',
                title,
                text,
                showCancelButton: true,
                showCloseButton: true,
                confirmButtonText,
                cancelButtonText: i18n.t('cancel'),
                focusCancel: true,
                ...(danger ? { confirmButtonColor: '#b02a37' } : {})
            });
            return Boolean(result.isConfirmed);
        };

        const showUndoToast = (message, undo) => {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: message,
                showConfirmButton: true,
                confirmButtonText: i18n.t('undo'),
                timer: 6000,
                timerProgressBar: true
            }).then(async (result) => {
                if (!result.isConfirmed || typeof undo !== 'function') return;
                try { await undo(); }
                catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            });
        };

        const deletePermanent = async () => {
            if (!store.selectedItems.length) return;
            const target = selectedTargetSummary();
            const confirmed = await confirmDialog(
                i18n.t('confirm_delete_permanent_title'),
                i18n.t('confirm_delete_permanent_text', { target }),
                i18n.t('confirm_delete_permanent_button'),
                true
            );
            if (!confirmed) return;
            try {
                store.isLoading = true;
                for (const item of store.selectedItems) {
                    await Api.post('trash/delete', { id: item.id });
                }
                store.loadTrash();
            } catch(e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            finally { store.isLoading = false; }
        };

        const emptyTrash = async () => {
            if (!store.trashItems.length) return;
            const confirmed = await confirmDialog(
                i18n.t('confirm_empty_trash_title'),
                i18n.t('confirm_empty_trash_text', { count: store.trashItems.length }),
                i18n.t('confirm_empty_trash_button'),
                true
            );
            if (!confirmed) return;
            try {
                await Api.post('trash/empty', {});
                store.loadTrash();
            } catch(e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
        };

        // --- Core Actions ---
        const reload = () => store.reload();
        const goUp = () => { if (!store.isLoading && store.cwd) { const p = store.cwd.split('/'); p.pop(); store.loadPath(p.join('/')); } };
        const toggleDetailsPane = () => {
            detailsPaneOpen.value = !detailsPaneOpen.value;
            localStorage.setItem('extplorer_details_pane', detailsPaneOpen.value ? 'true' : 'false');
        };
        const closeDetailsPane = () => {
            detailsPaneOpen.value = false;
            localStorage.setItem('extplorer_details_pane', 'false');
        };
        const toggleBookmark = (file) => {
            store.toggleBookmark(file);
        };
        const focusSearch = () => {
            if (store.isTrashMode) return;
            if (window.matchMedia && window.matchMedia('(max-width: 575.98px)').matches) {
                openMobileSearch();
                return;
            }
            const input = document.getElementById('navbarSearchInput');
            if (input) {
                input.focus();
                input.select();
            }
        };
        const openMobileSearch = () => {
            mobileSearchOpen.value = true;
            nextTick(() => {
                const input = document.getElementById('mobileSearchInput');
                if (input) {
                    input.focus();
                    input.select();
                }
            });
        };
        const closeMobileSearch = () => { mobileSearchOpen.value = false; };
        const runSearch = () => {
            if (store.isTrashMode) return;
            if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
            store.performSearch(store.searchQuery.trim());
        };
        const onSearchInput = () => {
            if (store.isTrashMode) return;
            if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
            const query = store.searchQuery.trim();
            if (!query) {
                store.performSearch('');
                return;
            }
            searchTimer = setTimeout(() => {
                searchTimer = null;
                store.performSearch(store.searchQuery.trim());
            }, 250);
        };
        const clearSearch = () => {
            if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
            store.searchQuery = '';
            if (store.isTrashMode) {
                store.loadTrash();
                return;
            }
            store.performSearch('');
        };
        const dismissEmailSetup = () => {
            emailSetupDismissed.value = true;
            try { localStorage.setItem('extplorer_email_setup_dismissed', '1'); } catch (e) { /* ignore */ }
        };
        const openHelp = async () => {
            const rows = [
                [i18n.t('shortcut_command_palette'), `${shortcutModifier}+K`],
                [i18n.t('shortcut_search'), '/'],
                [i18n.t('shortcut_rename'), 'F2'],
                [i18n.t('shortcut_edit'), 'E'],
                [i18n.t('shortcut_delete'), 'Delete'],
                [i18n.t('shortcut_select_all'), `${shortcutModifier}+A`],
                [i18n.t('shortcut_open'), 'Enter'],
                [i18n.t('shortcut_escape'), 'Esc'],
                [i18n.t('shortcut_save'), `${shortcutModifier}+S`],
                [i18n.t('shortcut_help'), '?']
            ];
            const el = (tag, className, text) => {
                const node = document.createElement(tag);
                if (className) node.className = className;
                if (text !== undefined) node.textContent = text;
                return node;
            };
            const quickStart = [
                [i18n.t('help_quick_upload_title'), i18n.t('help_quick_upload_desc')],
                [i18n.t('help_quick_share_title'), i18n.t('help_quick_share_desc')],
                [i18n.t('help_quick_trash_title'), i18n.t('help_quick_trash_desc')],
                [i18n.t('help_quick_shortcuts_title'), i18n.t('help_quick_shortcuts_desc')]
            ];
            const concepts = [
                i18n.t('help_concept_permissions'),
                i18n.t('help_concept_share'),
                i18n.t('help_concept_webdav'),
                i18n.t('help_concept_trash')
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
            const docs = el('a', '', i18n.t('open_documentation'));
            docs.href = 'https://github.com/soerennb/extplorer/blob/main/docs/user-guide.md';
            docs.target = '_blank';
            docs.rel = 'noopener noreferrer';
            const docsLine = el('p', 'small mb-0');
            docsLine.append(docs);
            content.append(table, docsLine);
            await Swal.fire({
                title: i18n.t('help_title') || i18n.t('keyboard_shortcuts'),
                showCloseButton: true,
                html: content,
                confirmButtonText: i18n.t('close')
            });
        };
        const openCommandPalette = () => {
            if (commandPaletteOpen.value) return;
            const active = document.activeElement;
            commandPaletteReturnFocus = active && typeof active.focus === 'function' ? active : null;
            commandPaletteOpen.value = true;
            commandPaletteQuery.value = '';
            commandPaletteSelectedIndex.value = 0;
            nextTick(() => commandPaletteInput.value && commandPaletteInput.value.focus());
        };
        const closeCommandPalette = (restoreFocus = true) => {
            if (!commandPaletteOpen.value) return;
            commandPaletteOpen.value = false;
            const target = commandPaletteReturnFocus;
            commandPaletteReturnFocus = null;
            if (restoreFocus && target && typeof target.focus === 'function' && document.contains(target)) {
                nextTick(() => target.focus());
            }
        };
        const moveCommandSelection = (delta) => {
            const total = filteredCommandActions.value.length;
            if (!total) return;
            commandPaletteSelectedIndex.value = (commandPaletteSelectedIndex.value + delta + total) % total;
            nextTick(() => {
                const option = document.getElementById(commandPaletteActiveId.value || '');
                if (option && typeof option.scrollIntoView === 'function') option.scrollIntoView({ block: 'nearest' });
            });
        };
        const runCommand = (command) => {
            if (!command || !command.enabled) return;
            closeCommandPalette(false);
            command.action();
        };
        const runSelectedCommand = () => {
            const commands = filteredCommandActions.value;
            if (!commands.length) return;
            const preferred = commands[commandPaletteSelectedIndex.value];
            const command = preferred && preferred.enabled ? preferred : commands.find((item) => item.enabled);
            runCommand(command);
        };
        const openMobileActions = () => { mobileActionsOpen.value = true; };
        const closeMobileActions = () => { mobileActionsOpen.value = false; };
        const openSharedLinks = () => { closeMobileActions(); return withDialog('sharedLinksModal', (dialog) => dialog.open()); };
        const openShareFromRecord = (share) => {
            if (!share || !share.path) return;
            if (sharedLinksModal.value && typeof sharedLinksModal.value.close === 'function') sharedLinksModal.value.close();
            const parts = String(share.path).split('/');
            const file = { name: parts[parts.length - 1] || share.path, path: share.path, type: share.type || 'file' };
            nextTick(() => withDialog('shareModal', (dialog) => dialog.open(file)));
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

        const handleItemClick = (e, file) => {
            if (e.shiftKey && store.selectedItems.length > 0) {
                store.selectRange(store.selectedItems[store.selectedItems.length - 1], file, filteredFiles.value);
            } else if (store.selectionMode || e.ctrlKey || e.metaKey) {
                store.toggleSelection(file);
            } else {
                store.selectedItems = [file];
            }
            hideContextMenu();
        };

        // Roving tab stop: only one file item is in the tab order, arrow keys move between items.
        const isTabStop = (file, index) => {
            const selected = store.selectedItems[0];
            if (selected && filteredFiles.value.includes(selected)) return selected === file;
            return index === 0;
        };
        const moveItemFocus = (event, direction) => {
            const container = event.currentTarget.closest('.grid-view, .list-view');
            const items = [...container.querySelectorAll('[data-testid="file-item"]')];
            let step = direction === 'next' || direction === 'down' ? 1 : -1;
            if (store.viewMode === 'grid' && (direction === 'down' || direction === 'up')) {
                step *= getComputedStyle(container).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
            }
            const target = items[items.indexOf(event.currentTarget) + step];
            if (!target) return;
            const targetKey = target.dataset.filePath || target.dataset.fileName || '';
            const file = filteredFiles.value.find((item) => (item.path || item.originalPath || item.name) === targetKey);
            if (file) store.selectedItems = [file];
            target.focus();
        };

        const changePage = (d) => { const n = store.pagination.page + d; if (n > 0 && n <= totalPages.value) store.loadPath(store.cwd, n); };
        const goToPage = (n) => { if (n > 0 && n <= totalPages.value) store.loadPath(store.cwd, n); };
        const setPageSize = (event) => {
            const next = Number(event.target.value) || store.pagination.pageSize;
            if (next === store.pagination.pageSize) return;
            store.setPageSize(next);
        };

        // Opening one of these files goes straight to the editor; the wider list can be edited on request.
        const TEXT_OPEN_EXTENSIONS = ['php','js','css','html','json','xml','txt','md','sql','gitignore','env'];
        const EDITABLE_EXTENSIONS = [...TEXT_OPEN_EXTENSIONS,
            'htm','mjs','ts','scss','less','vue','svg','csv','tsv','log','markdown','rst','yml','yaml','toml','ini','conf','cfg',
            'htaccess','sh','py','rb','go','java','c','h','cpp','properties','editorconfig','tpl','twig','phtml'];
        const canWrite = () => {
            const perms = window.userPermissions || [];
            return perms.includes('*') || perms.includes('write');
        };
        const isEditable = (file) => Boolean(file)
            && file.type !== 'dir'
            && !store.isTrashMode
            && EDITABLE_EXTENSIONS.includes(String(file.extension || '').toLowerCase())
            && supports(file, 'edit')
            && canWrite();
        const EDITOR_MODES = { php: 'php', phtml: 'php', js: 'javascript', mjs: 'javascript', ts: 'javascript', vue: 'html', html: 'html', htm: 'html', twig: 'html', tpl: 'html', css: 'css', scss: 'css', less: 'css', json: 'json', xml: 'xml', svg: 'xml', md: 'markdown', markdown: 'markdown', sql: 'sql' };

        const editSelected = () => {
            if (store.selectedItems.length === 1 && isEditable(store.selectedItems[0])) openEditor(store.selectedItems[0]);
        };

        const open = async (file) => {
            if (file.type === 'dir') {
                store.loadPath(file.path);
                closeOffcanvas();
            } else {
                const ext = file.extension?.toLowerCase();
                if (TEXT_OPEN_EXTENSIONS.includes(ext)) {
                    await openEditor(file);
                } else if (isPreviewable(file)) {
                    openPreview(file);
                    closeOffcanvas();
                } else Swal.fire(i18n.t('shared_preview') || 'Preview', i18n.t('preview_not_supported') || 'Preview not supported for this file type.', 'info');
            }
        };

        const openEditor = async (file) => {
            const ext = file.extension?.toLowerCase();
            try {
                editorLoading.value = true;
                editorDirty.value = false;
                editorAllowClose = false;
                editorSaveStatus.value = '';
                const [res] = await Promise.all([Api.get('content', { path: file.path }), LazyAssets.ace()]);
                store.addToRecent(file);
                editorFile.value = file;
                editorModal.show();
                const setContent = () => {
                    if (!aceEditor) return;
                    editorSuppressChange = true;
                    editorLoadedValue = res.content;
                    aceEditor.setValue(res.content, -1);
                    aceEditor.session.setMode("ace/mode/" + (EDITOR_MODES[ext] || 'text'));
                    editorSuppressChange = false;
                    editorDirty.value = false;
                    editorLoading.value = false;
                    applyEditorAccessibility(res.name || file.name);
                    if (editorModal && editorModal._element) aceEditor.resize();
                };
                if (aceEditor) setContent();
                else document.getElementById('editorModal').addEventListener('shown.bs.modal', setContent, { once: true });
            } catch(e) { editorLoading.value = false; Swal.fire(i18n.t('error'), e.message, 'error'); }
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
            if (!supports(editorFile.value, 'edit')) return;
            if (!editorFile.value || !aceEditor) return;
            try {
                await Api.post('save', { path: editorFile.value.path, content: aceEditor.getValue() });
                editorLoadedValue = aceEditor.getValue();
                editorDirty.value = false;
                editorAllowClose = true;
                editorSaveStatus.value = i18n.t('saved');
                editorModal.hide();
                Swal.fire(i18n.t('saved'), '', 'success');
                reload();
            } catch(e) { editorSaveStatus.value = e.message || i18n.t('error'); Swal.fire(i18n.t('error'), e.message, 'error'); }
        };

        // --- File Operations ---
        const validateEntryName = (value) => {
            const trimmed = String(value ?? '').trim();
            if (!trimmed) return i18n.t('invalid_name_required');
            if (trimmed === '.' || trimmed === '..') return i18n.t('invalid_name_special');
            if (/[\/\\\x00-\x1f]/.test(trimmed)) return i18n.t('invalid_name_chars');
            return null;
        };

        const promptName = async ({ title, label, inputValue = '', confirmText = i18n.t('create'), context = '' }) => {
            const options = {
                title,
                input: 'text',
                inputLabel: label,
                inputValue,
                inputAttributes: { 'aria-label': label, autocomplete: 'off' },
                showCancelButton: true,
                showCloseButton: true,
                confirmButtonText: confirmText,
                cancelButtonText: i18n.t('cancel'),
                inputValidator: (value) => validateEntryName(value)
            };
            if (context) {
                options.html = `<div class="small text-muted mb-2">${escapeHtml(context)}</div>`;
            }
            const result = await Swal.fire(options);
            return result.isConfirmed ? String(result.value ?? '').trim() : null;
        };

        const createFolder = async () => {
            if (store.isLoading) return;
            const target = store.cwd;
            const name = await promptName({
                title: i18n.t('new_folder'),
                label: i18n.t('input_folder_name'),
                context: i18n.t('destination_folder', { path: '/' + (target || '') })
            });
            if (name) {
                try { await Api.post('mkdir', { path: target ? target + '/' + name : name }); reload(); store.refreshTree(); }
                catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            }
        };

        const deleteSelected = async () => {
            if (!store.selectedItems.length || !store.selectedItems.every(f => supports(f, 'trash'))) return;
            const target = selectedTargetSummary();
            const confirmed = await confirmDialog(
                i18n.t('confirm_move_trash_title'),
                i18n.t('confirm_move_trash_text', { target }),
                i18n.t('confirm_move_trash_button')
            );
            if (!confirmed) return;
            try {
                const trashIds = [];
                for (const f of store.selectedItems) {
                    const res = await Api.post('rm', { path: f.path });
                    if (res && res.trash_id) trashIds.push(res.trash_id);
                }
                reload();
                store.refreshTree();
                store.selectedItems = [];
                store.selectionMode = false;
                if (trashIds.length) {
                    showUndoToast(i18nText('moved_to_trash', 'Moved to Recycle Bin.'), async () => {
                        for (const id of trashIds) await Api.post('trash/restore', { id });
                        await reload();
                        store.refreshTree();
                    });
                }
            } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
        };

        const renameSelected = async () => {
            if (store.selectedItems.length !== 1) return;
            const file = store.selectedItems[0];
            const newName = await promptName({
                title: i18n.t('rename'),
                label: i18n.t('input_rename'),
                inputValue: file.name,
                confirmText: i18n.t('rename'),
                context: i18n.t('destination_folder', { path: '/' + (store.cwd || '') })
            });
            if (newName && newName !== file.name) {
                const targetPath = (store.cwd ? store.cwd + '/' : '') + newName;
                try {
                    await Api.post('mv', { from: file.path, to: targetPath });
                    store.moveFolderColors(file.path, targetPath);
                    reload();
                    store.refreshTree();
                    store.selectedItems = [];
                    showUndoToast(i18n.t('renamed'), async () => {
                        await Api.post('mv', { from: targetPath, to: file.path });
                        store.moveFolderColors(targetPath, file.path);
                        reload();
                        store.refreshTree();
                    });
                } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            }
        };

        const uploadFile = () => {
            if (!store.isLoading && canUploadHere.value) withDialog('uploadModal', (dialog) => dialog.open());
        };

        const performUpload = async (files, targetPath = null, silent = false) => {
            const path = targetPath !== null ? targetPath : store.cwd;
            try {
                if (!silent) {
                    store.isLoading = true;
                    store.uploadTotal = files.length;
                    store.uploadCurrent = 0;
                }
                for (let file of files) {
                    store.uploadFileName = file.name;
                    store.uploadProgress = 0;
                    await FileUploadClient.upload(file, {
                        path, relativePath: file.webkitRelativePath || '',
                        onProgress: (fraction) => { store.uploadProgress = Math.round(fraction * 100); }
                    });
                    store.uploadCurrent++;
                }
                if (!silent) {
                    reload();
                    store.refreshTree();
                    showToast(i18n.t('uploaded') || 'Uploaded!');
                }
            } catch (e) {
                if (!silent) Swal.fire(i18n.t('error'), e.message, 'error');
                throw e; // Rethrow to let caller know
            }
            finally {
                if (!silent) {
                    store.isLoading = false;
                    resetUploadProgress();
                }
            }
        };

        const resetUploadProgress = () => {
            setTimeout(() => {
                store.uploadProgress = 0;
                store.uploadCurrent = 0;
                store.uploadTotal = 0;
                store.uploadFileName = '';
            }, 1000);
        };

        const copySelected = () => { if (store.selectedItems.length) { store.clipboard.items = [...store.selectedItems]; store.clipboard.mode = 'copy'; } };
        const cutSelected = () => { if (store.selectedItems.length) { store.clipboard.items = [...store.selectedItems]; store.clipboard.mode = 'cut'; } };
        const paste = async () => {
            if (store.isLoading || !store.clipboard.items.length) return;
            const target = store.cwd;
            const generation = store.navigationGeneration;
            const mode = store.clipboard.mode;
            const movedItems = mode === 'cut' ? [...store.clipboard.items] : [];
            try {
                store.isLoading = true;
                for (const file of store.clipboard.items) {
                    const to = (target ? target + '/' : '') + file.name;
                    await Api.post(mode === 'copy' ? 'cp' : 'mv', { from: file.path, to });
                    if (mode !== 'copy') store.moveFolderColors(file.path, to);
                }
                if (mode === 'cut') { store.clipboard.items = []; store.clipboard.mode = null; }
                await reload();
                if (movedItems.length) {
                    showUndoToast(i18n.t('moved'), async () => {
                        for (const file of movedItems) {
                            await Api.post('mv', { from: (target ? target + '/' : '') + file.name, to: file.path });
                            store.moveFolderColors((target ? target + '/' : '') + file.name, file.path);
                        }
                        await reload();
                        store.refreshTree();
                    });
                } else {
                    Swal.fire(i18n.t('success'), '', 'success');
                }
            } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            finally { if (store.navigationGeneration === generation) store.isLoading = false; }
        };

        const downloadSelected = () => {
            if (store.selectedItems.length === 1) window.location.href = (window.routeBaseUrl || window.baseUrl) + 'api/download?path=' + encodeURIComponent(store.selectedItems[0].path);
        };

        const createArchive = async () => {
            if (!store.selectedItems.length) return;
            const name = await promptName({
                title: i18n.t('archive'),
                label: i18n.t('input_archive_name'),
                inputValue: 'archive.zip',
                context: i18n.t('destination_folder', { path: '/' + (store.cwd || '') })
            });
            if (name) {
                const archivePath = (store.cwd ? store.cwd + '/' : '') + name;
                try {
                    await Api.post('archive', { paths: store.selectedItems.map(f => f.path), name, cwd: store.cwd });
                    reload();
                    store.refreshTree();
                    showUndoToast(i18n.t('archived'), async () => {
                        await Api.post('rm', { path: archivePath });
                        reload();
                        store.refreshTree();
                    });
                } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            }
        };

        const extractArchive = async () => {
            if (store.selectedItems.length === 1) {
                try { await Api.post('extract', { path: store.selectedItems[0].path, cwd: store.cwd }); reload(); store.refreshTree(); }
                catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            }
        };

        const chmodSelected = async () => {
            if (!store.selectedItems.length) return;
            const previousModes = store.selectedItems.map((item) => ({ path: item.path, mode: String(item.perms || '') }));
            const rawCurrent = String(store.selectedItems[0].perms || '755');
            const currentMode = /^[0-7]{3,4}$/.test(rawCurrent) ? rawCurrent : '755';
            const tOr = (key, fallback, params = {}) => {
                const value = i18n.t(key, params);
                return value === key ? fallback : value;
            };
            const e = (value) => escapeHtml(value);
            const label = e(tOr('octal_mode', 'Permissions (octal)'));
            const roleLabels = {
                owner: tOr('perm_owner', 'Owner'),
                group: tOr('perm_group', 'Group'),
                others: tOr('perm_others', 'Others')
            };
            const actionLabels = {
                read: tOr('perm_read', 'Read'),
                write: tOr('perm_write', 'Write'),
                execute: tOr('perm_execute', 'Execute')
            };
            const gridRows = Object.keys(roleLabels).map((role) => {
                const cells = Object.keys(actionLabels).map((action) => {
                    const aria = e(`${roleLabels[role]} ${actionLabels[action]}`);
                    return `<td><input class="form-check-input" type="checkbox" id="swal-perm-${role}-${action}" data-perm-role="${role}" data-perm-action="${action}" aria-label="${aria}"></td>`;
                }).join('');
                return `<tr><th class="text-start small fw-semibold">${e(roleLabels[role])}</th>${cells}</tr>`;
            }).join('');
            const html = `<div class="text-start">` +
                `<div class="row g-2 align-items-end mb-3">` +
                `<div class="col-7">` +
                `<label for="swal-perms-mode" class="form-label small fw-semibold">${label}</label>` +
                `<input id="swal-perms-mode" class="form-control form-control-sm" inputmode="numeric" autocomplete="off" aria-label="${label}">` +
                `</div>` +
                `<div class="col-5">` +
                `<div class="form-label small fw-semibold">${e(tOr('perm_presets', 'Presets'))}</div>` +
                `<div class="btn-group btn-group-sm w-100" role="group" aria-label="${e(tOr('perm_presets', 'Presets'))}">` +
                `<button type="button" class="btn btn-outline-secondary" data-perm-preset="644">644</button>` +
                `<button type="button" class="btn btn-outline-secondary" data-perm-preset="755">755</button>` +
                `<button type="button" class="btn btn-outline-secondary" data-perm-preset="700">700</button>` +
                `</div></div></div>` +
                `<table class="table table-sm small mb-2"><thead><tr><th></th><th>${e(actionLabels.read)}</th><th>${e(actionLabels.write)}</th><th>${e(actionLabels.execute)}</th></tr></thead><tbody>${gridRows}</tbody></table>` +
                `<div class="form-text text-start" id="swal-perms-preview" aria-live="polite"></div>` +
                `<div class="form-text text-start">${e(tOr('current_mode', 'Current mode: {mode}', { mode: currentMode }))}</div>` +
                `<div class="form-text text-start">${e(tOr('permissions_help', 'Three octal digits such as 755 (owner, group, others).'))}</div>` +
                `<div class="form-check mt-2 text-start"><input class="form-check-input" type="checkbox" id="swal-perms-recursive"><label class="form-check-label" for="swal-perms-recursive">${e(tOr('apply_recursively', 'Apply recursively'))}</label></div>` +
                `</div>`;
            const result = await Swal.fire({
                title: tOr('perms', 'Permissions'),
                html,
                showCloseButton: true,
                didOpen: () => {
                    const input = document.getElementById('swal-perms-mode');
                    const preview = document.getElementById('swal-perms-preview');
                    const checkboxes = [...document.querySelectorAll('[data-perm-role]')];
                    const roleKeys = ['owner', 'group', 'others'];
                    const permLabel = (key) => roleLabels[key];
                    const syncPreview = () => {
                        if (!preview) return;
                        const value = String(input.value || '').trim();
                        if (!/^[0-7]{3,4}$/.test(value)) { preview.textContent = ''; return; }
                        const bits = value.slice(-3).split('').map(Number);
                        preview.textContent = bits.map((digit, index) => {
                            const letters = `${digit & 4 ? 'r' : '-'}${digit & 2 ? 'w' : '-'}${digit & 1 ? 'x' : '-'}`;
                            return `${permLabel(roleKeys[index])}: ${letters}`;
                        }).join(' · ');
                    };
                    const syncFromInput = () => {
                        if (!input) return;
                        const value = String(input.value || '').trim();
                        if (!/^[0-7]{3,4}$/.test(value)) {
                            checkboxes.forEach((cb) => { cb.checked = false; });
                            syncPreview();
                            return;
                        }
                        const bits = value.slice(-3).split('').map(Number);
                        checkboxes.forEach((cb) => {
                            const idx = roleKeys.indexOf(cb.dataset.permRole);
                            const digit = bits[idx] || 0;
                            const bit = cb.dataset.permAction === 'read' ? 4 : cb.dataset.permAction === 'write' ? 2 : 1;
                            cb.checked = Boolean(digit & bit);
                        });
                        syncPreview();
                    };
                    const syncFromCheckboxes = () => {
                        if (!input) return;
                        const leading = input.value.trim().length === 4 && /^[0-7]$/.test(input.value.trim()[0]) ? input.value.trim()[0] : '';
                        const digits = roleKeys.map((role) => {
                            let digit = 0;
                            checkboxes.filter((cb) => cb.dataset.permRole === role).forEach((cb) => {
                                if (!cb.checked) return;
                                digit += cb.dataset.permAction === 'read' ? 4 : cb.dataset.permAction === 'write' ? 2 : 1;
                            });
                            return digit;
                        }).join('');
                        input.value = leading + digits;
                        syncPreview();
                    };
                    if (input) {
                        input.addEventListener('input', syncFromInput);
                        input.value = currentMode;
                        input.focus();
                        input.select();
                    }
                    checkboxes.forEach((cb) => cb.addEventListener('change', syncFromCheckboxes));
                    document.querySelectorAll('[data-perm-preset]').forEach((btn) => btn.addEventListener('click', () => {
                        if (!input) return;
                        input.value = btn.dataset.permPreset;
                        syncFromInput();
                    }));
                    syncFromInput();
                },
                focusConfirm: false,
                showCancelButton: true,
                confirmButtonText: i18n.t('save'),
                cancelButtonText: i18n.t('cancel'),
                preConfirm: () => {
                    const mode = String(document.getElementById('swal-perms-mode')?.value || '').trim();
                    const recursive = Boolean(document.getElementById('swal-perms-recursive')?.checked);
                    if (!/^[0-7]{3,4}$/.test(mode)) {
                        Swal.showValidationMessage(i18n.t('invalid_octal_mode'));
                        return false;
                    }
                    return [mode, recursive];
                }
            });
            const form = result.value;
            if (form) {
                const [mode, recursive] = form;
                if (recursive) {
                    const confirmed = await confirmRecursiveChange(
                        i18n.t('confirm_recursive_perms_title'),
                        i18n.t('confirm_recursive_perms_text', { target: selectedTargetSummary(), mode })
                    );
                    if (!confirmed) return;
                }
                try {
                    await Api.post('chmod', { paths: store.selectedItems.map(f => f.path), mode, recursive });
                    reload();
                    store.selectedItems = [];
                    const canUndo = !recursive && previousModes.every((item) => /^[0-7]{3,4}$/.test(item.mode));
                    if (canUndo) {
                        showUndoToast(i18n.t('saved'), async () => {
                            for (const item of previousModes) {
                                await Api.post('chmod', { paths: [item.path], mode: item.mode, recursive: false });
                            }
                            await reload();
                        });
                    } else {
                        Swal.fire(i18n.t('saved'), '', 'success');
                    }
                } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            }
        };

        const showProperties = () => {
            if (!store.selectedItems.length) return;
            if (store.selectedItems.length === 1) { propFile.value = { ...store.selectedItems[0], isBulk: false }; }
            else { propFile.value = { name: store.selectedItems.length + ' items selected', path: store.cwd, size: store.selectedItems.reduce((a, f) => a + f.size, 0), mime: 'multiple', owner: '', group: '', isBulk: true, paths: store.selectedItems.map(f => f.path) }; }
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
                await Api.post('chown', data); reload(); Swal.fire(i18n.t('saved'), '', 'success');
            } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
        };

        const selectedTargetSummary = () => {
            if (store.selectedItems.length === 1) {
                return '/' + (store.selectedItems[0].path || '');
            }
            return i18n.t('target_selected_items', { count: store.selectedItems.length });
        };

        const confirmRecursiveChange = async (title, text) => {
            const result = await Swal.fire({
                icon: 'warning',
                title,
                text,
                showCancelButton: true,
                confirmButtonText: i18n.t('confirm_recursive_apply'),
                cancelButtonText: i18n.t('cancel'),
                confirmButtonColor: '#d97706'
            });
            return Boolean(result.isConfirmed);
        };

        const openShare = () => {
            const [file] = store.selectedItems;
            if (store.selectedItems.length === 1 && supports(file, 'share')) {
                withDialog('shareModal', (dialog) => dialog.open(file));
            }
        };

        const openHistory = () => {
            const [file] = store.selectedItems;
            if (store.selectedItems.length === 1 && supports(file, 'versions')) {
                withDialog('fileHistoryModal', (dialog) => dialog.open(file));
            }
        };

        const calcDirSize = async () => {
            if (!propFile.value || propFile.value.type !== 'dir') return;
            try { const res = await Api.get('dirsize', { path: propFile.value.path }); propFile.value.size = res.size; }
            catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
        };

        const diffSelected = async () => {
            if (store.selectedItems.length !== 2) return;
            try {
                store.isLoading = true;
                const [r1, r2] = await Promise.all([Api.get('content', { path: store.selectedItems[0].path }), Api.get('content', { path: store.selectedItems[1].path }), LazyAssets.diff()]);
                const udiff = Diff.createPatch(store.selectedItems[0].name, r1.content, r2.content);
                new Diff2HtmlUI(document.getElementById('diffViewer'), udiff, { drawFileList: true, matching: 'lines', outputFormat: 'side-by-side' }).draw();
                diffModal.show();
            } catch (e) { Swal.fire(i18n.t('error'), e.message, 'error'); }
            finally { store.isLoading = false; }
        };

        // --- Remote/Auth ---
        const openProfile = (tab = null) => withDialog('userProfile', (dialog) => dialog.open(tab));
        const transferAvailable = computed(() => transferCapability.value?.available === true);
        const transferSettingsUrl = computed(() => {
            if (transferCapability.value?.settings_url) return transferCapability.value.settings_url;
            return isAdmin.value ? `${window.routeBaseUrl || window.baseUrl}admin#settings/email` : '';
        });

        const loadTransferCapability = async () => {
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

        const openTransfer = async () => {
            if (!(await ensureTransferAvailable())) return;
            await withDialog('transferModal', (dialog) => dialog.open());
        };

        const openTransferWithFile = async (file) => {
            if (!(await ensureTransferAvailable())) return;
            await withDialog('transferModal', (dialog) => dialog.openWithFiles([file]));
        };

        watch(commandPaletteQuery, () => {
            commandPaletteSelectedIndex.value = 0;
        });
        const showWebDav = () => webdavModal.show();
        const copyWebDavUrl = () => {
            const i = document.getElementById('webdav_url_input'); i.select(); document.execCommand('copy');
            Swal.fire({ title: i18n.t('copied') || 'Copied!', icon: 'success', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false });
        };
        const changePassword = () => openProfile('security');

        const { dragIndicatorMode, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop } =
            useFileDragDrop(performUpload, resetUploadProgress, reload);

        const setSort = (k) => {
            if (store.sortBy === k) store.sortDesc = !store.sortDesc;
            else { store.sortBy = k; store.sortDesc = false; }
            if (!store.isTrashMode && !store.searchQuery) {
                store.loadPath(store.cwd, 1);
            }
        };

                // Touch Support

                let touchTimer = null;

                const handleTouchStart = (e, file) => {

                    touchTimer = setTimeout(() => {

                        const touch = e.touches[0];

                        showContextMenu({ clientX: touch.clientX, clientY: touch.clientY }, file);

                        touchTimer = null;

                    }, 600); // 600ms for long press

                };

                const handleTouchEnd = () => {

                    if (touchTimer) {

                        clearTimeout(touchTimer);

                        touchTimer = null;

                    }

                };

                const updateContextMenuStyle = () => {
                    const styleEl = document.getElementById('context-menu-style');
                    if (!styleEl) return;
                    if (!contextMenu.visible) {
                        styleEl.textContent = '';
                        return;
                    }
                    styleEl.textContent = `.context-menu{top:${contextMenu.y}px;left:${contextMenu.x}px;}`;
                };

        const showContextMenu = (e, f) => {
            contextMenu.visible = true;
            contextMenu.x = e.clientX;
            contextMenu.y = e.clientY;
            contextMenu.file = f;
            store.selectedItems = [f];

            // Positioning: open at the pointer, then keep the whole menu inside the viewport.
            let styleEl = document.getElementById('context-menu-style');
            if (styleEl) {
                styleEl.textContent = `.context-menu{top:${contextMenu.y}px;left:${contextMenu.x}px;}`;
            }
            Vue.nextTick(() => {
                const menu = document.querySelector('.context-menu');
                if (!menu || !styleEl || !contextMenu.visible) return;
                const margin = 8;
                const rect = menu.getBoundingClientRect();
                const x = Math.max(margin, Math.min(contextMenu.x, window.innerWidth - rect.width - margin));
                const y = Math.max(margin, Math.min(contextMenu.y, window.innerHeight - rect.height - margin));
                if (x === contextMenu.x && y === contextMenu.y) return;
                contextMenu.x = x;
                contextMenu.y = y;
                styleEl.textContent = `.context-menu{top:${y}px;left:${x}px;}`;
            });
        };
        const hideContextMenu = () => contextMenu.visible = false;
        const logout = async (provider = false) => {
            if (provider === true) {
                const result = await Swal.fire({ icon: 'info', title: i18n.t('external_logout_title'),
                    text: i18n.t('external_logout_notice'), showCancelButton: true,
                    confirmButtonText: i18n.t('external_logout_continue'), cancelButtonText: i18n.t('cancel') });
                if (!result.isConfirmed) return;
            }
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
        const cmAction = (a) => {
            hideContextMenu(); const f = contextMenu.file; if (!f) return;
            const actions = {
                'open':()=>open(f), 'download':downloadSelected, 'copy':copySelected, 'cut':cutSelected, 'paste':paste,
                'rename':renameSelected, 'perms':chmodSelected, 'properties':showProperties, 'delete':deleteSelected,
                'restore': restoreSelected, 'delete_perm': deletePermanent,
                'share': openShare, 'history': openHistory, 'edit': () => { if (isEditable(f)) openEditor(f); }
            };
            if (actions[a]) actions[a]();
        };

        // Initial Load
        onMounted(async () => {
            applyTheme();
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (theme.value === 'auto') applyTheme(); });
            const lastPath = localStorage.getItem('extplorer_last_path') || '';
            store.loadPath(lastPath);
            loadTransferCapability();

            editorModal = new bootstrap.Modal(document.getElementById('editorModal'));
            diffModal = new bootstrap.Modal(document.getElementById('diffModal'));
            propModal = new bootstrap.Modal(document.getElementById('propModal'));
            webdavModal = new bootstrap.Modal(document.getElementById('webdavModal'));

            const restoreModalFocus = (target, fallbackSelector) => {
                const fallback = document.querySelector(fallbackSelector || '[data-testid="user-menu"], [data-testid="toolbar-more-actions"], [data-testid="create-folder"]');
                const usable = target && document.contains(target) && target.getClientRects().length > 0;
                if (usable) {
                    target.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            };
            ['editorModal', 'diffModal', 'propModal', 'webdavModal'].forEach((id) => {
                const el = document.getElementById(id);
                if (!el) return;
                let opener = null;
                el.addEventListener('show.bs.modal', (event) => {
                    opener = event.relatedTarget || document.activeElement;
                });
                el.addEventListener('hidden.bs.modal', () => {
                    nextTick(() => restoreModalFocus(opener));
                });
            });

            const contentArea = document.getElementById('contentArea');
            if (contentArea) {
                const updateHeaderShadow = () => {
                    contentArea.classList.toggle('scrolled', contentArea.scrollTop > 0);
                };
                updateHeaderShadow();
                contentArea.addEventListener('scroll', updateHeaderShadow);
            }

            // Without a connection the copy in this browser stays in use.
            if (!window.forcePasswordChange) store.loadFolderColors().catch((e) => console.warn('Folder labels unavailable', e));

            nextTick(() => {
                if (window.forcePasswordChange) {
                    openProfile('security');
                    return;
                }
                const openParam = new URLSearchParams(window.location.search).get('open');
                if (openParam === 'profile') {
                    openProfile();
                    try {
                        const url = new URL(window.location.href);
                        url.searchParams.delete('open');
                        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
                    } catch (e) { /* ignore */ }
                }
            });

            window.addEventListener('keydown', (e) => {
                const t = e.target, isI = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable;
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                    e.preventDefault();
                    openCommandPalette();
                    return;
                }
                if (commandPaletteOpen.value && e.key === 'Tab') {
                    const root = document.querySelector('.command-palette');
                    if (root) {
                        const focusables = [...root.querySelectorAll('input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
                            .filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
                        if (!focusables.length) {
                            e.preventDefault();
                            return;
                        }
                        const first = focusables[0];
                        const last = focusables[focusables.length - 1];
                        const active = document.activeElement;
                        if (e.shiftKey) {
                            if (active === first || !root.contains(active)) {
                                e.preventDefault();
                                last.focus();
                            }
                        } else if (active === last || !root.contains(active)) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                    return;
                }
                if (commandPaletteOpen.value && e.key === 'Escape') {
                    e.preventDefault();
                    closeCommandPalette();
                    return;
                }
                if (mobileActionsOpen.value && e.key === 'Escape') {
                    e.preventDefault();
                    closeMobileActions();
                    return;
                }
                if (editorFile.value) {
                    // The editor's own text field has the focus while typing.
                    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
                        e.preventDefault();
                        if (editorDirty.value && !editorLoading.value) saveFile();
                        return;
                    }
                    if (!isI) return;
                }
                if (isI) return;
                if (e.key === 'Delete') { e.preventDefault(); deleteSelected(); }
                else if (e.key === 'F2') { e.preventDefault(); renameSelected(); }
                else if ((e.key === 'e' || e.key === 'E') && !e.ctrlKey && !e.metaKey && !e.altKey && store.selectedItems.length === 1 && isEditable(store.selectedItems[0])) { e.preventDefault(); editSelected(); }
                else if (e.key === 'Enter' && store.selectedItems.length === 1) { e.preventDefault(); open(store.selectedItems[0]); }
                else if (e.key === 'Escape') {
                    if (document.querySelector('.modal.show, .swal2-container')) return;
                    store.clearSelection(); hideContextMenu();
                }
                else if (e.key === '?') { e.preventDefault(); openHelp(); }
                else if (e.key === '/' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); focusSearch(); }
                else if ((e.ctrlKey || e.metaKey) && e.key === 'a') { e.preventDefault(); store.selectedItems = [...filteredFiles.value]; }
            }, true);

            const editorModalEl = document.getElementById('editorModal');
            editorModalEl.addEventListener('shown.bs.modal', () => {
                if (!aceEditor) {
                    aceEditor = ace.edit("aceEditor");
                    aceEditor.setTheme(document.documentElement.getAttribute('data-bs-theme') === 'dark' ? "ace/theme/monokai" : "ace/theme/chrome");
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

        return {
            store, i18n, t: (k, p) => i18n.t(k, p),
            commandPaletteOpen, commandPaletteQuery, commandPaletteInput, commandPaletteSelectedIndex, filteredCommandActions, commandPaletteHiddenUnavailable, commandPaletteActiveId,
            detailsPaneOpen, detailsItem, detailsShareLabel, detailsTypeLabel, detailsPermissionsLabel, currentFolderBookmark,
            mobileBreadcrumbOpen, toggleMobileBreadcrumb,
            mobileActionsOpen, openMobileActions, closeMobileActions, openSharedLinks, openShareFromRecord, sharedLinksModal,
            friendlyTypeLabel, friendlyPermissions, trashExpiryLabel, restoreTrashItem, showToast,
            goUp, goToPath, reload, closeOffcanvas, handleItemClick, isTabStop, moveItemFocus, handleTouchStart, handleTouchEnd, changePage, goToPage, setPageSize, open, saveFile, getIcon, formatSize, formatDate, mobileMetaLine, containerClass, filteredFiles, breadcrumbs,
            openCommandPalette, closeCommandPalette, moveCommandSelection, runCommand, runSelectedCommand,
            toggleDetailsPane, closeDetailsPane, toggleBookmark,
            emptyStateIcon, emptyStateTitle, emptyStateDescription,
            supports, isAdmin, canUploadHere, isEditable, editSelected, folderColorOptions, folderColorOf, setFolderColor, changePassword, theme, setTheme, toggleTheme, dialogComponents, userProfile, openProfile, shareModal, uploadModal, fileHistoryModal, transferModal, openTransfer, openTransferWithFile, openShare, openHistory,
            transferCapability, transferCapabilityLoading, transferAvailable, transferSettingsUrl, emailSetupDismissed, dismissEmailSetup,
            mobileSearchOpen, openMobileSearch, closeMobileSearch,
            runSearch, onSearchInput, clearSearch, openHelp, itemsCountLabel, editorLoading, editorDirty, editorSaveStatus, commandPaletteTooltip,
            contextMenu, showContextMenu, hideContextMenu, logout, externalLogoutEnabled: !!window.externalLogoutEnabled, cmAction,
            previewState, nextPreview, prevPreview, showWebDav, copyWebDavUrl, webDavUrl,
            dragIndicatorMode, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop,
            setSort, isImage, isArchive, getThumbUrl,
            createFolder, deleteSelected, renameSelected, uploadFile, downloadSelected, createArchive, extractArchive, chmodSelected,
            showProperties, diffSelected, copySelected, cutSelected, paste,
            editorFile, propFile, propertiesTargetSummary, saveChown, calcDirSize,
            toggleTrash, restoreSelected, deletePermanent, emptyTrash,
            username: window.username,
            baseUrl: window.baseUrl,
            routeBaseUrl: window.routeBaseUrl || window.baseUrl,
            connectionMode: window.connectionMode,
            appVersion: window.appVersion,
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
