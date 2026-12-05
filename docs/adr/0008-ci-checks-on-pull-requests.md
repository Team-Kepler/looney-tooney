# 0008. Check each pull request in CI

- Status: Accepted
- Date: 2026-12-02

## Context
A merge to `master` goes live at once on GitHub Pages ([ADR-0005](0005-static-hosting-github-pages.md)). Nothing checked a change before that. `AGENTS.md` has rules for branch names and PR titles, but only a reviewer checked them, by hand. [ADR-0002](0002-plain-javascript-no-build.md) says "no linter". The game must still have no build step and no npm dependencies.

## Decision
We run GitHub Actions on each pull request ([#23](https://github.com/Team-Kepler/looney-tooney/issues/23)). The workflow `.github/workflows/pr-checks.yml` has 4 jobs:
- **Branch and title:** a shell regex checks the branch name, the PR title and the issue line in the PR text against `CONTRIBUTING.md`. `revert-*` branches and `Revert "..."` titles also pass.
- **ESLint:** checks all JavaScript files. The scripts share globals, so a change in one file can break another. It accepts the latest syntax. The style rules for modern code come with [#29](https://github.com/Team-Kepler/looney-tooney/issues/29).
- **HTML:** `html-validate` (preset `standard`) checks the HTML files that the PR changes.
- **Paths:** a small Node script checks local links and asset paths in all files.

A weekly workflow checks web links with lychee. Web links do not block pull requests.

Rules for the tools:
- The tools run only in CI or on a developer machine, with `npx` or `node`. The repo has no `package.json` and no `node_modules`. The game itself does not change.
- Each tool has an exact version. Each action is pinned to a commit SHA.
- The workflow uses the `pull_request` trigger and a read-only token. PR text goes to the shell only through `env:`.
- An admin makes the 4 PR jobs required status checks on `master`.

## Consequences
- 🟢 Each PR shows a green or red check before review. The branch and title rules are enforced.
- 🟢 A PR that moves or deletes an asset fails when another file still points to it.
- 🔴 The HTML check sees old HTML only when a PR changes it. Old failures stay until then. They are in issues ([#30](https://github.com/Team-Kepler/looney-tooney/issues/30)).
- 🔴 The config files `eslint.config.mjs` and `.htmlvalidate.json` sit in the repo root, so GitHub Pages also serves them. They hold no secrets.
- 🔴 To change a tool version, edit the workflow and `CONTRIBUTING.md` together.
- This ADR adds tools next to [ADR-0002](0002-plain-javascript-no-build.md). It does not change the "no build step" decision.
