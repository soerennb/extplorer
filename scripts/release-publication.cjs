// Release artifacts are immutable; only the moving aliases participate in rollback.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createHash } = require('node:crypto');

function command(program, args) {
    return execFileSync(program, args, { encoding: 'utf8', timeout: 120000, stdio: ['ignore', 'pipe', 'pipe'] });
}

function versionOf(tag) {
    if (!/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag)) throw new Error('Invalid release tag');
    return tag.slice(1);
}

function requiresCompose(tag) {
    const [major, minor, patch] = versionOf(tag).split('-')[0].split('.').map(Number);
    return major > 3 || (major === 3 && (minor > 2 || (minor === 2 && patch >= 2)));
}

function composeFilename(tag) { return `eXtplorer-${versionOf(tag)}-compose.tar.gz`; }

function assertManifest(manifest, digest) {
    if (!/^sha256:[a-f0-9]{64}$/.test(manifest.digest) || (digest && manifest.digest !== digest)) {
        throw new Error('Unexpected manifest digest');
    }
    for (const architecture of ['amd64', 'arm64']) {
        if (!manifest.manifests?.some((entry) => entry.platform?.os === 'linux' && entry.platform.architecture === architecture)) {
            throw new Error(`Missing linux/${architecture} image`);
        }
    }
}

function registry(image) {
    return {
        inspect(ref) {
            return JSON.parse(command('docker', ['buildx', 'imagetools', 'inspect', `${image}:${ref}`, '--format', '{{json .Manifest}}']));
        },
        set(ref, sources) {
            command('docker', ['buildx', 'imagetools', 'create', '--tag', `${image}:${ref}`, ...sources.map((digest) => `${image}@${digest}`)]);
        },
        source(digest) {
            return JSON.parse(command('docker', ['buildx', 'imagetools', 'inspect', `${image}@${digest}`, '--format', '{{json .Manifest}}']));
        },
    };
}

function isMissing(error) {
    // Authentication, registry outages and rate limits must never mean "absent".
    return /(?:manifest unknown|MANIFEST_UNKNOWN|not found)/i.test(error.stderr?.toString() || '');
}

function createVersionManifest(tag, sources, remote) {
    const version = versionOf(tag);
    if (sources.length !== 2) throw new Error('Exactly two verified image digests required');
    const descriptors = sources.flatMap((digest) => {
        const source = remote.source(digest);
        return source.manifests || [source];
    });
    assertManifest({ digest: sources[0], manifests: descriptors });
    const expected = descriptors.map((entry) => entry.digest).sort();
    let existing;
    try { existing = remote.inspect(version); } catch (error) { if (!isMissing(error)) throw error; }
    if (existing) {
        const actual = existing.manifests?.map((entry) => entry.digest).sort();
        if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error('Refusing to overwrite a different version manifest');
    } else {
        remote.set(version, sources);
        existing = remote.inspect(version);
    }
    assertManifest(existing);
    return existing.digest;
}

function promoteAliases(tag, digest, remote, finish = () => {}, record = () => {}) {
    const version = versionOf(tag);
    assertManifest(remote.inspect(version), digest);
    // Prereleases never move stable aliases.
    const aliases = version.includes('-') ? [] : [version.split('.').slice(0, 2).join('.'), version.split('.')[0], 'latest'];
    const previous = Object.fromEntries(aliases.map((alias) => {
        try { return [alias, remote.inspect(alias)?.digest ?? null]; }
        catch (error) { if (!isMissing(error)) throw error; return [alias, null]; }
    }));
    record({ tag, digest, previous });
    try {
        for (const alias of aliases.filter((alias) => previous[alias])) {
            remote.set(alias, [digest]);
            assertManifest(remote.inspect(alias), digest);
        }
        finish();
    } catch (failure) {
        const rollbackErrors = [];
        for (const [alias, oldDigest] of Object.entries(previous).filter(([, value]) => value)) {
            try {
                remote.set(alias, [oldDigest]);
                assertManifest(remote.inspect(alias), oldDigest);
            } catch (error) { rollbackErrors.push(`${alias}: ${error.message}`); }
        }
        if (rollbackErrors.length) throw new AggregateError([failure], `Publication failed; rollback incomplete: ${rollbackErrors.join('; ')}`);
        throw failure;
    }
    // New aliases are created only after publication, outside the rollback boundary.
    for (const alias of aliases.filter((alias) => !previous[alias])) {
        remote.set(alias, [digest]);
        assertManifest(remote.inspect(alias), digest);
    }
}

function github(repository, execute = command) {
    const api = (...args) => JSON.parse(execute('gh', ['api', ...args]));
    return {
        get(tag) {
            try { return api(`repos/${repository}/releases/tags/${tag}`); }
            catch (error) {
                if (!/HTTP 404/.test(error.stderr?.toString() || '')) throw error;
                // The tag endpoint omits drafts, including drafts just created
                // by this workflow. The authenticated listing includes them.
                const draft = execute('gh', ['api', '--paginate', `repos/${repository}/releases?per_page=100`,
                    '--jq', `.[] | select(.tag_name == ${JSON.stringify(tag)})`]).trim();
                return draft ? JSON.parse(draft) : null;
            }
        },
        create(tag, sha, notes) {
            // Use the creation response directly rather than racing a second lookup.
            return api('--method', 'POST', `repos/${repository}/releases`, '-f', `tag_name=${tag}`, '-f', `target_commitish=${sha}`,
                '-f', `name=eXtplorer ${versionOf(tag)}`, '-F', 'draft=true', '-F', `body=@${notes}`);
        },
        upload(tag, file) { command('gh', ['release', 'upload', tag, file, '--repo', repository]); },
        download(tag, name, directory) {
            command('gh', ['release', 'download', tag, '--repo', repository, '--pattern', name, '--dir', directory]);
        },
        publish(release, prerelease) {
            api('--method', 'PATCH', `repos/${repository}/releases/${release.id}`, '-F', 'draft=false', '-F', `prerelease=${prerelease}`, '-f', `make_latest=${prerelease ? 'false' : 'true'}`);
        },
    };
}

function sha256(file) { return createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }

function hasSuccessfulCompose(jobs) {
    return jobs.some(({ name, conclusion }) => conclusion === 'success' && [
        'Verify the published Docker stack', 'Verify the published Docker stack / Verify the published Docker stack',
    ].includes(name));
}

function verifySourceRun(run, jobs, tagSha, allowComposeRecovery = false) {
    versionOf(run.head_branch);
    if (run.path !== '.github/workflows/release.yml' || run.event !== 'push' || run.status !== 'completed'
        || !['failure', 'success'].includes(run.conclusion) || run.head_sha !== tagSha) {
        throw new Error('Source must be a completed tag Release run for the unchanged commit');
    }
    const required = ['Verify existing gates for release SHA', 'Create deployable archive',
        'Publish container image / Build amd64 image', 'Publish container image / Build arm64 image',
        'Publish container image / Create multi-architecture manifest'];
    const compose = requiresCompose(run.head_branch);
    if (compose) required.push('Publish Nginx image / Build amd64 image', 'Publish Nginx image / Build arm64 image',
        'Publish Nginx image / Create multi-architecture manifest');
    for (const name of required) {
        if (!jobs.some((job) => job.name === name && job.conclusion === 'success')) throw new Error(`Source gate did not succeed: ${name}`);
    }
    if (compose && !allowComposeRecovery && !hasSuccessfulCompose(jobs)) {
        throw new Error('Source gate did not succeed: Verify the published Docker stack');
    }
    return { tag: run.head_branch, sha: run.head_sha };
}

function verifyChecksum(directory, file) {
    const [digest, filename] = fs.readFileSync(path.join(directory, `${file}.sha256`), 'utf8').trim().split(/\s+/);
    if (digest !== sha256(path.join(directory, file)) || filename !== file) throw new Error(`Artifact checksum mismatch: ${file}`);
    return digest;
}

function publishRelease(options, remote, releases, nginxRegistry) {
    const { tag, sha, digest, directory, gates } = options;
    const version = versionOf(tag);
    if (!/^[a-f0-9]{40}$/.test(sha) || !['archive', 'container'].every((gate) => gates[gate] === 'success')) {
        throw new Error('Successful archive and container gates for the release SHA required');
    }
    const archive = `eXtplorer-${version}-release.zip`;
    const files = [archive, `${archive}.sha256`];
    verifyChecksum(directory, archive);
    assertManifest(remote.inspect(version), digest);
    if (requiresCompose(tag)) {
        if (gates.compose !== 'success') throw new Error('Successful Compose deployment gate for the release SHA required');
        const bundle = composeFilename(tag);
        const evidence = JSON.parse(fs.readFileSync(path.join(directory, 'compose-verification.json'), 'utf8'));
        if (evidence.tag !== tag || evidence.sha !== sha || evidence.app !== digest ||
            evidence.checksum !== verifyChecksum(directory, bundle)) throw new Error('Compose bundle differs from verified release artifacts');
        if (!/^sha256:[a-f0-9]{64}$/.test(evidence.nginx)) throw new Error('Missing verified Nginx digest');
        assertManifest(nginxRegistry.inspect(version), evidence.nginx);
        files.push(bundle, `${bundle}.sha256`);
    }
    let release = releases.get(tag);
    if (!release) {
        release = releases.create(tag, sha, path.join(directory, 'release-notes.md'));
    }
    if (!release || release.target_commitish !== sha) throw new Error('Release points to a different commit');
    const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'extplorer-publish-'));
    try {
        for (const file of files) {
            if (!release.assets.some((asset) => asset.name === file)) {
                if (!release.draft) throw new Error('Published release is missing an immutable asset');
                releases.upload(tag, path.join(directory, file));
            }
            releases.download(tag, file, temporary);
            if (sha256(path.join(temporary, file)) !== sha256(path.join(directory, file))) throw new Error(`Refusing to replace differing asset ${file}`);
        }
        if (!release.draft) {
            // A retry after a lost API response may already have finished.
            for (const alias of version.includes('-') ? [] : [version.split('.').slice(0, 2).join('.'), version.split('.')[0], 'latest']) {
                let current;
                try { current = remote.inspect(alias); } catch (error) { if (!isMissing(error)) throw error; }
                if (!current) remote.set(alias, [digest]);
                assertManifest(remote.inspect(alias), digest);
            }
            return;
        }
        promoteAliases(tag, digest, remote, () => {
            try { releases.publish(release, version.includes('-')); }
            catch (error) {
                // Do not roll back a successful publication whose response was lost.
                if (releases.get(tag)?.draft !== false) throw error;
            }
        }, (state) => fs.writeFileSync(path.join(directory, 'publication-state.json'), JSON.stringify({ sha, ...state }, null, 2) + '\n'));
    } finally { fs.rmSync(temporary, { recursive: true, force: true }); }
}

if (require.main === module) {
    try {
        const tag = process.env.RELEASE_TAG;
        const remote = registry(process.env.IMAGE_NAME || 'ghcr.io/soerennb/extplorer3');
        const releases = github(process.env.GITHUB_REPOSITORY);
        switch (process.argv[2]) {
            case 'source-run': {
                const id = process.env.RELEASE_SOURCE_RUN;
                if (!/^\d+$/.test(id || '')) throw new Error('Invalid source run ID');
                const endpoint = `repos/${process.env.GITHUB_REPOSITORY}`;
                const api = (resource) => JSON.parse(command('gh', ['api', `${endpoint}/${resource}`]));
                const run = api(`actions/runs/${id}`);
                versionOf(run.head_branch);
                const commit = api(`commits/${run.head_branch}`).sha;
                const jobs = [];
                for (let page = 1; ; page++) {
                    const batch = api(`actions/runs/${id}/jobs?per_page=100&page=${page}`).jobs;
                    jobs.push(...batch);
                    if (batch.length < 100) break;
                }
                const source = verifySourceRun(run, jobs, commit, true);
                const { artifacts } = api(`actions/runs/${id}/artifacts?name=release-publication`);
                fs.appendFileSync(process.env.GITHUB_OUTPUT, [
                    `release_tag=${source.tag}`,
                    `release_sha=${source.sha}`,
                    `requires_compose=${requiresCompose(source.tag)}`,
                    `compose_verified=${hasSuccessfulCompose(jobs)}`,
                    `has_publication_evidence=${artifacts.some(({ name, expired }) => name === 'release-publication' && !expired)}`,
                    '',
                ].join('\n'));
                break;
            }
            case 'source-manifest': {
                const manifest = JSON.parse(fs.readFileSync(path.join(process.env.RELEASE_DIRECTORY || 'release-artifacts', 'manifest.json')));
                if (manifest.tag !== tag || manifest.sha !== process.env.RELEASE_SHA) throw new Error('Source manifest differs from verified tag/commit');
                assertManifest(remote.inspect(versionOf(tag)), manifest.digest);
                fs.appendFileSync(process.env.GITHUB_OUTPUT, `manifest_digest=${manifest.digest}\n`);
                break;
            }
            case 'manifest': {
                const sources = fs.readdirSync('digests').filter((file) => /^[a-f0-9]{64}$/.test(file)).map((file) => `sha256:${file}`);
                const digest = createVersionManifest(tag, sources, remote);
                fs.writeFileSync('manifest.json', JSON.stringify({ tag, sha: process.env.RELEASE_SHA, digest }, null, 2) + '\n');
                if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `manifest_digest=${digest}\n`);
                console.log(digest);
                break;
            }
            case 'promote': {
                const release = releases.get(tag);
                if (!release || release.draft || release.prerelease) throw new Error('Only a published stable release can be promoted manually');
                promoteAliases(tag, remote.inspect(versionOf(tag)).digest, remote);
                break;
            }
            case 'publish':
                publishRelease({ tag, sha: process.env.RELEASE_SHA, digest: process.env.MANIFEST_DIGEST,
                    directory: process.env.RELEASE_DIRECTORY || 'release-artifacts', gates: JSON.parse(process.env.RELEASE_GATES || '{}') },
                remote, releases, registry('ghcr.io/soerennb/extplorer3-nginx'));
                break;
            default: throw new Error('Usage: node scripts/release-publication.cjs <manifest|publish|promote|source-run|source-manifest>');
        }
    } catch (error) { console.error(error); process.exitCode = 1; }
}

module.exports = { assertManifest, composeFilename, createVersionManifest, promoteAliases, publishRelease, github, requiresCompose, verifySourceRun, versionOf };
