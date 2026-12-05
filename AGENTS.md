# AGENTS.md

Rules and context for AI coding agents (Claude Code, Codex, Copilot, Cursor, ...) and for humans.
Read this file first. Then read the docs it links to.

## Project in one paragraph
Looney Tooney is a small 2D browser game. It uses plain ES5 JavaScript and an HTML5 `<canvas>` (1100 × 600). It has **no build step, no dependencies and no tests**. GitHub Pages serves the repo root from `master`: https://team-kepler.github.io/looney-tooney/. A merge to `master` goes live at once.

## Read before you change code
| File | Why |
|---|---|
| [docs/architecture.md](docs/architecture.md) | Parts, script load order, how one frame runs, known risks |
| [docs/game-rules.md](docs/game-rules.md) | The game rules as a spec. This is the source of truth for game behavior. |
| [docs/ux-plan.md](docs/ux-plan.md) | Work order (phases) and the issue for each item |
| [docs/adr/](docs/adr/README.md) | The design decisions. Do not work against an accepted ADR. |

## Workflow rules (MUST)
1. **Never push.** Do not run `git push` (or any command that pushes) until the maintainer has reviewed the change and asks you to push.
2. **Do not commit unless the maintainer asks.** Leave the changes in the working tree for review.
3. **After every file change, report:**
   - the list of changed files, and
   - a ready commit message (see [Commit messages](#commit-messages)).
4. **Branch:** work on one branch per issue. Never commit to `master`. See [Branches and pull requests](#branches-and-pull-requests).
5. **Outward actions** (create or edit issues, comments, PRs, labels, releases) need an explicit request from the maintainer.
6. **Never rewrite git history** (`rebase` of pushed commits, `push --force`, `filter-repo`). The repo size cleanup in #13 needs a team decision first.

## Branches and pull requests
Only admins can push to `master`. Everyone else, people and agents, changes `master` through a pull request (PR).

1. **One issue, one branch, one PR.** Create the branch from the issue, so GitHub links them:
   ```sh
   gh issue develop <N> --name <type>/<N>-<short-name> --checkout
   ```
   Always give `--name`. Without it, GitHub picks a name like `23-ci-lint-html-check` that fails the branch check. On the website, use **Create a branch** on the issue page, and type the same name.
2. **Branch name:** `<type>/<issue number>-<short-name>`, in lowercase with `-` between words. Example: `fix/6-small-logic-bugs`.
   - Use a type from [Commit messages](#commit-messages). Use `fix` for a bug.
   - A small change with no issue (for example a typo): `<type>/<short-name>`, for example `docs/fix-typo-readme`. The PR text then says `No issue: <reason>`.
3. **No write rights?** Fork the repo. Use the same branch names in your fork. `gh issue develop` does not work for you, so the PR text (item 5) links the issue.
4. **PR title:** the same form as a commit message (`fix: ...`).
5. **PR text:** write `Fixes #N` (the merge closes the issue) or `Refs #N` (the PR does only part of it). With no issue, write `No issue: <reason>`. The PR check fails without one of these lines. When the branch name has an issue number, the line must name that issue. Copy the checks from [Run and check](#run-and-check). Mark what you checked. The PR checks must be green.
6. **Review:** an admin reviews and merges the PR. GitHub does not run the checks on the first PR of a new contributor. An admin must click **Approve and run workflows** on the PR page first. Do not merge your own PR. Only admins may merge their own PR with no other review.
7. **After the merge:** the change goes live at once. Delete the branch.

Agents: rules 1 and 2 still apply. Make the branch, but commit and push only when the maintainer asks.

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

## Commit messages
Use [Conventional Commits](https://www.conventionalcommits.org/): `type: short summary in imperative mood`.
Types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`.
- The first line is 72 characters or fewer.
- Add a body with `-` bullets when the change has more than one part.
- Refer to issues with `Fixes #N` (closes the issue) or `Refs #N`.
- Add the co-author line that your agent tool asks for, if any.

Example:
```
fix: clamp audio volume to 0..1

- Stop Vol+/Vol- from throwing IndexSizeError past the limits
- Round to one decimal so the steps stay even

Fixes #2
```

## Run and check
```sh
python3 -m http.server 8000
# intro:  http://localhost:8000/
# game:   http://localhost:8000/CanvasGame.html
```
There are no automated tests yet (#24).

CI runs 4 checks on each PR ([ADR-0008](docs/adr/0008-ci-checks-on-pull-requests.md)): **Branch and title**, **ESLint**, **HTML** and **Paths**. HTML checks only the HTML files that the PR changes (old problems: #30). ESLint and Paths check all files. Run the same checks locally before you open a PR (Node.js 20.19 or newer):
```sh
npx --yes eslint@10.16.0 .
npx --yes html-validate@11.24.0 index.html CanvasGame.html
node .github/scripts/check-paths.mjs
```
When you change a tool version, change it in `.github/workflows/pr-checks.yml` and here.

Before you report a change as done, also do these checks by hand:
- [ ] The browser console shows no errors on both pages.
- [ ] You can play: move, SPACE for each hero (O / I / P), catch a bonus, get hit, and reach Game Over.
- [ ] If you changed a game rule, the PR text says which rule. A maintainer updates `docs/game-rules.md` after the merge.
- To see hit boxes: uncomment `drawBoundingBoxes()` in `render()` in `scripts/main.js`. Do not commit it uncommented (#26 will add a key for this).

Say what you checked and what you could not check (for example: "I did not test on a 120 Hz screen").

## Code rules
- **No build, no npm packages, no frameworks** ([ADR-0002](docs/adr/0002-plain-javascript-no-build.md)). Changing this needs a new ADR (see #24 for ES modules). CI tools run with `npx` only. Do not add a `package.json` ([ADR-0008](docs/adr/0008-ci-checks-on-pull-requests.md)).
- **Match the current style:** ES5, `var`, one global constructor per file in the IIFE pattern (`var Thing = (function () { ... return Thing; }());`), 4-space indent, single quotes.
- **Script order matters.** A new script goes in `CanvasGame.html` before the first script that uses it. Say so in the PR text. A maintainer updates the load order in `docs/architecture.md` after the merge.
- **Do not add new globals** when you can avoid it. Do not add to `Array.prototype` or other built-ins.
- **Speeds are pixels per frame** until #3 is done. Do not mix in time-based values before then.
- **Keep character art separate from logic** ([ADR-0007](docs/adr/0007-keep-third-party-characters-for-now.md)). Look up sprites by a hero id. Do not spread sprite paths through the game logic.
- Keep changes small and on one topic. Do not reformat files you do not change.

## Assets
- Do not add files larger than 1 MB without asking. The repo is already too large (#13).
- Add only assets with a clear license (CC0 / CC-BY / OFL / our own work). Write their source in the commit message and in `CREDITS.md` when it exists (#14).
- Do not add new copyrighted characters, music or logos.

## Docs rules
- Only maintainers edit `docs/game-rules.md`, `docs/ux-plan.md`, `docs/architecture.md` and `docs/adr/` ([ADR-0009](docs/adr/0009-maintainers-update-docs-after-merge.md)). They do it after the PR is merged. Contributors do not change these docs in their PR.
- Contributors: say in the PR text which game rule, plan item, structure (for example the script load order) or design decision the PR changes.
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
