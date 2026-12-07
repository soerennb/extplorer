const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { versionOf, composeFilename } = require('./release-publication.cjs');

const { RELEASE_TAG: tag, RELEASE_SHA: sha, MANIFEST_DIGEST: app, NGINX_DIGEST: nginx } = process.env;
versionOf(tag);
if (!/^[a-f0-9]{40}$/.test(sha) || ![app, nginx].every((digest) => /^sha256:[a-f0-9]{64}$/.test(digest))) {
    throw new Error('The Compose bundle requires the release commit and both image digests');
}

const destination = path.resolve('release-artifacts');
const filename = composeFilename(tag);
const archive = path.join(destination, filename);
const source = fs.readFileSync('docker-compose.yml', 'utf8');
const appFallback = 'ghcr.io/soerennb/extplorer3:latest';
const nginxBuild = '    build: ./docker/nginx\n    pull_policy: build';
if (source.split(appFallback).length !== 4 || !source.includes(nginxBuild)) {
    throw new Error('The Compose image definitions changed. Review the release bundle substitutions.');
}
const compose = source.replaceAll(appFallback, `ghcr.io/soerennb/extplorer3@${app}`)
    .replace(nginxBuild, `    image: ghcr.io/soerennb/extplorer3-nginx@${nginx}\n    pull_policy: always`);
const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'extplorer-compose-'));
try {
    fs.mkdirSync(path.join(staging, 'docker', 'nginx'), { recursive: true });
    for (const file of ['docker-compose.secrets.yml.example', 'docker-compose.auth.yml.example', 'docker-compose.dokploy.yml',
        'docker/nginx/default.conf', 'docker/nginx/entrypoint.sh']) {
        fs.cpSync(file, path.join(staging, file));
    }
    fs.cpSync('docs/deployment/release-compose.md', path.join(staging, 'README.md'));
    fs.writeFileSync(path.join(staging, 'docker-compose.yml'), compose);
    fs.mkdirSync(destination, { recursive: true });
    execFileSync('tar', ['--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner',
        '-czf', archive, '-C', staging, '.']);
    const checksum = createHash('sha256').update(fs.readFileSync(archive)).digest('hex');
    fs.writeFileSync(`${archive}.sha256`, `${checksum}  ${filename}\n`);
    fs.writeFileSync(path.join(destination, 'compose-verification.json'), JSON.stringify({ tag, sha, app, nginx, checksum }, null, 2) + '\n');
} finally {
    fs.rmSync(staging, { recursive: true, force: true });
}
