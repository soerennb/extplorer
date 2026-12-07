# Release 3.2.2 validation

Tracking issue `ex3-4rk`. The update includes CodeIgniter 4.7.7, the OpenID and
JWT fixes, PHP 8.5.13 and Nginx 1.31.10 with the Alpine security updates.

The [release workflow](https://github.com/soerennb/extplorer/actions/workflows/release.yml)
records the commit and artifact checksums in the release notes. The native ZIP
is checked for packaged translations, all four routing layouts, external
authentication and upgrades from the pinned 3.1.1, 3.1.4 and 3.2.1 releases.
PHP and Nginx images are verified on AMD64 and ARM64, with scanner evidence
retained for each architecture.

Before publication, the runner pulls both manifests anonymously and tests the
packaged Compose configuration by upgrading and rolling back a 3.2.1 stack
with persistent volumes. Back up writable state, configuration and encryption
keys before upgrading a production stack. See the [Compose bundle
instructions](../deployment/release-compose.md) for deployment and rollback.
