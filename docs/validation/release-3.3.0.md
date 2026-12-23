# Release 3.3.0 validation

Tracking issue `ex3-nqu4`. This release follows 3.2.5 with corrections from three
design reviews, an extended editor, archive contents before extraction, an
optional setting for program files and the separate permission `share`.
Runtime versions are unchanged from 3.2.5: PHP-FPM 8.5.14 and Nginx 1.31.11.

Native installations must run `php spark security:migrate` after updating;
Docker does so on start. The migration grants `share` once to every role with
`read`. The file operations of the API no longer replace existing entries
unless the client asks for it. See the [changelog](../../CHANGELOG.md).

Program files stay blocked until an administrator with all permissions allows
them. Do so only if no web server runs files from the storage locations; see
[configuration](../configuration.md).

Ace stays at 1.45.2 with 23 more language modules and three more workers from
the same pinned package. `scripts/vendor-assets.json` records their checksums.

The [release workflow](https://github.com/soerennb/extplorer/actions/workflows/release.yml)
records the commit and artifact checksums in the release notes. The native ZIP
is checked for packaged translations, all four routing layouts, external
authentication and upgrades from the pinned earlier releases. PHP and Nginx
images are verified on AMD64 and ARM64, with scanner evidence retained for
each architecture.

Back up writable state, configuration and encryption keys before upgrading a
production stack. See the [Compose bundle
instructions](../deployment/release-compose.md) for deployment and rollback.
