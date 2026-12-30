# Agent Instructions

## Issue Tracking

This project uses **bd (beads)** for issue tracking.
Run `bd prime` for workflow context, or install hooks with `bd hooks install` for auto-injection.

**Quick reference:**

```bash
bd ready                         # Find unblocked work
bd show <id>                     # View issue details
bd update <id> --claim           # Claim work
bd create --title="Title" --type task --priority 2
bd close <id>                    # Complete work
bd dolt push                     # Push beads to Dolt remote
```

For full workflow details: `bd prime`

## CSP Implementation Rules (Must Follow)

To avoid CSP warnings and regressions:

- **No inline scripts/styles**: prefer external JS/CSS files. If inline is unavoidable, always add `<?= csp_script_nonce() ?>` / `<?= csp_style_nonce() ?>` to the `<script>`/`<style>` tag.
- **No inline event handlers**: avoid `onclick=`, `onload=`, etc. Use JS event listeners in a script file or a nonce’d script block.
- **No `style=` attributes**: move styles into CSS classes and include them in a nonce’d `<style>` block or external stylesheet.
- **Keep CSP strict**: do not add `unsafe-inline` back to `script-src` or `style-src`. If a new use case requires it, refactor instead.
- **Before finishing**: scan `app/Views` for inline scripts/styles/handlers and ensure they follow the rules above.

## Localization & Translations

When adding new user-facing strings to the application:

- **Check existing strings**: Before adding a new key, search `resources/i18n/en/` (frontend) or `app/Language/en/` (backend) to see if an appropriate string or key already exists.
- **Update all files**: New strings **MUST** be added to all available language files.
    - Frontend: matching domain files in `resources/i18n/en/`, `de/`, `fr/`, and `sk/`.
    - Backend: `app/Language/en/` and any other locale directories present.
- **Maintain Consistency**: Keep keys identical across all files. If a translation is unknown, use the English version as a temporary placeholder rather than leaving the key out.
- **Verify JSON**: After editing, run `composer i18n:build` and `composer i18n:check`.

## Translation Runtime & Build Contract

- PHP and browser translation loaders must use `public/assets/i18n/<locale>.json`. `resources/i18n/` is a build input and must not be required by an installed application.
- Every deployable archive and image must contain `public/assets/i18n/locales.json` and every language bundle listed in it, including English.
- Generate and validate runtime bundles before packaging. Verify each final ZIP and TAR.GZ with `php scripts/check-release-i18n.php <archive>` before release; local and GitHub archive builds enforce this automatically.
- Preserve the archive gate even when CI checks are reused. It tests the packaged Login controller without translation sources; checkout tests alone do not catch missing packaged files.
- See [the translation runtime and release contract](docs/translations.md#runtime-and-release-contract) for the build sequence and requirements.

## HTTP Routing & CSRF Regression Contract

- Match HTTP routes using `IncomingRequest::getPath()`, which excludes the installation directory and configured index page. Do not classify routes using the full URL path.
- Preserve `X-CSRF-HASH` on API and public-share responses, including the `428` step-up challenge and controller validation errors. Keep CSRF randomization and regeneration enabled.
- Test routing changes at the domain root and in a subdirectory, both with and without `index.php`, using real `SiteURI` instances and the CSRF verifier.
- Before releasing a native archive, run the [native release routing checks](tests/e2e/README.md#native-release-routing-checks) against the extracted final ZIP. The existing Docker smoke suite uses root URLs and does not cover this deployment matrix.

## Dependency Maintenance & Release Checks

- Prioritize security fixes, then patch/minor updates within the existing release lines. Track major migrations separately; never suppress an advisory to avoid a required migration.
- Keep Docker, Compose, CI and documented tool versions consistent. Update lockfiles with the package manager and minimize unrelated dependency changes.
- Audit locked Composer/NPM packages and the built container before release. Network errors and jobs that never acquire a GitHub runner are incomplete checks, not successful audits; rerun them.
- Review the copied browser asset inventory as well as package-managed dependencies. Do not infer a version for unidentified bundles.
- Record the commit, tool/dependency versions, audit and test results, archive checksums and all four native routing results with release evidence.
- Follow the [dependency update and release checks](docs/dependency-updates.md) for commands, inventory and required evidence.

## Docker Note

- Docker uses an init container to populate the shared code volume; updates refresh automatically based on the image version marker.

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:6ffdf896 -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for durable project facts — not per-tool memory files, which fragment across accounts; keep per-operator preferences in your harness's own memory

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/core-concepts/sync-concepts.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   bd dolt push
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**
- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.
<!-- END BEADS INTEGRATION -->
