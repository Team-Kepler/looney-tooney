# 0005. Host on GitHub Pages as a static site

- Status: Accepted (written later, records a 2015 decision)
- Date: 2015-03 (recorded 2026-12-02)

## Context
The game needs no server. The team used GitHub already.

## Decision
Serve the repo root from GitHub Pages: https://team-kepler.github.io/looney-tooney/. `master` is the published branch.

## Consequences
- 🟢 Free, zero ops. A push to `master` deploys.
- 🔴 There is no preview for PRs, and a broken commit on `master` goes live.
- 🔴 GitHub Pages uses HTTPS, so every resource must use HTTPS ([#4](https://github.com/Team-Kepler/looney-tooney/issues/4)).
