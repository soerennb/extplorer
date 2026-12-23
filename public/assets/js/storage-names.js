/**
 * Shows the built-in storages Home and Shared in the language of the interface, and folders that others
 * share under their own names instead of the technical ones. Their paths, which
 * the server, bookmarks and links use, stay the same. Mounts cannot take these names.
 */
const StorageNames = {
    keys: { Home: 'storage_home', Shared: 'storage_shared' },
    /** A direct FTP or SFTP sign-in shows the folders of that server, which may have the same names. */
    translate(name) {
        if (!window.remoteSession && Object.hasOwn(this.keys, name)) return i18n.t(this.keys[name]);
        return this.sharedFolder(name)?.name ?? name;
    },
    /** Folder of another account behind a storage name, with name, owner and whether it is new. Null for anything else. */
    sharedFolder(name) {
        if (window.remoteSession || !/^shared-[0-9a-f]{12}$/.test(name)) return null;
        const known = typeof store === 'undefined' ? null : store.sharedFolders?.[name];
        return known || { name: i18n.t('folder_share_unnamed'), owner: '', isNew: false };
    },
    /** The name to show for an entry of the file list. */
    name(entry) {
        if (entry?.display_name) return entry.display_name;
        return entry && entry.path === entry.name ? this.translate(entry.name) : entry?.name;
    },
    /** The path to show, with a leading slash. */
    path(path) {
        const [first, ...rest] = String(path || '').replace(/^\/+/, '').split('/');
        return '/' + [this.translate(first), ...rest].join('/');
    }
};
