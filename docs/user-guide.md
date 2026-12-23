# User Guide

## 1. Logging In
*   **Local:** Use the username/password provided by your administrator.
*   **FTP/SFTP:** Select "FTP" or "SFTP" from the dropdown. Enter the remote Host, Port, Username, and Password. This mode connects directly to the remote server; the local eXtplorer user database is bypassed.
*   **Language:** Choose it under **Profile → General**. It is stored on your account and applies on every device. The sign-in page follows the language of the browser.
*   **Signed-in devices:** **Profile → Security** lists where you are signed in and signs out single devices or all others. "Stay signed in" works on up to ten browsers at a time. WebDAV app passwords are not affected; revoke them in the same place. A change to the password, role, groups, home folder or extension lists of an account signs out its devices. If you change your own account in the admin console, the browser you use stays signed in.

## 2. File Operations
*   **Navigation:** Click folders to enter. Use the breadcrumb bar to jump back. The storages Home and Shared have translated names in other languages; addresses, links and the API keep `Home` and `Shared`.
*   **Selection:**
    *   Click to select a file, double-click to open it. On phones and tablets a tap opens; a long press or **Select** selects.
    *   `Ctrl+Click` (Cmd+Click) for multiple selection.
    *   `Shift+Click` for range selection.
    *   Drag a frame with the mouse, starting beside the entries. With `Ctrl` it adds to the selection.
    *   With the keyboard, the arrow keys move and `Shift` extends the selection. `Ctrl` with an arrow key moves without selecting and `Space` selects. Typing goes to a name.
    *   `Ctrl+C`, `Ctrl+X` and `Ctrl+V` copy, cut and paste. `Ctrl+Z` takes the last change back. The help lists all shortcuts and can switch off the single keys `E`, `/` and `?`.
    *   **Download** packs several selected files and folders into one ZIP.
*   **Actions:** Right-click any file to see the context menu:
    *   **Open:** Opens files in the Editor or Viewer.
    *   **Rename:** Change file name.
    *   **Cut/Copy/Paste:** Standard clipboard operations.
    *   **Download:** Download file to your computer.
    *   **Archive:** Zip/Tar selected files.
    *   **Extract archive:** Unpacks into a new folder with the name of the archive. A double click on an archive first shows what it contains.
    *   **Permissions:** Change chmod (e.g., 0755).
    *   With several items, boxes with a dash mark permissions that differ. They stay as they are unless you change them.
*   **New files and the folder menu:** Right-click an empty area for the menu of the open folder, for example to create a folder or a text file.
*   **Undo:** After renaming, moving, copying, uploading, unpacking or deleting, a bar offers to undo the change.
*   **Bookmarks:** Bookmarks belong to your account and appear on every device. Direct FTP and SFTP sign-ins keep them in the browser.
*   **Search:** Results can be opened or shown in their folder. `*` stands for any characters and `?` for exactly one, for example `*.pdf`.
*   **Existing names:** If a name is already taken, choose **Keep both** (the new item gets a number), **Replace** or **Skip**. **Replace** requires the delete permission. The question shows the size and date of both items. For two folders, **Merge** puts the content into the existing one and asks about files with the same name; **Replace** exchanges the whole folder. On local storage the replaced item moves to the Recycle Bin. On remote storage it cannot be restored.
*   **Uploading:** Choose files in the upload dialog or drop files and folders on the file list. The upload starts at once. You can close the dialog during an upload; a bar above the list shows the progress and lets you cancel.
*   **Shared items:** Links and the version history follow a file or folder that is renamed or moved. Links to deleted items stop working until the item is restored; **Shares** marks them. Items that somebody else shares are marked, too. Choose a new expiry to renew an expired link with the same address. A link can end after a number of downloads; it then has no preview. Upload links show how many files arrived.
*   **Folders for other accounts:** Select a folder in your own files, choose **Share** and add accounts or groups under **People with an account**, each with **Read only** or **Edit**. Changes apply at once. The others find the folder in the sidebar under **Shared with me**, with your name and a mark until they open it. **Shares** lists your shared folders and ends sharing.
    *   With **Edit**, others can add, change, rename and delete files within the limits of their own role. Files they delete or replace go to *your* recycle bin, earlier versions stay with you, and everything counts towards your storage limit. They cannot pass the folder on, change server permissions, or move or delete the folder itself. Everyone with access can open earlier versions of the files.
    *   Whoever no longer wants a shared folder chooses **Remove from my list** in its menu. Adding the account again brings it back.
    *   A share follows its folder when you rename or move it within your own files. It pauses while the folder is missing and while your account is disabled or lacks the permission `share`; without `write`, others can only read.
    *   Single files, FTP/SFTP mounts and `Shared` cannot be shared this way, and WebDAV does not show shared folders.
*   **Sending files:** If your administrator has set up email, **Send files** mails a download link. Enter your address under **Profile → General** to receive replies and, if you choose so, a message when the files are downloaded. Recipients see this address. The history of sent files can keep them online for longer.

## 3. The Editor
eXtplorer features a powerful code editor (Ace).
*   **Tabs:** Every file opens in a tab of its own. **+** beside the tabs shows a file list inside the editor. The path above it leads to every folder, and its search covers all folders. Select several files and choose **Edit** to open them together. `Alt+Page Up` and `Alt+Page Down` change the tab, and a dot marks unsaved changes. `Esc` closes the current file, the cross at the top right closes the editor with all tabs.
*   **Syntax Highlighting:** Automatically detects file type. **View** offers another language for the open file.
*   **Tools:** Undo, redo, search, font size and line wrapping are above the text. **View** also contains the indentation, line numbers, visible spaces and a line at 80 characters. Size and view are kept in this browser. The indentation follows the opened file.
*   **Other encodings:** Text in Windows-1252, ISO-8859-1 or UTF-16 keeps its encoding when you save. Files that contain no text show their bytes and cannot be edited.
*   **Go to line:** The button above the text, `Ctrl+L` (Cmd+L) or a click on the position below the text.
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
    *   **Email address:** Optional, for replies to sent files and notifications. Users can change it in their profile.
    *   **Home Directory:** The folder inside the storage root that the user sees as Home (e.g., `/john`). The user CANNOT see outside this folder.
    *   **Groups:** Add the permissions of further roles. Groups never remove permissions.
*   **Roles:** Define sets of permissions. For a read-only role, select only `read`; it includes downloading. `share` allows public links, sharing folders with other accounts and sending files by email. Whoever has it can find other accounts by part of their name, unless **Settings → Sharing** turns that off. Without it, users can still see and stop their existing links, which keep working until then. Actions an account may not use are hidden in the file manager, and text files open in a read-only view.

## 5. eXtplorer as an App

Over HTTPS, eXtplorer can be installed on phones and computers and then opens in a window of its own.

*   **Installing:** Choose **Install as an app** in the user menu. On an iPhone or iPad, tap the share button in Safari and then **Add to Home Screen**. The entry is missing in browsers that cannot install apps and when the app is already open.
*   **Sharing to eXtplorer:** On Android, and with Chrome or Edge on computers that support it, eXtplorer appears in the share menu of other apps. Choose the folder and then **Upload here**. Links and text arrive as a text file. Until you have chosen a folder, the files stay on your device: they also survive signing in and are removed after the upload, when you discard them, when you sign out, or when you open eXtplorer after 24 hours.
*   **Without a connection** the app says so. It does not keep copies of your files on the device and does not upload photos by itself.

## 6. WebDAV Access
You can mount your eXtplorer files as a network drive on your computer. **WebDAV** in the user menu shows the address.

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
