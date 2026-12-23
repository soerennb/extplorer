<?php

return [
    'invalid_email_settings' => 'Check the email protocol, server, port, encryption and sender fields.',
    'email_not_configured' => 'Complete and save the email configuration first.',
    'sendmail_path_read_only' => 'The Sendmail program is configured by the server operator.',
    'sendmail_migration_required' => 'The server operator must configure the previous custom Sendmail program before delivery can resume.',
    'sendmail_unavailable' => 'A trusted Sendmail program is not available. Contact the server operator.',
    'email_saved_settings_only' => 'Save the email settings first. Mail checks use only the saved configuration.',
    'email_recipient_required' => 'Enter a valid recipient email address.',
    'email_delivery_failed' => 'Email delivery failed. Check the saved configuration and try again.',
    'email_validation_failed' => 'Email validation failed. Check the saved configuration and try again.',
    'email_failed_connection' => 'The mail server could not be reached. Check the server name and the port.',
    'email_failed_encryption' => 'The encrypted connection to the mail server failed. Check the encryption setting, the port and the certificate of the server.',
    'email_failed_login' => 'The mail server rejected the sign-in. Check the user name and the password.',
    'email_failed_address' => 'The mail server refused the sender or recipient address.',
    'email_failed_recipient' => 'The mail server refused the recipient address.',
    'email_probe_rate_limited' => 'Too many email checks. Try again in a minute.',
    'transfer_recipient_limit' => 'Too many transfer recipients this hour. Please try again later.',
    'smtp_target_denied' => 'This SMTP server address is not allowed. Internal addresses require operator approval.',
    'smtp_target_unresolved' => 'The SMTP server name could not be resolved.',
];
