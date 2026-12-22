# Release 3.2.5 validation

Tracking issue `ex3-s7vt`. This release follows 3.2.4 with hardened remote and
local storage access, corrected error responses and smaller browser assets.
Runtime versions are unchanged from 3.2.4: PHP-FPM 8.5.14 and Nginx 1.31.11.

FTPS was tested against real FTP, FTPS and SFTP servers and a hostile FTPS
server that presents untrusted, mismatched and swapped certificates. The
[security workflow run](https://github.com/soerennb/extplorer/actions/runs/51015502268)
on `28dfbc2` passed the container scan, the native security suite and two
minutes of HTTP fuzzing.

FTPS now always verifies the server certificate. Servers with a self-signed
certificate or a private certificate authority need `EXTPLORER_FTPS_CA_FILE`;
see [configuration](../configuration.md).

The [release workflow](https://github.com/soerennb/extplorer/actions/workflows/release.yml)
records the commit and artifact checksums in the release notes. The native ZIP
is checked for packaged translations, all four routing layouts, external
authentication and upgrades from the pinned 3.1.1 and 3.1.4 releases. PHP and
Nginx images are verified on AMD64 and ARM64, with scanner evidence retained
for each architecture.

Before publication, the runner pulls both manifests anonymously and tests the
packaged Compose configuration by upgrading and rolling back a 3.2.2 stack
with persistent volumes. Back up writable state, configuration and encryption
keys before upgrading a production stack. See the [Compose bundle
instructions](../deployment/release-compose.md) for deployment and rollback.
