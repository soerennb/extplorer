const fs = require('node:fs');
const { composeFilename, requiresCompose } = require('./release-publication.cjs');
const tag = process.env.RELEASE_TAG;
if (!/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag)) throw new Error('Invalid release tag');
const version = tag.slice(1);
const changelog = fs.readFileSync(process.env.RELEASE_CHANGELOG || 'CHANGELOG.md', 'utf8');
const start = changelog.indexOf(`## [${version}]`);
if (start < 0) throw new Error('Release changelog entry missing');
const end = changelog.indexOf('\n## [', start + 1);
const notes = changelog.slice(start, end < 0 ? undefined : end).trim();
const compose = requiresCompose(tag) ? JSON.parse(fs.readFileSync('release-artifacts/compose-verification.json')) : null;
const dockerInstructions = compose
    ? `For Docker, download \`${composeFilename(tag)}\` and its SHA-256 file. The Compose bundle references the tested PHP and Nginx images by digest. Keep the existing Compose project name when upgrading so the stack reuses its volumes.`
    : `Container users can pin \`ghcr.io/soerennb/extplorer3:${version}\` or its immutable digest and run the documented Compose update procedure.`;
fs.writeFileSync('release-artifacts/release-notes.md', `${notes}

### Installation and upgrade

Use \`eXtplorer-${version}-release.zip\` and verify its accompanying SHA-256 file. GitHub's automatically generated source archives are not installation packages.

Back up the writable tree, configuration, encryption key and external storage before upgrading. Native installations support PHP 8.2–8.5. Replace the application files while preserving writable data, then run \`php spark security:migrate\`.

${dockerInstructions} The init container activates the new code release automatically.

For rollback, stop writes, restore the previous image/application and matching data/configuration backup. See [installation](https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${tag}/docs/installation.md) and [Docker update/rollback instructions](https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${tag}/README.md).

### Validation

- Release source: \`${process.env.RELEASE_SHA || process.env.GITHUB_SHA}\`
- AMD64/ARM64 PHP image manifest: \`${process.env.MANIFEST_DIGEST}\`
${compose ? `- AMD64/ARM64 Nginx image manifest: \`${compose.nginx}\`\n- Compose bundle SHA-256: \`${compose.checksum}\`\n` : ''}- Native archive SHA-256: \`${fs.readFileSync(`release-artifacts/eXtplorer-${version}-release.zip.sha256`, 'utf8').trim().split(/\s+/)[0]}\`
- [Original release builds and verification evidence](https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.RELEASE_SOURCE_RUN || process.env.GITHUB_RUN_ID})
${process.env.RELEASE_SOURCE_RUN ? `- [Release recovery and deployment verification](https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID})\n` : ''}- [Upgrade and release validation](https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${tag}/docs/validation/release-${version}.md)
`);
