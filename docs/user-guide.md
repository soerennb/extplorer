# User Guide

## 1. Logging In
*   **Local:** Use the username/password provided by your administrator.
*   **FTP/SFTP:** Select "FTP" or "SFTP" from the dropdown. Enter the remote Host, Port, Username, and Password. This mode connects directly to the remote server; the local eXtplorer user database is bypassed.

## 2. File Operations
*   **Navigation:** Click folders to enter. Use the breadcrumb bar to jump back.
*   **Selection:**
    *   Click to select a file, double-click to open it. On phones and tablets a tap opens; a long press or **Select** selects.
    *   `Ctrl+Click` (Cmd+Click) for multiple selection.
    *   `Shift+Click` for range selection.
    *   With the keyboard, the arrow keys move and `Shift` extends the selection. `Ctrl` with an arrow key moves without selecting and `Space` selects. Typing goes to a name.
    *   **Download** packs several selected files and folders into one ZIP.
*   **Actions:** Right-click any file to see the context menu:
    *   **Open:** Opens files in the Editor or Viewer.
    *   **Rename:** Change file name.
    *   **Cut/Copy/Paste:** Standard clipboard operations.
    *   **Download:** Download file to your computer.
    *   **Archive:** Zip/Tar selected files.
    *   **Extract archive:** Unpacks into the current folder.
    *   **Permissions:** Change chmod (e.g., 0755).
    *   With several items, boxes with a dash mark permissions that differ. They stay as they are unless you change them.
*   **Existing names:** If a name is already taken, choose **Keep both** (the new item gets a number), **Replace** or **Skip**. **Replace** requires the delete permission. When you rename, paste, drag or create an archive on local storage, the replaced item moves to the Recycle Bin. Files replaced by an upload or an extraction, or on remote storage, cannot be restored. Extraction can use a new folder instead.
*   **Uploading:** Choose files in the upload dialog or drop files and folders on the file list. You can close the dialog during an upload; a bar above the list shows the progress and lets you cancel.
*   **Shared items:** Links and the version history follow a file or folder that is renamed or moved. Links to deleted items stop working until the item is restored; **Shared links** marks them.

## 3. The Editor
eXtplorer features a powerful code editor (Ace).
*   **Syntax Highlighting:** Automatically detects file type.
*   **Save:** `Ctrl+S` (Cmd+S). The editor stays open and shows "Saved"; closing it with unsaved changes asks first.
*   **Changed in the meantime:** If someone else changed the file after you opened it, you can save your text as a copy or overwrite the file.
*   **Search:** `Ctrl+F` (Cmd+F).

## 4. User Management (Admin Only)
Navigate to **Admin > Users**.

*   **Add User:**
    *   **Username/Password:** Credentials for login.
    *   **Role:**
        *   `admin`: Full access.
        *   `user`: Standard access (defined by the role's permissions).
        *   Your own roles, for example a read-only role.
    *   **Home Directory:** The folder inside the storage root that the user sees as Home (e.g., `/john`). The user CANNOT see outside this folder.
    *   **Groups:** Add the permissions of further roles. Groups never remove permissions.
*   **Roles:** Define sets of permissions. For a read-only role, select only `read`; it includes downloading. Actions an account may not use are hidden in the file manager, and text files open in a read-only view.

## 5. WebDAV Access
You can mount your eXtplorer files as a network drive on your computer.

*   **URL:** `https://your-site.com/dav`
*   **Username:** Your eXtplorer username.
*   **Password:** Create a revocable WebDAV app password under **Profile → Security**. Local accounts without 2FA may also use their normal password; accounts with 2FA must use an app password.

For website or company sign-in, WebDAV must first be enabled by the operator.
Confirm your identity with the provider when creating an app password, then use
the WebDAV username shown in your profile and the password displayed once.
These passwords expire after at most 30 days; create a replacement before the
displayed expiry. Browser sign-out leaves them active. Account suspension or
permission changes revoke them permanently.

The regular sign-out button ends your eXtplorer session. If your operator enables
provider sign-out, the separate option also signs you out at your website or
identity provider and may sign you out of other applications. It asks for confirmation.

**Windows:**
1.  Open File Explorer > Map Network Drive.
2.  Folder: `https://your-site.com/dav`
3.  Check "Connect using different credentials".

**macOS:**
1.  Finder > Go > Connect to Server (`Cmd+K`).
2.  Address: `https://your-site.com/dav`

*Note: WebDAV requires HTTPS in production. If external upload scanning is enabled, WebDAV remains available for reads and file management but rejects new PUT uploads because DAV clients cannot represent the asynchronous quarantine state safely.*
