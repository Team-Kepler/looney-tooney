# Contributing to Looney Tooney

Thank you for your help! This page has all the rules for issues, branches, commits and pull requests (PRs). Each rule has examples.

Read this page before your first PR. CI checks most of these rules on each PR. A PR that breaks them cannot be merged.

## Contents
- [Quick start](#quick-start)
- [1. Find or report an issue](#1-find-or-report-an-issue)
- [2. Set up](#2-set-up)
- [3. Branches](#3-branches)
- [4. Commit messages](#4-commit-messages)
- [5. Pull requests](#5-pull-requests)
- [6. Checks](#6-checks)
- [7. Fix a failing check](#7-fix-a-failing-check)
- [8. Code rules](#8-code-rules)
- [9. Assets](#9-assets)
- [10. Docs](#10-docs)

## Quick start
1. Pick an issue that has no assignee.
2. Fork the repo and clone your fork.
3. Make a branch: `<type>/<issue number>-<short-name>`, for example `fix/6-small-logic-bugs`.
4. Change the code. Commit with messages like `fix: make getRandomInt include max`.
5. Run the checks and play the game once.
6. Push and open a PR. The title has the same form as a commit message.
7. In the PR text, write `Fixes #6` (or `Refs #6`). Say what you checked.
8. Wait for the review. Fix what the reviewer asks for in new commits on the same branch.

The sections below explain each step.

## 1. Find or report an issue
Each change starts with an issue. Small changes like a typo are the only exception (see [No issue](#no-issue)).

**To find work:**
- Issues with the label `good first issue` are small and clear.
- The labels `1`, `2`, `3`, ... show the order. Take an issue with label `1` first.
- Do not take an issue that GitHub shows as "Blocked".
- Take only an issue that has no assignee. An assignee means that someone already works on it.

**To report a bug or an idea:**
1. Search first, also in closed issues. Do not open a duplicate.
2. Click **New issue** and pick **Bug report** or **Feature request**.
3. Fill in each section of the template.

You cannot set labels. A maintainer adds them.

## 2. Set up
You do not need write rights. Work in your own fork.

```sh
# 1. On GitHub, click "Fork". Then clone your fork:
git clone https://github.com/<your-name>/looney-tooney.git
cd looney-tooney

# 2. Add the main repo as "upstream", to get new changes:
git remote add upstream https://github.com/Team-Kepler/looney-tooney.git

# 3. Run the game:
python3 -m http.server 8000
# intro: http://localhost:8000/
# game:  http://localhost:8000/CanvasGame.html
```

The game has no build step and no dependencies. You need only a browser and Python 3 (or any static web server). For the checks you also need Node.js 20.19 or newer.

## 3. Branches
Make one branch for each issue. Start it from the newest `master` of the main repo:

```sh
git fetch upstream
git switch -c fix/6-small-logic-bugs upstream/master
```

**The name:** `<type>/<issue number>-<short-name>`
- `<type>` is one of the types in [Commit messages](#4-commit-messages). Use `fix` for a bug.
- `<issue number>` is the number of the issue, with no `#`.
- `<short-name>` is a few words in lowercase, with `-` between them.

| Branch name | OK? | Why |
|---|---|---|
| `fix/6-small-logic-bugs` | ✅ | |
| `feat/8-pause-and-restart` | ✅ | |
| `docs/fix-typo-readme` | ✅ | A small change with no issue. See [No issue](#no-issue). |
| `fix-zero-handling` | ❌ | No type and no `/`. No issue number. |
| `fix/6_small_logic_bugs` | ❌ | Use `-`, not `_`. |
| `Fix/6-Small-Bugs` | ❌ | Use lowercase only. |
| `bugfix/6-small-logic-bugs` | ❌ | `bugfix` is not a type. Use `fix`. |
| `6-small-logic-bugs` | ❌ | No type. GitHub makes names like this when you click **Create a branch** and do not type a name. |
| `master` | ❌ | Never work on `master`, also not in your fork. |

**Important:** choose the name before you open the PR. You cannot rename the branch of an open PR. A wrong name means a new PR (see [Fix a failing check](#7-fix-a-failing-check)).

## 4. Commit messages
We use [Conventional Commits](https://www.conventionalcommits.org/).

**The form:**
```
<type>: <short summary>

- <what changed, one part per bullet>
- <and why, if it is not clear>

Fixes #<issue number>
```

**The types:**
| Type | Use it for |
|---|---|
| `feat` | A new feature that players or developers can see |
| `fix` | A bug fix |
| `docs` | Only text in docs or comments |
| `refactor` | A code change that does not change what the game does |
| `perf` | A change that makes the game faster |
| `test` | Tests |
| `chore` | Repo housekeeping, for example `.gitignore` |
| `ci` | The CI workflows in `.github/` |

**The rules:**
- The first line has the form `type: summary`. There is one space after the `:`.
- The first line is 72 characters or fewer.
- Write the summary as a command: "add", "fix", "remove". Not "added", "fixes" or "removing".
- One commit does one thing. Two fixes are two commits.
- Add a body with `-` bullets when the change has more than one part. Leave one empty line after the first line.
- Name the issue in the last line: `Fixes #N` when the commit finishes the issue, `Refs #N` when it does only a part.

| First line | OK? | Why |
|---|---|---|
| `fix: make getRandomInt include max in its range` | ✅ | |
| `feat: add a pause key (P)` | ✅ | |
| `docs: fix a typo in README` | ✅ | |
| `Fix zero handling` | ❌ | No type. |
| `fix:make getRandomInt include max` | ❌ | No space after `:`. |
| `fix: fixed the bonus sprite` | ❌ | Not a command. Write `fix: show the right bonus sprite for Bugs`. |
| `bugfix: clamp the volume` | ❌ | `bugfix` is not a type. Use `fix`. |
| `fix: stuff` | ❌ | Says nothing. Name what you fixed. |
| `update` | ❌ | No type, says nothing. |

**A full example:**
```
fix: clamp audio volume to 0..1

- Stop Vol+/Vol- from throwing IndexSizeError past the limits
- Round to one decimal so the steps stay even

Fixes #2
```

## 5. Pull requests
Push your branch to your fork. Then open the PR on GitHub (**Compare & pull request**), or with the GitHub CLI:

```sh
git push -u origin fix/6-small-logic-bugs
gh pr create --repo Team-Kepler/looney-tooney
```

GitHub fills the PR text with a template. Fill in each part.

### The title
The title has the same form as a commit message: `<type>: <summary>`, 72 characters or fewer.

| Title | OK? |
|---|---|
| `fix: treat 0 as a value and fix small logic bugs` | ✅ |
| `Fix zero handling` | ❌ No type. |

### The text
The text must name the issue in one of these lines. CI fails without it.

| Line | Use it when |
|---|---|
| `Fixes #6` | The PR does all the work of issue 6. The merge closes the issue. |
| `Refs #6` | The PR does only a part of issue 6. The issue stays open. |
| `No issue: fix a typo in README` | A small change with no issue. See [No issue](#no-issue). |

If the branch name has an issue number, the line must name that issue. The branch `fix/6-small-logic-bugs` needs `Fixes #6` or `Refs #6`.

The text also says:
- what the PR changes, in a few bullets,
- what you checked, and what you did not check (see [Checks](#6-checks)),
- which game rule, plan item, script load order or design decision the PR changes, if any. A maintainer then updates the docs (see [Docs](#10-docs)).

**A full example:**
```markdown
## What
- Make getRandomInt include max, so spikes stay at x 50–900
- Treat 0 as a value in Vector2 and Rectangle
- Show the right bonus sprite for each hero

Fixes #6

## Docs
No game rule changes. The code now matches docs/game-rules.md.

## Checks
- [x] ESLint, HTML and Paths pass locally
- [x] No console errors on both pages
- [x] Played: move, SPACE for O / I / P, caught a bonus with each hero, got hit, reached Game Over
- [ ] Not checked: Firefox and Safari
```

### No issue
A small change does not need an issue. Examples: a typo, a broken link, a wrong word in a comment.
- The branch name has no number: `docs/fix-typo-readme`.
- The PR text says why: `No issue: fix a typo in README`.

Anything bigger needs an issue first. If you are not sure, open an issue.

### Allow edits by maintainers
Keep the box **Allow edits by maintainers** on. Then a maintainer can fix a small thing in your branch, and you do not have to wait for another review round.

### Your first PR
GitHub does not run the checks on the first PR of a new contributor. A maintainer must start them first. This can take some time. You do not need to do anything.

### Review
- A maintainer reviews and merges the PR. Do not merge your own PR.
- Fix what the reviewer asks for in **new commits** on the same branch. Push them. The PR updates by itself.
- Do not force-push and do not open a new PR for review changes.
- When you change the PR title or text, CI runs again.
- A merge goes live at once on https://team-kepler.github.io/looney-tooney/.

## 6. Checks
### CI checks
CI runs 4 checks on each PR. All 4 must be green.

| Check | What it checks |
|---|---|
| **Branch and title** | The branch name ([Branches](#3-branches)), the PR title ([Pull requests](#the-title)) and the issue line in the PR text ([The text](#the-text)). |
| **ESLint** | All JavaScript files, for errors. |
| **HTML** | The HTML files that the PR changes. |
| **Paths** | Links and asset paths in all files point to files that exist. |

Run the same checks on your computer before you push:
```sh
npx --yes eslint@10.16.0 .
npx --yes html-validate@11.24.0 index.html CanvasGame.html
node .github/scripts/check-paths.mjs
```

The HTML check on your computer also shows old problems in files that you did not change ([#30](https://github.com/Team-Kepler/looney-tooney/issues/30)). CI checks only the HTML files that you change.

### Checks by hand
There are no automated tests yet ([#24](https://github.com/Team-Kepler/looney-tooney/issues/24)). Play the game once before you open the PR:
- [ ] The browser console shows no errors on both pages.
- [ ] Move left and right.
- [ ] Press SPACE for each hero (O / I / P).
- [ ] Catch a bonus. Switch the hero while a bonus falls.
- [ ] Get hit.
- [ ] Reach Game Over.

To see the hit boxes: uncomment `drawBoundingBoxes()` in `render()` in `scripts/main.js`. Do not commit it uncommented ([#26](https://github.com/Team-Kepler/looney-tooney/issues/26) will add a key for this).

In the PR text, say what you checked and what you could not check. For example: "I did not test on a 120 Hz screen".

## 7. Fix a failing check
Click **Details** next to the red check. The last lines of the log say what is wrong.

| Problem | Fix |
|---|---|
| The PR title is wrong | Click **Edit** next to the title on the PR page. CI runs again. |
| The PR text has no issue line | Edit the PR text. Add `Fixes #N`, `Refs #N` or `No issue: <reason>`. CI runs again. |
| The branch name is wrong | You cannot rename it in an open PR. Make a new branch, and open a new PR (see below). |
| ESLint fails | Run `npx --yes eslint@10.16.0 .` on your computer. Fix the errors. Commit and push. |
| HTML fails | Run `npx --yes html-validate@11.24.0 <file>` on your computer. Fix the errors. Commit and push. |
| Paths fails | The log names the file and the path. Fix the path, or put back the file that you moved. |

**A new branch for a wrong branch name:**
```sh
# On the old branch. This makes a new branch with the same commits:
git switch -c fix/6-small-logic-bugs
git push -u origin fix/6-small-logic-bugs
```
Then open a new PR from the new branch. In the old PR, write a comment with a link to the new PR, and close the old PR.

## 8. Code rules
- **No build, no npm packages, no frameworks** ([ADR-0002](docs/adr/0002-plain-javascript-no-build.md)). Do not add a `package.json`. CI tools run with `npx` only ([ADR-0008](docs/adr/0008-ci-checks-on-pull-requests.md)).
- **Match the current style:** ES5, `var`, one global constructor per file in the IIFE pattern (`var Thing = (function () { ... return Thing; }());`), 4-space indent, single quotes.
- **Script order matters.** A new script goes in `CanvasGame.html` before the first script that uses it. Say so in the PR text.
- **Do not add new globals** when you can avoid it. Do not add to `Array.prototype` or other built-ins.
- **Speeds are pixels per frame** until [#3](https://github.com/Team-Kepler/looney-tooney/issues/3) is done. Do not mix in time-based values before then.
- **Keep character art separate from logic** ([ADR-0007](docs/adr/0007-keep-third-party-characters-for-now.md)). Look up sprites by a hero id. Do not spread sprite paths through the game logic.
- **Keep changes small and on one topic.** Do not reformat files that you do not change.
- **Do not work against an accepted ADR** ([list](docs/adr/README.md)). To change one, open an issue first.

To learn how the code works, read [docs/architecture.md](docs/architecture.md). The game rules are in [docs/game-rules.md](docs/game-rules.md).

## 9. Assets
- Do not add files larger than 1 MB. Ask in the issue first. The repo is already too large ([#13](https://github.com/Team-Kepler/looney-tooney/issues/13)).
- Add only assets with a clear license (CC0, CC-BY, OFL, or your own work). Write their source in the commit message.
- Do not add copyrighted characters, music or logos.
- Before you delete or move a file, check where it is used: `grep -rn "<file name>" scripts styles *.html`.

## 10. Docs
Only maintainers edit these docs ([ADR-0009](docs/adr/0009-maintainers-update-docs-after-merge.md)):
- `docs/game-rules.md`
- `docs/ux-plan.md`
- `docs/architecture.md`
- `docs/adr/`

Do not change them in your PR. Instead, say in the PR text what your PR changes:
- a game rule (for example "a bonus now gives 2 points"),
- a plan item,
- the script load order or the structure,
- a design decision.

A maintainer updates the docs after the merge.

You may fix other text, for example `README.md` or comments in the code.

## Questions
Ask in the issue. Or open a new issue and say that it is a question.
