# Release 3.2.6 validation

Tracking issue `ex3-yl4j`. This release follows 3.2.5 with file access that
stays inside the verified folder, a fix for FTPS commands after a failed
transfer and a fix for early changes on the settings page. Runtime versions are
unchanged from 3.2.5: PHP-FPM 8.5.14 and Nginx 1.31.11.

The [security workflow run](https://github.com/soerennb/extplorer/actions/runs/51071502959)
on `494ae1b` passed the container scan, the native security suite and HTTP
fuzzing. The [quality run](https://github.com/soerennb/extplorer/actions/runs/51071372142)
on the same commit failed in the native routing check. The cause was the
settings page defect that this release fixes; the check now also records
diagnostics when a click has no effect.

Creating an archive or downloading a folder temporarily needs free space for
its uncompressed contents in the runtime directory. Check the free space before
upgrading, or lower `EXTPLORER_ARCHIVE_MAX_EXPANDED_MB`.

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
