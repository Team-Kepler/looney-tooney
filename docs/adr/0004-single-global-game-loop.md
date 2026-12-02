# 0004. One global game loop with shared global state

- Status: Accepted (written later, records a 2015 decision)
- Date: 2015-03 (recorded 2026-12-02)

## Context
The game has one level and a small number of objects.

## Decision
`main.js` holds every entity in a global variable and runs one `requestAnimationFrame` loop: `tick()` (rules) then `render()` (draw). Entities read other globals directly (`input`, `player`, `spike1`, `ctx`).

## Consequences
- 🟢 Simple to follow for one level.
- 🔴 Hard to restart without a page reload ([#8](https://github.com/Team-Kepler/looney-tooney/issues/8)), hard to pause, hard to test.
- 🔴 Speed is tied to the frame rate ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).
- Likely next step: a `Game` object that owns the state, has `reset()` / `pause()`, and uses a fixed-step clock. That needs a new ADR.
