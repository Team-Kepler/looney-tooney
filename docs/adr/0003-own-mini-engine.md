# 0003. Use our own mini engine (framework.js)

- Status: Accepted (written later, records a 2015 decision)
- Date: 2015-03 (recorded 2026-12-02)

## Context
The game needs vectors, rectangle hit tests, sprite-sheet animation and keyboard state. A team member already had a small helper library (`framework.js`, first made in 2014).

## Decision
Use `scripts/framework.js` (`Vector2`, `Rectangle`, `Color`, `Animation`, `Input`) and no third-party game library such as Phaser.

## Consequences
- 🟢 No dependencies. The code is small and easy to read.
- 🔴 It has bugs and gaps: falsy checks for `0`, no delta time, deprecated `keyCode`, and it changes `Array.prototype` ([#6](https://github.com/Team-Kepler/looney-tooney/issues/6), [#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).
- 🔴 It has no audio, scene or entity management, so `main.js` does that by hand.
