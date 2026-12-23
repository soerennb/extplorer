<?php

namespace App\Services;

/**
 * Names the translation of a server message. Clients show the text of that key in the language of
 * the interface; the English message stays in the response for scripts and for unknown failures.
 */
final class ApiErrorCatalog
{
    private const BY_CODE = [
        'remote_protocol_required' => 'login_remote_select_protocol',
        'remote_credentials_required' => 'login_remote_required',
        'remote_port_invalid' => 'login_remote_port_range',
        'remote_not_allowlisted' => 'login_remote_host_not_allowed',
        'remote_private_target' => 'login_remote_private_host',
        'remote_login_disabled' => 'login_remote_disabled',
        'remote_protocol_disabled' => 'login_remote_protocol_disabled',
        'remote_certificate_failed' => 'login_remote_certificate_failed',
        'remote_fingerprint_required' => 'login_remote_host_key_fingerprint_required',
        'remote_key_invalid' => 'login_remote_key_invalid',
        'remote_login_rejected' => 'login_remote_rejected',
        'remote_connect_failed' => 'login_remote_connect_failed',
        'smtp_target_denied' => 'error_smtp_target_denied',
        'smtp_target_unresolved' => 'error_smtp_target_unresolved',
        'mount_path_protected' => 'error_mount_path_protected',
        'unsupported_operation' => 'error_unsupported_storage',
        'share_password_required' => 'error_share_password_required',
        'target_inside_source' => 'error_copy_into_itself',
        'archive_format_unsupported' => 'error_archive_format',
        'password_unchanged' => 'error_password_unchanged',
        'email_failed_connection' => 'email_failed_connection',
        'email_failed_encryption' => 'email_failed_encryption',
        'email_failed_login' => 'email_failed_login',
        'email_failed_address' => 'email_failed_address',
        'email_failed_recipient' => 'email_failed_address',
        'share_not_restorable' => 'error_share_not_restorable',
        'email_invalid' => 'transfer_invalid_email',
        'content_changed' => 'error_content_changed',
        'share_download_limit' => 'error_share_download_limit',
        'role_exists' => 'error_role_exists',
        'group_exists' => 'error_group_exists',
        'reset_2fa_own_account' => 'error_reset_2fa_own_account',
        'storage_root_locked' => 'error_storage_root_locked',
        'share_read_only' => 'error_share_read_only',
        'share_owner_only' => 'error_share_owner_only',
        'folder_share_place' => 'error_folder_share_place',
        'folder_share_recipient' => 'error_folder_share_recipient',
        'not_a_text_file' => 'error_not_a_text_file',
        'encoding_lacks_character' => 'error_encoding_lacks_character',
        StorageFullDetector::CODE => 'error_storage_full',
        'external_account_managed' => 'external_auth_managed',
    ];

    private const BY_MESSAGE = [
        'unexpected_error_generic' => ['An unexpected server error occurred. Please try again.'],
        'error_forbidden' => ['Forbidden', 'Access denied', 'You do not have permission to perform this action.', 'Permission denied.', 'Share owner no longer has the required permission.'],
        'error_csrf_mismatch' => ['This page was out of date. Please try again.'],
        'error_not_found' => ['Not Found', 'The requested resource was not found.', 'Source not found', 'File not found', 'Item not found in trash index.', 'Version not found.', 'Mount not found.'],
        'error_too_many_requests' => ['Too many requests. Please slow down.', 'Too many requests. Please try again shortly.', 'Too many re-authentication attempts. Please try again later.'],
        'error_reauth_failed' => ['Re-authentication failed.', 'Re-authentication failed', 'Two-factor authentication failed.'],
        'error_code_invalid' => ['Invalid verification code'],
        'error_twofa_expired' => ['Two-factor setup expired. Start setup again.'],
        'error_folder_unavailable' => ['Folder is unavailable or changed during the operation.'],
        'error_create_folder' => ['Unable to create directory.', 'Unable to create upload folder.'],
        'error_filename_invalid' => ['Invalid filename.', 'Filename contains invalid characters.', 'A target filename is required.'],
        'error_filename_too_long' => ['Filename is too long.'],
        'error_filename_blocked' => ['This filename is not allowed for security reasons.', 'Upload target filename is not allowed.'],
        'error_type_not_allowed' => ['Uploading files with this extension is not allowed.', 'File type not allowed.', 'This file type is not allowed for your account.'],
        'error_archive_type_not_allowed' => ['The archive contains a file type that is not allowed for your account.'],
        'error_archive_unsafe' => ['Archive contains symbolic link entries.', 'Archive contains an invalid entry name.', 'Archive contains an invalid entry.',
            'Archive contains conflicting entry paths.', 'Archive contains an empty entry path.', 'Archive contains an absolute entry path.',
            'Archive extraction path traversal blocked.'],
        'error_archive_limits' => ['Archive exceeds the configured safety limits.', 'Download archive exceeds the configured safety limits.'],
        'error_copy_into_itself' => ['Cannot copy a directory onto itself.', 'Cannot copy a directory into one of its descendants.'],
        'error_delete_mount' => ['Cannot delete a mount point directly.'],
        'error_no_writable_folder' => ['Open a writable folder before uploading files.'],
        'error_content_too_large' => ['File exceeds the configured content limit.', 'Remote file exceeds the configured read limit.'],
        'error_download_too_large' => ['File exceeds the configured download size limit.'],
        'error_operation_limit' => ['Directory exceeds the configured entry limit.', 'Directory listing exceeds the configured resource limit.',
            'Search exceeds the configured resource limit.', 'Directory size exceeds the configured resource limit.', 'Too many files selected.',
            'The operation exceeds the configured resource limit.', 'The operation exceeded the configured time limit.'],
        'error_upload_too_large' => ['Upload exceeds the configured size limit.', 'The request payload is too large.', 'One or more files exceed the configured upload size limit.'],
        'error_upload_interrupted' => ['Upload offset mismatch; please resume the transfer.', 'Upload incomplete; please resume the transfer.',
            'Upload session expired.', 'Upload session does not exist.'],
        'error_quota' => ['Upload would exceed the configured per-user storage quota.', 'Transfer would exceed your configured storage quota.'],
        'error_share_full' => ['Upload would exceed the share quota.', 'Upload would exceed the maximum number of files for this share.'],
        'error_share_uploads_disabled' => ['Public uploads are disabled.', 'Uploads are not allowed for this share.', 'Share mode is not allowed by policy.'],
        'error_share_upload_folder' => ['Upload-mode shares must target a folder.', 'Upload mode is only available for folders.'],
        'error_share_upload_permission' => ['Upload permission is required for upload shares.'],
        'error_filename_program' => ['Program files are not allowed on this server.'],
        'error_program_files_admin' => ['Only administrators with all permissions can change whether program files are allowed.'],
        'error_filename_reserved' => ['This filename is reserved by Windows.'],
        'error_share_target_missing' => ['The file or folder to share does not exist.'],
        'error_share_scope' => ['Only Home and Shared paths can be published.', 'Publishing is unavailable for this storage.'],
        'error_share_gone' => ['This share has expired or is no longer available.'],
        'error_share_expiry_past' => ['Share expiry must be in the future.', 'Share expiry is not a valid date.'],
        'error_user_exists' => ['User already exists'],
        'error_user_missing' => ['User not found'],
        'error_username_invalid' => ['Invalid username format', 'Username required'],
        'error_user_credentials_required' => ['Username and Password required'],
        'error_password_policy' => ['Invalid password'],
        'error_home_invalid' => ['Invalid home directory'],
        'error_user_settings_invalid' => ['Invalid user settings', 'Invalid role', 'Invalid groups', 'Unknown user role.'],
        'error_delete_yourself' => ['Cannot delete yourself'],
        'error_last_admin' => ['The last active administrator cannot be disabled or demoted.', 'The last active administrator cannot be deleted.'],
        'error_role_name_invalid' => ['Role name required', 'Invalid role name', 'Group name required', 'Invalid group name'],
        'error_role_missing' => ['Role not found', 'Group contains an unknown role'],
        'error_group_missing' => ['Group not found'],
        'error_role_unknown_permission' => ['Role contains an unknown permission'],
        'error_role_wildcard' => ['Wildcard permissions are only allowed for the admin role', 'The admin role must retain wildcard permissions'],
        'error_role_in_use' => ['Role is still assigned to users or groups.'],
        'error_role_system' => ['This system role cannot be deleted.'],
        'error_mount_name_invalid' => ['Invalid mount name.', 'Invalid mount alias.', 'This mount name is reserved.'],
        'error_mount_exists' => ['A mount with this name already exists.'],
        'error_mount_external_denied' => ['Permission denied: Cannot mount external paths.'],
        'error_mount_path_required' => ['Local path is required.'],
        'error_mount_not_allowlisted' => ['Local path is not within an allowlisted mount root.', 'External mounts are disabled. Configure mountRootAllowlist.'],
        'error_mount_path_protected' => ['Local mount path overlaps managed application storage or code.'],
        'error_mount_changed' => ['The mount was changed concurrently. Reload and try again.'],
        'error_extension_list' => ['Invalid upload extension list.'],
        'error_mail_not_ready' => ['Email delivery must be configured and tested before sending files.'],
        'error_transfer_incomplete' => ['Not all files of the transfer have arrived.'],
        'error_transfer_mail_failed' => ['Unable to send the transfer notification. Email delivery must be tested again.'],
        'error_transfer_recipient_limit' => ['Too many transfer recipients this hour. Please try again later.'],
        'error_webdav_label' => ['Credential label must contain 1 to 64 characters.'],
        'error_webdav_limit' => ['A maximum of ten WebDAV credentials is allowed.'],
        'error_mode_invalid' => ['Mode must be an octal value between 000 and 0777.'],
    ];

    /** Messages with variable parts. Named groups become the parameters of the translation. */
    private const BY_PATTERN = [
        'error_file_missing' => '/\A(?:File|Path|Directory|Source path|Destination path) not found: (?<name>.+)\z/s',
        'error_file_unreadable' => '/\AUnable to open file: (?<name>.+)\z/s',
        'error_recipient_invalid' => '/\AInvalid recipient address: (?<address>.+)\z/s',
        'error_recipient_refused' => '/\AThe mail server did not accept: (?<addresses>.+)\z/s',
        'error_recipient_count' => '/\AA transfer can have at most (?<count>\d+) recipients\.\z/',
        'error_extension_invalid' => '/\AInvalid file extension: (?<name>.+)\z/s',
        'error_archive_entry_name' => '/\AArchive contains a name that is not allowed: (?<name>.+)\z/s',
        'error_archive_unreadable' => '/\A(?:Failed to open archive|Failed to open or unsupported archive|Failed to read archive entry): /',
        'error_mount_path_unreadable' => '/\ALocal path does not exist or is not readable: /',
        'error_upload_too_large_mb' => '/\AFile exceeds the maximum allowed upload size of (?<size>\d+) MB\.\z/',
        'error_share_types' => '/\AFile type not allowed\. Allowed types: (?<types>.+)\.\z/s',
        'error_share_expiry_max' => '/\AShare expiry exceeds the maximum allowed of (?<days>\d+) days\.\z/',
        'error_share_password_short' => '/\AShare passwords must contain at least (?<count>\d+) characters\.\z/',
        'error_mount_root_invalid' => '/\AAllowed mount root is not an absolute path to an existing folder: (?<path>.*)\z/s',
        'error_value_range' => '/ must be between (?<min>\d+) and (?<max>\d+)(?: days| minutes| MB)?\z/',
        'error_expiry_above_max' => '/ expiry cannot exceed the (?:transfer|share) max expiry\z/',
    ];

    /** @return array{key: string, params: array<string, string>}|null */
    public static function identify(string $message, ?string $code = null): ?array
    {
        if ($code !== null && isset(self::BY_CODE[$code])) return ['key' => self::BY_CODE[$code], 'params' => []];
        $message = trim($message);
        foreach (self::BY_MESSAGE as $key => $messages) {
            if (in_array($message, $messages, true)) return ['key' => $key, 'params' => []];
        }
        foreach (self::BY_PATTERN as $key => $pattern) {
            if (preg_match($pattern, $message, $match) !== 1) continue;
            $params = array_filter($match, is_string(...), ARRAY_FILTER_USE_KEY);
            // Only the name: a path could reveal where the server keeps its files.
            if (isset($params['name'])) $params['name'] = mb_substr(basename(str_replace('\\', '/', $params['name'])), 0, 120);
            return ['key' => $key, 'params' => $params];
        }
        return null;
    }

    /** @return list<string> */
    public static function keys(): array
    {
        return array_values(array_unique([...array_values(self::BY_CODE), ...array_keys(self::BY_MESSAGE), ...array_keys(self::BY_PATTERN)]));
    }
}
