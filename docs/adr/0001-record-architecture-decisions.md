# 0001. Record architecture decisions

- Status: Superseded by [0009](0009-maintainers-update-docs-after-merge.md)
- Date: 2026-12-02

## Context
The project has no written design notes. New contributors and AI agents cannot see why the code is the way it is.

## Decision
We record important decisions as short ADRs in `docs/adr/`. We use the format in [template.md](template.md). Numbers go up and are never reused. To change a decision, add a new ADR that supersedes the old one. Do not change the old one.

## Consequences
- Each design change that affects structure, tools, hosting or legal status gets an ADR in the same PR.
- ADRs 0002–0006 record the 2015 decisions that we found in the code.
