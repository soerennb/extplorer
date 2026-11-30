# Release 3.2.1 validation

Tracking issue `ex3-745`. The update includes the Symfony HTTP Client fixes
and raises the minimum Alpine libxml2 version in both Docker build stages
(`ex3-g5u`). Native installations support PHP 8.2–8.5.

## Upgrade and rollback

Back up writable data, configuration, encryption keys and external storage
before upgrading. Preserve them during the upgrade. For a native installation,
use the release ZIP and its checksum, then run `php spark security:migrate`
and `php spark system:readiness`. For Docker, use the Compose update procedure
and the 3.2.1 image tag or its verified digest.

For rollback, stop writes and restore the previous application or image
with its matching data and configuration backup.

## Release checks

Quality, Security audit and Secret scanning must pass on the release commit.
The [release workflow](https://github.com/soerennb/extplorer/actions/workflows/release.yml)
validates the final installable ZIP in four URL layouts, tests upgrades from
3.1.1 and 3.1.4, and smoke-tests and scans both Docker architectures before
publishing the archive and moving the container aliases.
