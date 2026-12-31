# CI and releases

[Back to the README](../README.md)

## Workflows

| Workflow     | Runs on          | What it does                                            |
| ------------ | ---------------- | ------------------------------------------------------- |
| `ci.yml`     | Pull requests    | Calls `checks.yml`                                      |
| `deploy.yml` | Merges to `main` | Calls `checks.yml`, then releases, builds and publishes |
| `checks.yml` | Called by both   | Eight jobs, side by side                                |

```mermaid
flowchart LR
  subgraph checks [checks.yml, all at once]
    Formatting
    lc[Lint code]
    ls[Lint styles]
    lh[Lint HTML]
    Types
    Chromium
    Firefox
    WebKit
  end
  checks --> release[Release and build] --> publish[Publish]
```

Both are meant to finish within five minutes. Nothing in `checks.yml` waits for anything else, so it
takes as long as its slowest job, which is a browser. After a merge, the release has to wait for the
checks, and publishing has to wait for the release, because the footer shows the version that the
release has just chosen. Every job has a time limit.

If the browser jobs become slow as tests are added, split each with Playwright's `--shard`.

To protect `main`, require the check called **All checks passed**.

## Releases

Merging to `main` releases the site. [semantic-release](https://semantic-release.org) reads the
commit messages since the last release, chooses the version, updates `CHANGELOG.md` and the version
in `package.json`, commits them, tags that commit and makes a GitHub release.

Write commit messages as [Conventional Commits](https://www.conventionalcommits.org):

| Message                        | Release                           |
| ------------------------------ | --------------------------------- |
| `fix: …`                       | 1.0.0 → 1.0.1                     |
| `feat: …`                      | 1.0.0 → 1.1.0                     |
| `feat!: …`                     | 1.0.0 → 2.0.0                     |
| `chore: …`, `docs: …`, `ci: …` | None. The site is still published |

When a pull request is squashed, its title becomes the message. **The first merge must be a `feat:`**,
which makes version 1.0.0.

Do not edit `CHANGELOG.md` or the version by hand. The version in the site's footer opens the
changelog.

If `main` is protected, let GitHub Actions push to it, or the release cannot commit.

## Updates

Dependabot opens one pull request a month for packages and one for actions. Actions are pinned to a
commit, with the version in a comment beside it. pnpm waits a day before using a newly published
version, in case it is malicious, so the newest release can take a day to become available.
