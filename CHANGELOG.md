# Changelog

All notable changes to eXtplorer 3 are documented here.

## [Unreleased]

### Security

- Changing the password of a shared link also ends the access of visitors who entered the previous one. Until now they kept it for up to 30 minutes. After the update, visitors enter the password once more.
- Folder shares follow the original directory. Existing folder shares must be confirmed again by their owners after upgrading. Group removal also revokes folder grants in the same operation.
- Writes to shared folders and releases from public upload quarantine enforce the applicable storage limits.
- WebDAV respects required password changes. SMTP connects only to a checked destination address and verifies the configured server name with TLS.

### Added

- Folders can be shared with other accounts and groups, for reading only or for editing. They appear under **Shared with me**; recycle bin, versions and storage limit are those of the owner. Administrators see and end these shares, and can turn off finding accounts by part of their name.
- The editor holds several files in tabs, each with its own undo history, position and encoding. A file list inside the editor reaches and searches all folders, and several selected files open together.

### Changed

- The editor opens text files in Windows-1252, ISO-8859-1 and UTF-16 and saves them in the same encoding. Files without readable text are shown as a table of their bytes, for viewing only. `content` accepts `encoding=auto` and then returns the `encoding`, which `save` accepts; without it, such files still answer `415`.

### Fixed

- The editor no longer shows the text of the previous file for a moment.
- `Esc` and the keys for changing tabs also work in the editor while a file is still loading.

## [3.3.0] - 2026-12-23

**Before you upgrade:** Back up the writable state, the configuration and the encryption keys.

- **Native installations:** run `php spark security:migrate` after updating. Sharing and sending files need the new permission `share`, which the migration grants to every role with `read`. Until then only administrators can share. Docker runs the migration by itself.
- **API clients and scripts:** `mv`, `cp`, `archive`, `extract` and `mkdir` no longer replace an existing entry and answer `409` instead. Send `conflict` with `replace` to get the earlier behaviour, except for `mkdir`.
- **Logs:** files written since 3.2.2 may contain parts of rejected uploads. Delete old logs that you no longer need.

### Security

- The log no longer contains the content of rejected uploads. Logs written since 3.2.2 may contain parts of binary files that failed to upload.
- Downloads, thumbnails, public shares, archives, the recycle bin, version history, approved uploads and permission changes also detect when another process replaces a folder with a symbolic link while they run.
- Deleting an account also deletes its shared links and the files it sent by email, and the dialog says so. Until now, a new account with the same name made them reachable again.

### Changed

- Creating and editing share links and sending files by email require the new permission `share`. The migration (`php spark security:migrate`, automatic with Docker) grants it once to every role with `read`, so nothing changes until it is withdrawn. Run it after updating a native installation; until then only administrators can share. Withdrawing the permission does not stop existing links.
- Restoring a backup of an earlier release also migrates its data.
- `content` returns a `revision`. `save` accepts it and answers `409` with the code `content_changed` when the file was changed since; an empty `revision` means that the file must not exist yet.
- `share/list` marks links whose file or folder is gone with `missing`.
- `POST roles` and `POST groups` accept `create: true` and then answer `409` with `role_exists` or `group_exists` instead of replacing an existing entry.
- The API endpoints `mv`, `cp`, `archive`, `extract` and `mkdir` no longer replace an existing entry. They answer `409` with the code `target_exists`. Except for `mkdir`, clients can send `conflict` with `replace` or `keep_both`; `replace` requires the delete permission. Uploads accept `conflict: fail` for the same answer.
- Everybody can end the files they sent themselves, without the permission to delete files.
- Creating an archive or downloading a folder temporarily needs free space for its uncompressed contents in the runtime directory. `EXTPLORER_ARCHIVE_MAX_EXPANDED_MB` limits that size.

- `transfer/send` accepts the `files` of the transfer and refuses to send if one of them has not arrived. Invalid or too many recipients are an error instead of being left out. The answer states `file_count`, `total_size`, `recipients` and `expires_at`.
- `transfer/upload` and `transfer/stage` keep folders. `search` returns `skipped` with places it could not look into, and matches single words, `*` and `?`, and letters without accents.
- New share links preselect the default expiry from the settings instead of "No expiry". The settings explain that the maximum only applies to links with an expiry date.
- API errors carry the additional fields `message_key` and `message_params`, which name a translation. The English message and the existing codes are unchanged.
- `versions/content` returns the text of a stored version.
- Several selected files and folders can be downloaded as one ZIP. `download/selection` accepts the paths and returns the `id` for `download?selection=`.
- The command palette also offers cut, archive, extract, compare and version history, and finds commands by other common words.
- `search` accepts `path` to search below one folder.
- The audit log records sign-ins, failed sign-ins and sign-outs. `logs/query` accepts `action_is` for an exact action, and `path_contains` also searches the details.

- `ls` accepts `type=dir` for folders only, and `locate` with the name of an entry to get the page that contains it. The answer names the `offset` of the page.
- Copying or moving a folder into itself answers `409` with the code `target_inside_source`. Archives in an unknown format answer `422` with the code `archive_format_unsupported`.
- Ctrl+C, X and V copy, cut and paste files, and Ctrl+Z takes the last change back. Copying can be undone, too.
- New text files can be created and open in the editor.
- A right click beside the files opens a menu for the folder. The menu of a file also creates, extracts and compares archives and files, and names the file.
- Search results can be shown in their folder.
- WebDAV moved from the sidebar to the user menu. Shared links, Recycle Bin and help stay visible at the end of the sidebar.
- The single keys E, / and ? can be switched off in the help.
- Accounts can have an email address, set in the profile or the user form. Replies to sent files, download notifications and expiry reminders go there. Senders choose the notification for each transfer, and the settings define what is preselected. The API has `PUT profile/email`, and `transfer/capability` returns `sender_email` and `notify_default`.
- Files replaced by an upload or an extraction move to the Recycle Bin on local storage, as with every other "Replace". They count toward the space of the Recycle Bin.
- `409` answers with `target_exists` describe the existing entry in `messages.details` with its type, size and date.
- Saving a user, group or role returns `sign_in_again` when the change ends the own session.
- New entries in the list of allowed mount folders must be absolute paths of existing folders. Existing entries stay valid.

- The profile lists the devices where an account is signed in and can sign them out, one by one or all others. `GET` and `DELETE profile/sessions` and `DELETE profile/sessions/<id>` offer the same.
- "Stay signed in" works on up to ten browsers per account. Until now, a second browser ended it on the first one.
- When the disk of the server is full, the API answers `507` with the code `storage_full`, and WebDAV answers `507` as well.
- The language chosen in the profile is stored on the account and applies on every device. `PUT profile/locale` sets it.
- The storages Home and Shared have translated names in German, French and Slovak. Paths in addresses, links and the API are unchanged.
- The installer is available in all interface languages, checks for PHP 8.2 and names the token file of a custom `EXTPLORER_WRITE_PATH`.
- The confirmation dialog asks for an authenticator code only from accounts that use one. The `428` answer carries `two_factor`.
- Two-factor setup uses a shorter secret, returns its `uri`, and offers to open the authenticator app on phones.
- Upload links count received files (`uploads`), and text files in shared folders have a preview.
- Settings are a selection list on phones. The mail settings show one status, a rejected path is reported at its field, and the form shows the stored values after saving.
- Built-in roles and groups, storages in the log, and French size units are shown in the language of the interface.
- Accounts without access are told so when they open `/admin`, and the keys F2 and Del explain a missing permission.
- Touch targets, field borders, file symbols, line numbers of the dark editor and the preview on phones held sideways are easier to see and use.

- Folders of the same name can be merged when copying or moving. Files with the same name are asked about one by one, and the change can be undone.
- Bookmarks are stored on the account and appear on every device. The list of a browser moves there once. `GET` and `PUT profile/bookmarks` read and change them.
- The admin console lists the shared links of all accounts and can stop them. `GET share/all` returns them within the authority of the administrator.
- On phones, dialogs with three answers show them below each other instead of cutting them off.
- Opening an archive lists its contents before it is extracted (`GET api/archive/contents`). Wide lists have a sortable type column, and menus show a shadow where they go on.
- The editor has a toolbar with undo, redo, search, font size, wrapping and view options, shows the cursor position and jumps to a line. The text has a margin, and the line at 80 characters is off by default. 23 more languages are highlighted, among them Python, Perl, shell and YAML; more program files, `Dockerfile` and `Makefile` can be edited. New lines are indented like the rest of the file.
- Browsers load the icon font again after an update that changes it, so new icons no longer stay empty.
- Undo in the editor no longer empties a file that was just opened.
- Changing the own account, role or group in the admin console no longer signs you out in this browser. The new rights apply at once, and other devices are signed out as before. The answers contain `own_rights_changed` and `admin_access`.
- Administrators with all permissions can allow program files such as PHP and shell scripts under Settings → Security. They stay blocked by default and always for visitors with an upload link. Files such as `.htaccess` stay blocked. The user form says when an allowed extension has no effect.
- Administrators see "Set up sending files" in the sidebar until a mail server is set up and tested. Until now the feature was missing without a word.
- Entries that somebody else shares by a link are marked, and deleting them says that the link stops working. `ls` returns `is_shared_by_others`.
- Senders can keep sent files online for longer. `POST transfer/<hash>/extend` with `days` does the same and never shortens the time.
- Dragging a frame with the mouse selects entries. Lists can be sorted by type, also with `sortBy=type` in `ls`.
- Uploading says how many files went where and can be undone. The help has a search and covers versions, archives and folder colours.
- Names of roles and groups may contain letters of all languages and spaces, and recipients may have addresses with international domains.
- `share/create` answers `404` when the file or folder does not exist.
- Undo brings a stopped link back with the same address, password and count. `POST share/restore` does the same for 15 minutes.
- Administrators can end the lock after wrong passwords, and a new password ends it as well. Unlocking leaves open sessions alone.
- Roles and groups beyond the own rights cannot be chosen in the user form.

### Fixed

- Long names keep their end with the date and the extension. Messages about renaming, moving and copying name the entry, and undo returns the focus to it.
- Phones: the toolbar and the selection bar have labels, the selection bar fits the screen again, and dialogs fit above the keyboard in landscape.
- Opening an archive asks whether to extract it. Recently opened files are folded in the sidebar.
- The CSV export of the audit log opens with correct letters and columns in spreadsheets, and names in it cannot run as formulas.
- Accounts that may not see files are told so. Uploading and creating are off while a folder cannot be opened.
- Back closes a dialog that is still opening, and the menu of an entry stays on the screen when the window changes.
- High contrast mode outlines dialogs and their buttons. Line numbers of comparisons are readable, and the dark editor matches the application.
- One address that the mail server refuses no longer turns off sending for everybody. If no address was accepted, the message names them.
- Sent files stay reachable in the history while no email can be sent.
- A failed undo no longer reports success, and the offer ends when the recycle bin no longer holds the entries.
- Links with a limited number of downloads tell visitors how many are left.
- Phones: larger buttons in the admin console and in landscape, a readable editor head, Undo in the menu of further actions, and a button that opens a PDF outside of the preview.
- High contrast mode shows ticks in checkboxes, and red buttons are readable in the dark theme.
- Dragging files outlines the list instead of the sidebar, and the selection bar stays on one line.
- Back leaves the admin console, and the folder tree is up to date after restoring from the recycle bin.
- Archives unpack into a folder of their own, and unpacking can be undone.
- Files chosen in the upload dialog start at once, like files dropped on the list.
- Changes to many entries show their progress and say what was left out. Without a connection the open list stays on screen.
- The path starts at a fixed place, the folder tree follows the open folder and shows arrows only where there are folders inside. Alt+Up opens the parent folder.
- Taking the right to share away from a role, group or account names the links that still work and offers to end them.
- Texts use one term for one thing: storage locations, personal folder, two-factor sign-in, permissions and sent files.
- Links can be limited to a number of downloads. The list and the dialog show how many are left.
- A required password change shows only the password form, offers to sign out, and closes when it is done.
- Two-factor sign-in confirms the identity before the QR code appears and says that it ends other sessions. The profile shows how many recovery codes are left and creates new ones.
- The installer explains where the token is when a data folder is configured. Password fields of the installer and of protected links can show what was typed.
- Admin console: the form replaces the list while editing, and errors appear at the field they concern. The permissions of a user follow the chosen role and groups before saving.
- Lists of file extensions accept separators such as `;`, spaces and `*.pdf`; anything unclear is reported instead of being saved without effect.
- Accounts beyond the own rights are marked in the user list. Role and group names that differ only in case are refused, and a role without permissions needs a confirmation.
- The audit log names the folder or file of a link and the changed areas of the settings. Mail checks are translated, and the CSV export has the technical action name in a column of its own.
- Clearer wording for storage limits, effective permissions, SSH key pairs, certificate fingerprints and links to view and download.
- Touch screens: every control has at least 44 px, also with the phone on its side. The menu of an entry leads to the multiple selection, and the help explains touch and hold.
- The toolbar fits phones of 320 px width while selecting, and the bar for pasting no longer covers the last entry.
- Back closes the open menu of the admin console on phones. The log filter fits every width, and fixed bars no longer cover the field with the focus.
- Copying a link or password reports a refusal by the browser and offers the text to copy by hand.
- The editor can search, replace and wrap long lines. CSV, log, YAML and similar text files open in it directly.
- A new name that the server refuses can be corrected in the same dialog. Afterwards the renamed or created entry has the focus.
- Archives that contain a name that is not allowed say which one.
- Damaged pictures and media show a message with a download button.
- Only failed sign-ins count against the limit of five per minute.
- Public pages show the sender and the message of a transfer, and Back closes the preview. Administrators can show the account name on share pages.
- Sending files uses the same queue as uploading. Folders, empty files and files with the same name arrive, addresses in the form `Name <address>` are understood, and the expiry follows the settings.
- Emails about sent files list the files, use the time zone of the sender and have a readable text version. The test email uses the language of the interface.
- Files dropped on a folder are no longer uploaded to the open folder as well.
- Removing your own access to a folder asks for confirmation and can be undone. The permissions of a whole storage can no longer lock its owner out.
- A single unreadable folder no longer leaves the search without results.
- Recently opened files, bookmarks and the last folder belong to the account instead of the browser.
- The Back button closes an open menu, sheet or dialog before it leaves the folder.
- The offer to undo stays when a dialog opens. It was lost before.
- Selecting everything in a folder with several pages offers to include the other pages.
- The search ignores case for umlauts and all other letters and finds names written by macOS. It no longer reports "No results" before it has run.
- F2, Delete and E act on the focused file when nothing is selected.
- New folders with a name that is in use, and other rejected names, no longer lose what was typed. Renaming selects the name without its extension.
- An archive name without an ending gets ".zip".
- Folders in the Recycle Bin offer to be restored instead of failing to open. On phones several entries can be selected there, and there is a way back from it and from empty folders.
- Bookmarks and recent files follow a renamed or moved file. Recent files can be removed one by one.
- The columns of the list fit beside the open details, and its selection marks no longer cover the icons.
- The folder tree shows the names of deeply nested folders, reacts to the whole row and no longer loads the files of each folder.
- Bars at the bottom no longer cover the file that has the focus. Buttons in dialogs show the focus, and it no longer gets lost after commands, clearing the selection and closing the search on phones.
- The editor takes the focus when it opens and names the keys that leave it. The preview announces the file and its position.
- Screen readers distinguish folders and files and hear which files are cut.
- Storages such as Home no longer offer to be renamed or deleted.
- The permissions dialog names the file, saves with Enter and has larger targets on touch screens.
- The two-factor code has its own step at sign-in, so the password is entered only once. Recovery codes can be typed on phones, too.
- Emails about sent files name the account instead of "Unknown".
- The question about an existing name shows the size and date of both files, and says that a folder is replaced as a whole.
- An extraction that fails brings the files back that it had already replaced. A replaced upload keeps the permissions of the file.
- Shared links, versions and folder colors follow files and folders renamed or moved through WebDAV.
- The identity check confirms with Enter, stays open after a wrong password and does not report an error when it is canceled.
- A required password change no longer ends with an error message, and the current password is not accepted as the new one.
- Expired links are shown as expired and can be renewed with the same address. The new link has the focus, and the file list marks it at once.
- Visitors whose download link has expired or needs a password see the page of the link instead of raw JSON.
- Emails about sent files use the language of the sender, name the expiry date and leave out an empty message. Transfers appear with their subject in the list of shared links and as the name of the ZIP.
- A failed test email names the cause: connection, encryption, sign-in or address. The message stays until it is closed.
- Changing the own group or role explains why a new sign-in is needed. Error messages in the administration disappear after the next successful action.
- The bar for selected files no longer covers open menus, and long menus scroll in low windows.
- Saving an account without changes that affect its access no longer ends its sessions.
- On phones the details behave like a dialog: they hold the focus, and Escape closes them.
- Screen readers hear only the start, the end and errors of uploads to a shared link. The buttons in the list of shared links name the link.
- Moving entries to the recycle bin no longer asks first, because it can be undone. It still asks for shared entries and for more than ten.
- Restoring an entry whose name is taken uses a free name such as "name (1).txt". Before, an existing "name (Restored).txt" was overwritten. `trash/restore` returns the `path`.
- Messages name the new name when both entries are kept or a restored name was taken, and how many entries were skipped. A new hidden folder comes with a button that shows it.
- The preview has a download button and keeps its size while paging. Public links also show the position.
- The comparison shows no technical markers, and names the file when versions are compared.
- Dates in lists show no seconds; the tooltip and the details do. Files in the recycle bin have the icon of their type, and the size of a selection says when folders are not included.
- Text dropped on a folder from another program is ignored.
- The header shortens deep paths instead of wrapping, and phones show the name of the current folder. The bar for the selection no longer covers the folder tree.
- On phones the action sheet hides empty groups, messages stay above the buttons of a dialog, and folder arrows are no extra tab stops.
- After a wrong password the cursor is in the password field.
- The active theme, view and recycle bin carry a check mark or bar and tell screen readers their state. Every save in the editor is announced, the sidebar is a landmark with headings, and pages have titles of their own.
- The help lists the keys for selecting several entries and for the menu. Focus marks of the folder colours and the command palette are clearly visible, and high contrast mode shows the folder colours.
- Corner radii, font sizes and badge colours follow the design tokens.
- German uses one word for each thing, such as Freigabelink, Einhängepunkt and Protokolle, addresses people as "Sie" throughout and shows Strg and Entf. Slovak and French texts have wrong and mixed terms corrected.
- Numbers select the right word form, also in Slovak.
- The audit log shows all actions, their details and visitors in the language of the interface. The page for a protected link says in that language how long to wait after too many attempts.
- Empty files show "0 B". Links that only accept uploads no longer claim to contain 0 items, and an unlimited memory limit is not shown as -1.
- Between 576 and 991 pixels the header shows the open folder and a search button instead of a squeezed search field.
- Renaming a search result keeps it in its folder instead of moving it to the open one.
- Changing the permissions of several items keeps the settings in which they differ. The dialog shows them with a dash.
- The editor no longer overwrites changes that someone else saved in the meantime. It offers to save a copy or to overwrite.
- Shared links and the version history follow a file or folder that is renamed or moved. The list of shared links marks links without a target, and visitors see an explanation in their language.
- Creating a role or group with a name that is already in use no longer replaces the existing one.
- Administrators can turn off two-factor sign-in for users who lost their device and recovery codes, in the user form or with `php spark admin:reset-2fa`.
- Binary files larger than 1 MB, such as photos, PDF files and backups, can be uploaded again. Since 3.2.2 a character check rejected their parts.
- Dropping several files or folders on the file list uploads all of them, not only the first file. Dropped files use the queue of the upload dialog, ask about existing names and keep empty folders.
- An upload that continues after its dialog is closed shows its progress above the file list, can be canceled there and reports failures. Leaving the page during an upload asks first.
- Working in two browser tabs no longer reports a missing permission. API requests with an outdated CSRF token answer `403` with the code `csrf_mismatch`, and the interface repeats them once.
- Mounts list the allowed folders and servers, explain why plain FTP is switched off, and ask for the SFTP fingerprint before the connection test. `mounts/options` returns these limits.
- Revoking a WebDAV app password asks first and confirms the result.
- "Send files" is hidden while email delivery is not set up. Administrators see a note that they can hide.
- The permissions dialog starts with plain check boxes; the octal value is under "Advanced".
- An archive of files with the same name from different folders contains all of them.
- The keyboard focus stays in the file list after opening a folder, sorting, renaming, deleting and closing a dialog. A link at the start of the page jumps to the files, and the folder tree is a single tab stop with arrow keys.
- In the file list Shift with the arrow keys extends the selection, Ctrl moves without selecting, Space selects, Home and End jump, and typing goes to a name.
- Screen readers announce the opened folder, search results, sorting and upload progress, and read size and date with their columns.
- Labels, form fields, the active settings tab and the audit log buttons have enough contrast in both themes. Selected files are visible in high contrast mode.
- Error pages use the design, the language and the theme of the application and work on phones.
- The editor stays open after saving, offers to save when it is closed with changes, and warns before the page is left.
- The upload dialog no longer refuses files that are larger than PHP accepts in one request. Such files were always sent in parts.
- Version dates use the time zone and format of the user. A version can be compared with the current file before it is restored.
- Sound no longer continues after the preview is closed. The arrow keys and swiping change the file, also on public pages.
- Deleting permanently names the file. Successful actions no longer need to be confirmed with "OK", and a new folder is selected.
- On phones and tablets a tap opens files and folders; a long press or "Select" selects them.
- On phones the selection bar shows every action in all languages, no longer covers the details, and is followed by a bar to paste after "Copy" or "Cut". Cut entries are shown faded.
- Long file names use several lines instead of ending in "…", also in search results on phones.
- The page can be used with very little height, for example on a phone held sideways or at 400 % zoom.
- In the administration on phones, forms no longer lie on top of the list.
- After an upload with failures the number of failed files is shown first, and files above the size limit are marked before the upload.
- "Undo" stays for ten seconds, waits while the pointer or the focus is on it, and messages appear at the bottom, where they cover no buttons.
- The file manager and public pages no longer show the raw page template while they start.
- Selecting files reacts faster in folders with many files.
- Public pages report a folder that could not be loaded instead of calling it empty, and offer to try again.
- Upload links show the size limit that really applies on the server, reject larger files before sending them, and say when they take no more files or uploads are switched off.
- Links that have expired no longer mark an item as shared and are listed separately under "Shared links".
- Long file names are readable on public pages on phones.
- The browser's Back button returns to the previous folder, page or search, or closes an open dialog. Folders have their own address and can be linked, also on public pages.
- Search results no longer show page buttons that discarded the search. A search can be limited to the open folder.
- The file list can be sorted from the toolbar, also in the grid view, and keeps the chosen order.
- Refreshing keeps the page and the search, and the folder tree keeps its open branches.
- Without an earlier choice, the interface starts in the language of the browser.
- Error messages of the server appear in the language of the interface, name the affected file and say what to do. The German texts address users consistently, and missing translations were added.
- After a session expires, users sign in again in a new tab and keep what they entered. The message is no longer replaced by another one.
- If one of several files cannot be deleted or restored, the others are still processed, the failures are listed, and "Undo" remains available.
- The settings show a message at a number field with an invalid value, and an old error no longer remains after saving.
- The audit log shows translated actions with a selection list, applies the filters with Enter, and records the full path of uploads and restored files.
- Files without a preview offer "Download" and, for archives, "Extract". A failed folder view offers "Try again".
- Sizes and dates use the format of the interface language, also on public pages.
- The file manager hides actions that the account may not use. Without the write permission, text files open in a read-only view.
- Administrators can see and assign the role of an account, see blocked accounts in the list, and select groups when creating an account. Unsaved changes to users, groups and roles are no longer lost without a question.
- A role that contains an unknown permission, such as `download` from older instructions, can be saved again.
- Password fields in the profile and in the user administration show the rules that the server applies.
- "New Folder" and "Paste" are unavailable in the storage overview, where they always failed.
- Renaming, pasting, dragging, archiving and extracting no longer overwrite existing files without a question. The file manager offers to replace, keep both or skip. A replaced item goes to the Recycle Bin, and undoing a rename or move brings it back. Extraction can use a new folder instead; files replaced by an extraction or upload cannot be restored.
- Uploads set to "Ask each time" also ask for existing files that are not on the loaded page or are in subfolders.
- `shares:cleanup` removes unused lock files and the records of scanned uploads. Records remain for `EXTPLORER_UPLOAD_QUARANTINE_TTL_SECONDS` after the result.
- Toolbar, context menu, mobile menu and command palette offer the same actions. The palette no longer lists deleting on storage without a recycle bin, and the mobile menu no longer offers the version history of folders.
- SFTP mounts and sign-ins set to password authentication no longer use a key that was saved earlier.
- An administrator who tests a mount of another account no longer gets a name conflict with an own mount.
- The sharing dialog and the public upload page apply the same list of allowed file types. The settings reject an entry that is not a plain extension; if a list held only such entries, every type was allowed.
- Remote mounts connect when they are opened. An unreachable server no longer delays every other folder, stays visible in the overview, and is reported as healthy again after the next successful connection.
- FTP folders list entries with owners such as `www-data`, with setuid, setgid or sticky permissions, and from servers that use the Windows format. Such entries were missing from listings and copies.
- Error messages that name the problem, such as a required password or a missing remote host, are shown instead of a general server error. A remote sign-in with an invalid SFTP key says so.
- `Ctrl+S` saves while the cursor is in the editor.
- Pressing Enter on a button, menu or dialog no longer opens the selected file instead. Shortcuts rest while a dialog or menu covers the file list.
- The context menu can be used with the keyboard, keeps a multiple selection, and returns the focus to the file. Scrolling on a touch screen no longer opens it, and lifting the finger no longer triggers one of its entries.
- Questions above an open dialog, such as an upload conflict or unsaved changes, can be answered with the keyboard.
- After a failed FTPS transfer, the next command no longer takes a late reply of the server for its own result. A refused data connection is always reported as a failed certificate check.
- Settings changed while the settings page is still loading system information can be saved.
- After the installation, the sign-in page confirms that it succeeded. The installer no longer asks for a correct token again when another field was wrong.
- A full disk no longer shows a raw PHP message.
- The user form shows an error once, next to the buttons, instead of three times. It explains the allowed characters of a username and that the first password must be changed.
- The sharing dialog names the minimum length of a password and marks one that is too short. Closing it with unsaved input asks first.
- The mail settings mark an invalid sender address or server name at the field.
- The log filter reports an end date before the start date.
- The profile clears old errors at the next action and asks before closing while recovery codes or a new app password are shown.

## [3.2.5] - 2026-12-22

**Before you upgrade:** FTPS mounts and sign-ins now always verify the server certificate and host name, including in compatibility mode. If your FTPS server uses a self-signed certificate or a private certificate authority, set `EXTPLORER_FTPS_CA_FILE` to a PEM file that contains it, otherwise the connection is refused. With Docker, the file must also be mounted into the application container. See [the configuration guide](https://github.com/soerennb/extplorer/blob/v3.2.5/docs/configuration.md).

### Security

- File operations on local storage detect when another process replaces a folder with a symbolic link while they run.
- FTPS works in strict mode again. It verifies the certificate, host name and optional pin on the connections that carry credentials and files. Compatibility mode now applies the same checks.
- Backup verification detects symbolic link entries. The previous check never matched; restoring already wrote such entries as regular files.
- API endpoints reject JSON fields of the wrong type with a clear `422` error, and unknown settings are no longer stored.

### Added

- Folder colour labels are stored with the account and follow it to other browsers. Labels set earlier are taken over from the first browser that signs in.
- Phones show the size and date of each item below its name in list view, and the arrow that opens a folder sits at the right edge.

### Changed

- The icon font contains only the icons the application uses (8 KB instead of 185 KB).
- The file manager loads the profile, sharing, upload, transfer and version history dialogs when they are first opened, which makes the first page load smaller.
- The bundled Nginx and Apache configurations compress scripts, styles and translations and let browsers cache versioned assets for a year. Update your own Nginx configuration from `nginx.conf.example`; it now contains a `map` block that belongs in the `http` context.

### Fixed

- Downloading a deleted or empty shared folder and sending unreadable JSON no longer cause a server error.
- Error responses to changes always carry the next CSRF token, so the following action is not rejected.
- The icon of the selected Root entry in the folder tree is visible in the light theme.
- Share pages follow the browser language again instead of always appearing in English.
- The button that stops sharing in the shared links list shows its icon.
- Upload shares, the transfer dialog and the version history showed some texts only in English.

## [3.2.4] - 2026-12-22

This release contains all changes prepared for 3.2.3, which was tagged but not published.

### Security

- Update Symfony HTTP Client to 7.4.27, resolving eight advisories including CVE-2026-149652 and CVE-2026-151737.
- Update the bundled SFTP library phpseclib to 4.0.5, resolving 13 advisories, four of them rated high, including GHSA-r4vx-8c4x-f5m8 and GHSA-5hm9-gccv-p9qx.
- Update PHP-FPM to 8.5.14, including fixes for CVE-2024-8928, CVE-2026-150690 and CVE-2026-151083. Native installations should also update the PHP interpreter on the host.
- Update Nginx to 1.31.11, including fixes for CVE-2026-137663 and CVE-2026-141133.
- Require Alpine sqlite-libs 3.54.1-r1 or later in both PHP build stages for CVE-2026-119373, CVE-2026-119374 and CVE-2026-119379.
- Require Alpine BusyBox 1.37.0-r35 or later in the PHP and Nginx images for CVE-2026-38754.
- Update the Composer build tool to 2.11.4 and the Node.js build toolchain to 24.24.0.

### Added

- "Edit" action for text and code files in the context menu (shortcut `E`), selection dock, details pane, mobile actions sheet and command palette.
- Folder colour labels, chosen from the context menu, details pane or mobile sheet; they follow renames and moves. File types now show coloured icon tiles, and sidebar destinations use coloured chips.
- App-like look and feel: self-hosted Plus Jakarta Sans, tonal buttons, calmer spacing and a selection state that keeps icons legible. Dialogs were redesigned and open as swipe-to-dismiss bottom sheets on phones. Menus, dialogs, folder contents and panes now animate with reduced-motion fallbacks. Folders use the brand blue.
- Animated logo: the navbar logo greets each page load, and the sign-in page uses an interactive variant that tucks its sheet away while a password is typed, turns its X while signing in and shakes once after a failed sign-in. All motion respects reduced-motion settings. See [DESIGN.md](DESIGN.md).

### Changed

- Update Playwright and vfsStream.
- Update Vue to 3.5.48 and the bundled SweetAlert2 and diff2html browser assets.

### Fixed

- Opening a binary file in the editor now shows a clear message instead of a JSON parse error.
- In the dark theme, round close buttons in dialogs and sheets showed a blank white circle.
- The share dialog showed the raw key "expiration" instead of a translated label.
- On phones, the navbar logo no longer squeezes the current folder name.

## [3.2.3] - Not published

The release checks stopped on an outdated browser test before publication. Use 3.2.4 instead.

## [3.2.2] - 2026-12-07

### Security

- Update CodeIgniter to 4.7.7 and the OpenID client and JWT libraries to 1.1.1 and 4.3.1.
- Update PHP-FPM to 8.5.13 and Nginx to 1.31.10. Apply the Alpine security fixes for BusyBox, OpenSSL and libxml2 to the affected images.
- Update the Composer build tool to 2.11.3.

### Changed

- Publish a separate AMD64 and ARM64 Nginx image and a deployment bundle that pins both container images by digest.
- Update OTPHP, Vue, Playwright, diff2html, PHPStan, Node.js and the Node setup action.

## [3.2.1] - 2026-11-30

### Security

- Update Symfony HTTP Client to 7.4.25, including fixes for CVE-2026-133750, CVE-2026-133757, CVE-2026-133758 and CVE-2026-134792.
- Require Alpine libxml2 2.13.9-r5 or later in both Docker build stages to address the six high-severity findings in the previous container scan.

### Changed

- Update Composer dependencies and development tools, including PHP Secure Communications Library, Nyholm PSR-7, HTTP Discovery, JWT Library, PHP Parser and PHPStan.
- Update Vue, Playwright, PostCSS, source-map-js and the bundled Bootstrap, SweetAlert2 and diff2html browser assets.

## [3.2.0] - 2026-11-07

### Added

- Optional OIDC and custom website authentication with automatic local account provisioning, explicit group mappings, private Home directories, bounded browser sessions and provider reauthentication for sensitive changes. Local credentials and direct remote logins retain their separate authentication paths. See `docs/authentication.md` for configuration and lifecycle limits.

### Security

- Isolate direct FTP/SFTP logins from local accounts with the same name. Remote sessions can only use remote file operations; profiles, two-factor enrollment, re-authentication, shares, transfers, trash, versions and mounts of the local account are no longer reachable. Audit entries record remote identities as `remote:<protocol>://<user>@<host>`.
- Bind saved mount credentials to their endpoint. Changing the protocol, host, port, remote user, SFTP host key or FTPS pin requires entering the credentials again, for updates and connection tests alike.
- Limit delegated administrators to mounts, shares and transfers of accounts within their own authority, using the same rules as delegated user administration.
- Apply per-account allowed/blocked extensions to saving, renaming, copying, archiving, extracting and version restore, not only to uploads and WebDAV.
- Never let approved public share uploads replace existing files when upload scanning is enabled, and discard scanned uploads whose share was revoked, expired or narrowed in the meantime.
- Stop anonymous login failures from locking accounts indefinitely or cutting off their owners. An expired lock starts a new failure window. The password lock no longer ends existing sessions, remembered logins, WebDAV app passwords or public shares, and browsers that completed a sign-in for the account are exempt from the account-wide lock with their own failure limit (device cookie `extplorer_device`).
- Require re-authentication before enrolling two-factor authentication, so a hijacked session cannot lock the owner out.
- Render alert titles and messages as text. Server errors, filenames and remote responses were previously interpreted as HTML by the dialog library. Add `base-uri 'none'` and `frame-ancestors 'self'` to the content security policy and source rules against interpolated dialog markup and `innerHTML`.
- Bind re-authentication grants to the token returned by step-up, which the page keeps only in memory. A copied session cookie alone can no longer perform protected administration.
- Enforce the `rename` permission for renaming and moving files, as WebDAV already did.
- Exempt only the installer routes from authentication. Wildcard exceptions let any route with an `install` segment skip the authentication filter, and installations below a directory named `install` redirected every page.
- Notify share owners at most once per share and hour about anonymous downloads, and limit transfer mail to 100 recipients per account and hour.
- Compare a dummy password hash for unknown, disabled and locked accounts so response times do not reveal them.
- Validate login return paths correctly: paths containing the letter `r` were discarded, and carriage returns, tabs and other control characters are now rejected.
- Turn upload-mode shares into blind drop boxes that never list existing content, and stop serving hidden files and folders of shared folders through direct links or folder archives.
- Refuse SMTP hosts that resolve to link-local or cloud metadata addresses, and loopback or private addresses unless the operator sets `EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS=1`. Every resolved address is checked before each connection.
- Check every file of a copied folder, and of a folder moved into another storage, against the account's allowed/blocked extensions.
- Never allow local mounts of `/proc`, `/sys`, `/dev`, `/run/secrets` or the configured secret files, even when the mount root allowlist contains them.
- Require share passwords of at least 8 characters and treat malformed share password submissions as ordinary failures.
- Reject bidirectional, invisible and C1 control characters in new filenames, which could make a name display differently from its real type.
- Validate field types when administrators update accounts. Stored extension lists no longer break sign-in, and the string `false` no longer disables an account.
- Reject account passwords longer than 72 bytes, which bcrypt would silently truncate.

### Changed

- Update CodeIgniter 4.7.6, phpseclib 4.0.3, Symfony HTTP client 7.4.23, PHPStan 2.3.5, Vue 3.5.45, Playwright 1.65.0 and Ace 1.45.2. Update Node 24.22.2, Composer 2.11.1 and Nginx 1.31.8; include the reviewed security fixes.
- Load editor and diff assets on demand and polish file-manager interactions.

### Upgrade

- Accounts with an extension allowlist can no longer create, rename or extract files of other types through the web interface. Archives must use an allowed extension.
- Direct remote logins no longer show local shares, trash or mounts; those features report that they are unavailable for remote connections.
- `locked_until` is now only a password-guessing lock. Use `disabled` to suspend an account; it still ends sessions and public shares.
- The implicit `Public` mount for `<write path>/public` now requires `EXTPLORER_PUBLIC_MOUNT=1`. Set it to keep that common read-write mount, or move its content to `Shared`.
- Roles need `rename` to rename or move files. The built-in `user` role already includes it; review custom roles.
- Pages ask for re-authentication again after a reload before protected changes.
- A local or internal SMTP relay (for example `localhost:25`) requires `EXTPLORER_SMTP_ALLOW_PRIVATE_TARGETS=1`; otherwise mail delivery reports that the server address is not allowed.

## [3.1.4] - 2026-10-22

### Security

- Build the container image on PHP 8.5.12, which fixes GHSA-w8hw-w9fx-j79w and GHSA-6wmf-4rv5-p3rp (state corruption via bailout) and further memory-safety defects in PHP 8.5.11. Application code is unchanged.

### Upgrade

- Container deployments: pull 3.1.4. Native installations do not need the archive for this fix; update the host PHP to 8.2.35, 8.3.36, 8.4.27 or 8.5.12 instead.
- Upgrading from 3.1.1 or earlier: the [3.1.2 upgrade requirements](https://github.com/soerennb/extplorer/releases/tag/v3.1.2) apply.

## [3.1.3] - 2026-10-20

### Fixed

- Preserve IPv6 SMTP hosts through the security validation added in 3.1.2: bare and bracketed literals share one canonical identity, and the transport adds the brackets required by PHP sockets. A real IPv6 loopback SMTP fixture verifies message delivery.

### Security and upgrade

- Includes all [3.1.2 security corrections and upgrade requirements](https://github.com/soerennb/extplorer/releases/tag/v3.1.2). Install 3.1.3 when upgrading from 3.1.1 or earlier. Custom Sendmail paths require operator configuration, saved mail settings must be retested, delegated administration is bounded, and strict-mode legacy FTPS remains disabled.

## [3.1.2] - 2026-10-20

### Security

- Fix the application-controlled Sendmail executable reported by dutchypoo in GHSA-x294-8g9c-m6fc. Sendmail now uses only an operator-configured executable outside application-managed storage, with trusted filesystem ownership and permissions and shell-safe quoting.
- Require explicit settings permission and recent reauthentication for mail probes. Probes use saved settings only, reject overrides, share an account rate limit and return safe error codes without SMTP diagnostics.
- Limit delegated user, role and group administration to the administrator's current permissions, home scope and extension restrictions, including indirect changes and stronger accounts.
- Refuse legacy FTPS in strict mode because PHP's FTP extension cannot authenticate the actual connection. Confine FTP passive data connections to the authorized control peer.
- Add security regression tests, isolated transport fixtures and pinned source scanning.

### Upgrade requirements

- Back up configuration, writable data and the encryption key before upgrading. For a custom Sendmail binary, set `EXTPLORER_SENDMAIL_PATH` in the server environment; the old web setting is never executed. The executable and every path component must be protected from modification by the PHP worker. Otherwise select SMTP or PHP mail.
- Save and retest mail settings after upgrading; old delivery confirmations are invalidated. Mail validation and test delivery require recent reauthentication and saved settings.
- Delegated administrators need `admin_settings` to access settings. `admin_users` alone no longer grants it; account, role and group changes cannot exceed delegated authority.
- Use SFTP instead of strict-mode legacy FTPS. Only an operator's explicit compatibility policy enables the legacy FTPS transport, with its documented certificate-verification limitation.

## [3.1.1] - 2026-10-19

### Security

- Require the fixed Alpine nghttp2 library in both PHP image stages to resolve CVE-2026-58055.
- Strengthen authorization snapshots and atomic state handling across file operations and metadata updates.

### Fixed

- Preserve the requested navigation destination during mutation refreshes and keep file-action targets stable while navigating.
- Unify local and remote upload activation, quarantine handling and metadata lifecycle operations.
- Restore quick-administration rendering and reliable remote integration fixtures in clean checkouts.

### Changed

- Update CodeIgniter to 4.7.5, Vue to 3.5.44 and the bundled SFTP implementation to phpseclib 4.0.2. SFTP no longer requires the optional SSH2 extension.
- Update Playwright and PHPStan and refresh reviewed dependency and deployment validation evidence.
- Gate release publication and all moving container aliases on the final archive and verified AMD64/ARM64 images.

## [3.1.0] - 2026-10-06

### Added

- Added revocable, one-time-display WebDAV app passwords in the user security profile.

### Changed

- Production URL discovery for native Apache/Nginx PHP-FPM installations can use the canonical server name when `EXTPLORER_BASE_URL` is unset; Docker Compose still requires the explicit URL. A persistent cache backend is still required in production.
- WebDAV uploads now enforce account extension rules, streaming size limits and per-user quota.
- Removed unused legacy Vue full-build assets and added verified provenance and integrity checks for copied browser vendor files and Ace build downloads.

### Fixed

- Fixed external-mount allowlist saves and other API/share token refreshes in subdirectory and `index.php` installations by matching relative routing paths; added permanent CSRF regression tests and native release checks (#60).
- Fixed login labels displaying translation keys in native ZIP installations by loading the bundled runtime translations; local and GitHub release archives now verify all login locales without translation sources (#59).
- Derived native production URLs from canonical `SERVER_NAME`, direct HTTPS state or a configured trusted proxy, and the front-controller directory; invalid names and non-HTTPS public URLs still fail closed.

### Security

- Authorization changes immediately invalidate affected sessions and persistent login grants.
- Public shares now revalidate owner permissions and reject ambiguous legacy or external mount paths.
- Accounts protected by 2FA can no longer use the normal account password to bypass 2FA over WebDAV.

## [3.0.0] - 2026-09-19

### Added

- Added aggregate, owner-scoped limits and expiry handling for resumable upload and transfer staging data.
- Added fail-closed storage boundary and mount validation for writable roots, local mounts, symlinks and managed application paths.
- Added centralized filename policy enforcement across uploads, editor saves, file operations, archive extraction and WebDAV.

### Changed

- Hardened share and transfer flows with explicit public, owner and transfer payloads, strict path resolution and public-share CSRF protection.
- Hardened local, FTP, SFTP and WebDAV file operations against path traversal, symlink escapes and unsafe archive entries.
- Improved remote endpoint allowlist validation and localized invalid-settings responses.
- Switched application asset cache-busting to the application version for predictable deployments.

### Security

- Added protections for executable and server-configuration filenames, storage/webroot overlap, unsafe mounts and staging-resource exhaustion.
- Added ownership, locking, quota and cleanup checks for resumable uploads and internal transfers.
- Added regression coverage for share-data redaction, public uploads, login redirects, remote throttling, archive extraction and filesystem boundaries.

## [3.0.0-beta.6] - 2026-09-08

### Added

- Added an authenticated transfer capability endpoint that reports whether file sending is available.
- Added email delivery verification before file transfers can be started.
- Added resilient locale manifest handling with a built-in fallback so the language selector remains populated when the manifest is missing or invalid.
- Added automatic migration and backup handling for legacy initial administrator password state.

### Changed

- Fresh browser setup now keeps the username and password selected for the first administrator instead of forcing an unnecessary password change after login.
- Existing installations release the password-change flag only for the unambiguous first administrator with a custom password; the historical `admin` password remains protected by the forced-change state.
- A successful email delivery test remains valid across requests and restarts without an automatic time-based expiry. Effective mail configuration changes and actual notification failures invalidate the verification.
- File transfer notifications are rolled back when delivery fails, preventing a transfer from being reported as sent when its email notification was not delivered.
- Dokploy deployments now preserve trusted HTTPS proxy information without trusting forwarded headers from arbitrary clients.

### Fixed

- Password changes now return a stable, localized error when the current password is incorrect instead of exposing an unexpected server error.
- Docker/Nginx startup repairs stale legacy document-root templates and verifies the active versioned release path.

## [3.0.0-beta.5] - 2026-09-07

### Added

- Added Docker secret overlay support for root-owned secret files while keeping the long-running PHP-FPM process unprivileged.

### Fixed

- Improved Docker runtime and secret handling checks during release quality validation.

[Unreleased]: https://github.com/soerennb/extplorer/compare/v3.2.0...HEAD
[3.1.1]: https://github.com/soerennb/extplorer/compare/v3.1.0...v3.1.1
[3.1.0]: https://github.com/soerennb/extplorer/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/soerennb/extplorer/releases/tag/v3.0.0
[3.0.0-beta.6]: https://github.com/soerennb/extplorer/releases/tag/v3.0.0-beta.6
[3.0.0-beta.5]: https://github.com/soerennb/extplorer/releases/tag/v3.0.0-beta.5

[3.2.0]: https://github.com/soerennb/extplorer/compare/v3.1.4...v3.2.0
