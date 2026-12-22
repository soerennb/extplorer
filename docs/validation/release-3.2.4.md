# Release 3.2.4 validation

Version 3.2.4 replaces 3.2.3, which was tagged but not published. Its [release
run](https://github.com/soerennb/extplorer/actions/runs/50906493375) stopped in
the native routing check because the browser test still expected a confirmation
dialog instead of the upload toast. The test now expects the toast; the
application is otherwise unchanged. The unused `3.2.3` container version tags
remain in the registry, and no stable alias points to them.

Tracking issue `ex3-fq9`. The update includes Symfony HTTP Client 7.4.27,
phpseclib 4.0.5, PHP-FPM 8.5.14 and Nginx 1.31.11 with the Alpine security fixes, Composer 2.11.4,
Node.js 24.24.0, Vue 3.5.48, Playwright 1.66.1 and the updated SweetAlert2
11.26.28 and diff2html 3.8.17 browser assets.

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
