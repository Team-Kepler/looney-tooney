# 0006. Keep binary assets in git

- Status: Accepted (written later, records a 2015 decision)
- Date: 2015-03 (recorded 2026-12-02)

## Context
Images, music, a font and an intro video are needed at runtime. GitHub Pages serves only what is in the repo.

## Decision
Commit all assets to the repo, with no compression step and no LFS.

## Consequences
- 🟢 One place for everything. Pages serves it directly.
- 🔴 The repo is about 48 MB. The 30 MB video and 15 MB of audio make clones slow and the first load heavy. Some files are not used ([#13](https://github.com/Team-Kepler/looney-tooney/issues/13)).
