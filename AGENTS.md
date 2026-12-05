# AGENTS.md

Rules and context for AI coding agents (Claude Code, Codex, Copilot, Cursor, ...) and for maintainers.
Read this file first. Then read the docs it links to.
The rules for all contributors (branches, commits, PRs, checks, code, assets) are in [CONTRIBUTING.md](CONTRIBUTING.md). Agents follow them too. This file adds the rules for agents and maintainers.

## Project in one paragraph
Looney Tooney is a small 2D browser game. It uses plain ES5 JavaScript and an HTML5 `<canvas>` (1100 × 600). It has **no build step, no dependencies and no tests**. GitHub Pages serves the repo root from `master`: https://team-kepler.github.io/looney-tooney/. A merge to `master` goes live at once.

## Read before you change code
| File | Why |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md) | Branches, commit messages, pull requests, checks, code rules and assets, with examples |
| [docs/architecture.md](docs/architecture.md) | Parts, script load order, how one frame runs, known risks |
| [docs/game-rules.md](docs/game-rules.md) | The game rules as a spec. This is the source of truth for game behavior. |
| [docs/ux-plan.md](docs/ux-plan.md) | Work order (phases) and the issue for each item |
| [docs/adr/](docs/adr/README.md) | The design decisions. Do not work against an accepted ADR. |

## Workflow rules (MUST)
1. **Never push.** Do not run `git push` (or any command that pushes) until the maintainer has reviewed the change and asks you to push.
2. **Do not commit unless the maintainer asks.** Leave the changes in the working tree for review.
3. **After every file change, report:**
   - the list of changed files, and
   - a ready commit message (see [Commit messages](CONTRIBUTING.md#4-commit-messages)).
4. **Branch:** work on one branch per issue. Never commit to `master`. See [Branches](CONTRIBUTING.md#3-branches) and [Agents and maintainers](#agents-and-maintainers).
5. **Outward actions** (create or edit issues, comments, PRs, labels, releases) need an explicit request from the maintainer.
6. **Never rewrite git history** (`rebase` of pushed commits, `push --force`, `filter-repo`). The repo size cleanup in #13 needs a team decision first.

## Agents and maintainers
Only admins can push to `master`. Everyone else, people and agents, changes `master` through a pull request (PR). Follow [CONTRIBUTING.md](CONTRIBUTING.md) for branches, commits and PRs. These rules come on top:

1. **Branch from the issue.** Agents and maintainers have write rights. They do not need a fork. Create the branch from the issue, so GitHub links them:
   ```sh
   gh issue develop <N> --name <type>/<N>-<short-name> --checkout
   ```
   Always give `--name`. Without it, GitHub picks a name like `23-ci-lint-html-check` that fails the branch check. On the website, use **Create a branch** on the issue page, and type the same name.
2. **Agents:** workflow rules 1 and 2 still apply. Make the branch, but commit and push only when the maintainer asks. Add the co-author line that your agent tool asks for, if any.
3. **Review:** an admin reviews and merges the PR. Do not merge your own PR. Only admins may merge their own PR with no other review.
4. **First PR of a new contributor:** GitHub does not run the checks. Look at the changed files first. If the PR changes nothing in `.github/`, click **Approve and run workflows** on the PR page.
5. **After the merge:** the change goes live at once. Delete the branch. Update the docs ([Docs rules](#docs-rules)).

## Issues
Write every issue the same way, also when an agent writes it. Agents: rule 5 still applies. Open or edit an issue only when the maintainer asks.

1. **Search first.** Do not open a duplicate: `gh issue list --state all --search "<words>"`.
2. **Title:** short and plain. It names the problem or the goal.
3. **Body:** use these sections, in this order:
   - `## Why`: the problem, and who feels it. For a bug, use `## What happens` and `## Where` (with `file:line` links) instead.
   - `## Proposal` (or `## Fix` for a bug): what to do.
   - `## Depends on`: the issues that must be closed first, as `#N`. Leave this section out when nothing blocks the issue.
   - `## Done when`: checkboxes that a reviewer can test.
4. **Type and area labels:** one type label (`bug`, `enhancement`, `docs`, `question`). Add area labels that fit (`ux`, `engineering`, `repo`, `legal`). Add `good first issue` for small, clear work.
5. **Order label** (`1`, `2`, `3`, ...): it shows what to do first.
   - `1`: nothing blocks the issue, or all its blockers are closed.
   - Else: the highest order label of its open blockers, plus 1.
6. **Blocked by:** for each issue in `## Depends on`, add a GitHub "Blocked by" link. Then GitHub shows "Blocked" until the blocker is closed:
   ```sh
   gh api -X POST repos/Team-Kepler/looney-tooney/issues/<N>/dependencies/blocked_by \
     -F issue_id="$(gh api repos/Team-Kepler/looney-tooney/issues/<blocker> --jq .id)"
   ```
7. **No write rights?** You cannot set labels or links. Write the `## Depends on` section. A maintainer adds the labels and the links.
8. **Plan:** if the issue is a new plan item, a maintainer adds it to `docs/ux-plan.md` (see [Docs rules](#docs-rules)).

To pick the next issue: take one with label `1`. If none is left, take a `2` that GitHub does not show as "Blocked".

## Checks, code rules and assets
See [CONTRIBUTING.md](CONTRIBUTING.md): [Checks](CONTRIBUTING.md#6-checks), [Code rules](CONTRIBUTING.md#8-code-rules) and [Assets](CONTRIBUTING.md#9-assets).
- Before you report a change as done, run the checks and do the checks by hand. Say what you checked and what you could not check.
- When you change a tool version, change it in `.github/workflows/pr-checks.yml` and in `CONTRIBUTING.md`.
- When you change a contributor rule, change `CONTRIBUTING.md`, the PR template (`.github/pull_request_template.md`) and the CI check messages together.

## Docs rules
- Only maintainers edit `docs/game-rules.md`, `docs/ux-plan.md`, `docs/architecture.md` and `docs/adr/` ([ADR-0009](docs/adr/0009-maintainers-update-docs-after-merge.md)). They do it after the PR is merged. Contributors do not change these docs in their PR.
- Contributors say in the PR text which game rule, plan item, structure (for example the script load order) or design decision the PR changes ([CONTRIBUTING.md](CONTRIBUTING.md#10-docs)).
- Maintainers:
  - A change to game behavior → update `docs/game-rules.md`.
  - A change to structure, tools, hosting or a dependency → add an ADR in `docs/adr/` (copy `template.md`, use the next number, update `docs/adr/README.md`). Do not edit an accepted ADR. Supersede it with a new one.
  - A finished or new plan item → update `docs/ux-plan.md`.
  - A change to the parts, the script load order or the frame flow → update `docs/architecture.md`.
- Write docs in short, plain sentences.

## Never
- Commit secrets, tokens or `.env` files.
- Change the GitHub Pages or repo settings.
- Delete or move assets without checking where they are used (`grep -rn "<file name>" scripts styles *.html`).
