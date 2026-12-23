/** What kind of file an entry is, how it is described and what can be done with it. */
const FileTypes = (() => {
    const { i18nText } = AppDialogs;
    const supports = (file, capability) => Boolean(file) && file.capabilities?.[capability] !== false;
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
            [['php', 'js', 'css', 'html', 'json', 'xml', 'sql', 'py', 'rb', 'sh', 'ts', 'pl', 'go', 'java', 'c', 'h', 'cpp', 'cs', 'rs', 'lua', 'bat', 'ps1', 'scss', 'less', 'yml', 'yaml'], 'file_kind_code', 'Source code']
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

    const isImage = (f) => supports(f, 'thumbnail') && !f.thumbFailed && f.type !== 'dir' && ['jpg','jpeg','png','gif','webp','svg'].includes(f.extension?.toLowerCase());
    const isArchive = (f) => f.type !== 'dir' && ['zip','tar','gz'].includes(f.extension?.toLowerCase());
    const getThumbUrl = (f) => (window.routeBaseUrl || window.baseUrl) + 'api/thumb?path=' + encodeURIComponent(f.path);
    // Empty for zero: folders carry no size of their own.
    const formatSize = (bytes) => bytes || bytes === 0 ? formatBytes(bytes, i18n.locale) : '-';
    const formatDate = (t) => t ? i18n.formatDate(t) : '-';
    const formatDateExact = (t) => t ? i18n.formatDate(t, { timeStyle: 'medium' }) : '-';
    // Phones hide the size and date columns, so rows carry both in a second line.
    const mobileMetaLine = (file) => [
        file.type === 'dir' ? '' : formatSize(file.size),
        file.mtime ? i18n.formatDate(file.mtime) : '',
    ].filter(Boolean).join(' · ');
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
        // Entries of the recycle bin only have a name.
        const ext = String(f?.extension || String(f?.name || '').split('.').slice(1).pop() || '').toLowerCase();
        return FILE_KINDS.find((entry) => entry.exts.includes(ext)) || { kind: 'other', icon: 'ri-file-3-fill' };
    };
    const getIcon = (f) => {
        if (f.type === 'dir' && StorageNames.sharedFolder(f.path)) return 'ri-folder-shared-fill folder-icon';
        if (f.is_mount && f.is_external) {
            if (['ftp', 'ftps', 'ssh2'].includes(f.mount_type)) return 'ri-cloud-fill ft ft-mount-remote';
            return 'ri-hard-drive-2-fill ft ft-mount';
        }
        if (f.type === 'dir') {
            const color = store.folderColor(f.path);
            return 'ri-folder-fill folder-icon' + (color ? ' folder-c-' + color : '');
        }
        const { kind, icon } = fileKind(f);
        return icon + ' ft ft-' + kind;
    };

    const extension = (file) => (file?.type === 'dir' ? '' : String(file?.extension || '').toLowerCase());

    const EDITABLE_EXTENSIONS = ['php','js','css','html','json','xml','txt','md','sql','gitignore','env',
        'htm','mjs','ts','scss','less','vue','svg','csv','tsv','log','markdown','rst','yml','yaml','toml','ini','conf','cfg',
        'htaccess','sh','py','rb','go','java','c','h','cpp','properties','editorconfig','tpl','twig','phtml',
        'pl','pm','lua','rs','cs','bat','cmd','ps1','bash','zsh','jsx','tsx','hpp','cc','patch','diff','dockerfile','makefile'];
    /** Some text files have a fixed name instead of an extension. */
    const textType = (file) => String(file?.extension || file?.name || '').toLowerCase();
    const isEditable = (file) => Boolean(file)
        && file.type !== 'dir'
        && !store.isTrashMode
        && EDITABLE_EXTENSIONS.includes(textType(file))
        && supports(file, 'edit')
        && hasPermission('write');
    const EDITOR_MODES = { php: 'php', phtml: 'php', js: 'javascript', mjs: 'javascript', ts: 'typescript', tsx: 'typescript', jsx: 'javascript', vue: 'html', html: 'html', htm: 'html', twig: 'html', tpl: 'html', css: 'css', scss: 'scss', less: 'less', json: 'json', xml: 'xml', svg: 'xml', md: 'markdown', markdown: 'markdown', sql: 'sql',
        py: 'python', pl: 'perl', pm: 'perl', rb: 'ruby', sh: 'sh', bash: 'sh', zsh: 'sh', env: 'sh', bat: 'batchfile', cmd: 'batchfile', ps1: 'powershell',
        yml: 'yaml', yaml: 'yaml', toml: 'toml', ini: 'ini', cfg: 'ini', properties: 'ini', editorconfig: 'ini', conf: 'nginx', htaccess: 'apache_conf',
        java: 'java', c: 'c_cpp', h: 'c_cpp', cpp: 'c_cpp', cc: 'c_cpp', hpp: 'c_cpp', cs: 'csharp', go: 'golang', rs: 'rust', lua: 'lua',
        dockerfile: 'dockerfile', makefile: 'makefile', diff: 'diff', patch: 'diff' };
    /** What the editor can highlight, by the names people know */
    const EDITOR_LANGUAGES = { apache_conf: 'Apache', batchfile: 'Batch', c_cpp: 'C / C++', csharp: 'C#', css: 'CSS', diff: 'Diff', dockerfile: 'Dockerfile', golang: 'Go',
        html: 'HTML', ini: 'INI', java: 'Java', javascript: 'JavaScript', json: 'JSON', less: 'Less', lua: 'Lua', makefile: 'Makefile', markdown: 'Markdown', nginx: 'nginx',
        perl: 'Perl', php: 'PHP', powershell: 'PowerShell', python: 'Python', ruby: 'Ruby', rust: 'Rust', scss: 'SCSS', sh: 'Shell', sql: 'SQL', toml: 'TOML',
        typescript: 'TypeScript', xml: 'XML', yaml: 'YAML' };
    // A drawing is shown as a picture; its text can be edited on request.
    const opensAsText = (file) => textType(file) !== 'svg' && EDITABLE_EXTENSIONS.includes(textType(file));
    const editorMode = (file) => EDITOR_MODES[textType(file)] || 'text';
    return {
        extension, supports, friendlyTypeLabel, friendlyPermissions, trashExpiryLabel, isImage, isArchive, getThumbUrl,
        formatSize, formatDate, formatDateExact, mobileMetaLine, getIcon, isEditable, opensAsText, editorMode, EDITOR_LANGUAGES
    };
})();
