/**
 * Shows the built-in storages Home and Shared in the language of the interface. Their paths, which
 * the server, bookmarks and links use, stay the same. Mounts cannot take these names.
 */
const StorageNames = {
    keys: { Home: 'storage_home', Shared: 'storage_shared' },
    /** A direct FTP or SFTP sign-in shows the folders of that server, which may have the same names. */
    translate(name) {
        return !window.remoteSession && Object.hasOwn(this.keys, name) ? i18n.t(this.keys[name]) : name;
    },
    /** The name to show for an entry of the file list. */
    name(entry) {
        return entry && entry.path === entry.name ? this.translate(entry.name) : entry?.name;
    },
    /** The path to show, with a leading slash. */
    path(path) {
        const [first, ...rest] = String(path || '').replace(/^\/+/, '').split('/');
        return '/' + [this.translate(first), ...rest].join('/');
    }
};
