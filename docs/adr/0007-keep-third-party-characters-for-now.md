# 0007. Keep third-party characters for now

- Status: Accepted (temporary, revisit before promotion or large features)
- Date: 2026-12-02

## Context
The game uses Warner Bros Looney Tunes characters and maybe copyrighted music. It was a non-commercial student project. We now plan more UX work. The repo has no license.

## Decision
For now we keep the current characters and assets. We add a non-affiliation note to the README. We track the license, credits and the keep-or-replace decision in [#14](https://github.com/Team-Kepler/looney-tooney/issues/14).

## Consequences
- 🟢 UX work can start now and needs no new art.
- 🔴 Legal risk stays. Do not use the game for anything commercial. Do not promote it.
- New UX work must keep the character art separate from game logic (for example, look up sprites by a hero id), so a later art swap is cheap.
- A future ADR will supersede this one when [#14](https://github.com/Team-Kepler/looney-tooney/issues/14) is decided.
