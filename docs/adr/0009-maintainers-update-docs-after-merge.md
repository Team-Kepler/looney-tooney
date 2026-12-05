# 0009. Maintainers update the docs after the merge

- Status: Accepted
- Date: 2026-12-05

## Context
[ADR-0001](0001-record-architecture-decisions.md) says that each design change gets its ADR in the same PR. `AGENTS.md` also asked each PR to update `docs/game-rules.md`, `docs/ux-plan.md` and `docs/architecture.md`. Contributors from forks do not know these docs well ([#32](https://github.com/Team-Kepler/looney-tooney/pull/32)). The maintainers own the docs and keep them in one style.

## Decision
This ADR supersedes [ADR-0001](0001-record-architecture-decisions.md).
- We record important decisions as short ADRs in `docs/adr/`. We use the format in [template.md](template.md). Numbers go up and are never reused. To change a decision, add a new ADR that supersedes the old one. Do not change the old one, except its status line.
- Only maintainers edit `docs/game-rules.md`, `docs/ux-plan.md`, `docs/architecture.md` and `docs/adr/`. They do it after the PR is merged.
- A contributor does not change these docs in their PR. The PR text says which game rule, plan item, structure (for example the script load order) or design decision the PR changes.

## Consequences
- 🟢 Contributors need to know less. A PR has only code.
- 🟢 The docs stay in one style.
- 🔴 After a merge, the docs on `master` are out of date until a maintainer updates them.
- 🔴 A design change needs a maintainer to write the ADR. Someone must remember it.
- ADRs 0002–0006 still record the 2015 decisions that we found in the code.
