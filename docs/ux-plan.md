# UX and contribution plan

Status: draft, 2026-12-02. Change this file when the plan changes.

## Goal
A new player opens the link on any device. In under 10 seconds the player knows what to do. The game feels fair and the same on every screen.

## How we measure it
| Target | Now | Goal |
|---|---|---|
| First load of the game page | about 10 MB (+ 30 MB intro) | < 5 MB |
| Time from page open to first play | unclear (no start screen) | < 10 s, with clear rules |
| Game speed at 60 Hz vs 120 Hz | 1× vs 2× | the same |
| Smallest width you can play at | 1260 px | 360 px (landscape phone) |
| Lighthouse accessibility score | not measured | ≥ 90 |
| Console errors in a normal game | yes ([#2](https://github.com/Team-Kepler/looney-tooney/issues/2), [#4](https://github.com/Team-Kepler/looney-tooney/issues/4)) | 0 |

## Phases
Do the phases in this order. Inside a phase, you can do the items in any order, or at the same time.

```mermaid
flowchart LR
  P0[Phase 0<br/>Fix the base] --> P1[Phase 1<br/>Game core]
  P1 --> P2[Phase 2<br/>First 30 seconds]
  P1 --> P3[Phase 3<br/>Any screen]
  P2 --> P4[Phase 4<br/>Everyone can play]
  P3 --> P4
  P4 --> P5[Phase 5<br/>Fun and polish]
```

### Phase 0: Fix the base (quick wins, small PRs)
Do #23 first. Then its checks run on every later PR.
- [#23](https://github.com/Team-Kepler/looney-tooney/issues/23) **E3: CI on each PR.** A GitHub Action with ESLint, an HTML check, a path check, and checks for the branch name and the PR title. It needs no build step. Done ([ADR-0008](adr/0008-ci-checks-on-pull-requests.md)).

Bugs that hurt every player today. Each one is about 1 hour or less.
- [#4](https://github.com/Team-Kepler/looney-tooney/issues/4) Fonts blocked on HTTPS
- [#2](https://github.com/Team-Kepler/looney-tooney/issues/2) Volume buttons throw an error
- [#1](https://github.com/Team-Kepler/looney-tooney/issues/1) SPACE presses panel controls
- [#6](https://github.com/Team-Kepler/looney-tooney/issues/6) Small logic bugs (`good first issue`)

### Phase 1: Game core (makes the later phases possible)
- [#3](https://github.com/Team-Kepler/looney-tooney/issues/3) Delta time and one game clock. **This blocks pause, a fair timer and the difficulty work.**
- [#15](https://github.com/Team-Kepler/looney-tooney/issues/15) **E1:** a `Game` object that owns all state and has `reset()`, `pause()` and `resume()`. It replaces the globals in `main.js`. This needs a new ADR that supersedes [ADR-0004](adr/0004-single-global-game-loop.md).
- [#16](https://github.com/Team-Kepler/looney-tooney/issues/16) **E2:** an asset loader. Wait for images, fonts and audio before the start screen. Show a loading bar.

### Phase 2: The first 30 seconds
- [#7](https://github.com/Team-Kepler/looney-tooney/issues/7) Start screen with "how to play". Its click also unlocks audio ([#5](https://github.com/Team-Kepler/looney-tooney/issues/5)).
- [#11](https://github.com/Team-Kepler/looney-tooney/issues/11) Show the active hero and its skill in the HUD.
- [#8](https://github.com/Team-Kepler/looney-tooney/issues/8) Pause (Esc, auto-pause on tab hide) and restart with no page reload.
- [#5](https://github.com/Team-Kepler/looney-tooney/issues/5) Autoplay fixes. Add a **Skip intro** link on `index.html`.

### Phase 3: Any screen
- [#13](https://github.com/Team-Kepler/looney-tooney/issues/13) Cut the asset size (re-encode the video and audio, remove unused files).
- [#9](https://github.com/Team-Kepler/looney-tooney/issues/9) Responsive canvas and panel.
- [#10](https://github.com/Team-Kepler/looney-tooney/issues/10) Touch controls.

### Phase 4: Everyone can play
- [#12](https://github.com/Team-Kepler/looney-tooney/issues/12) Focus styles, labels, live score text, reduced motion, remembered sound settings.

### Phase 5: Fun and polish (new ideas, no issues yet)
- [#17](https://github.com/Team-Kepler/looney-tooney/issues/17) **U1: Hit feedback.** The hero blinks while immune. Yosemity shows a short "aim" pose before each shot, so the player can react.
- [#18](https://github.com/Team-Kepler/looney-tooney/issues/18) **U2: Sound effects** (jump, catch, hit, game over), with separate music and sound volumes. The sounds must have a clear license ([#14](https://github.com/Team-Kepler/looney-tooney/issues/14)).
- [#19](https://github.com/Team-Kepler/looney-tooney/issues/19) **U3: Best score.** Save the best score and the best time in `localStorage`. Show them on the Game Over screen.
- [#20](https://github.com/Team-Kepler/looney-tooney/issues/20) **U4: Difficulty curve.** Bullets and bonuses speed up over time. Optional: Easy / Normal / Hard.
- [#21](https://github.com/Team-Kepler/looney-tooney/issues/21) **U5: Settings in the game.** Move sound and controls help from the side panel into an in-game menu.
- [#22](https://github.com/Team-Kepler/looney-tooney/issues/22) **U6: Gamepad support** with the Gamepad API, mapped to the same input flags.

## Other ways to help the project (engineering)
- [#23](https://github.com/Team-Kepler/looney-tooney/issues/23) **E3: CI on each PR.** Moved to Phase 0.
- [#24](https://github.com/Team-Kepler/looney-tooney/issues/24) **E4: Tests for pure logic** (`Rectangle`, `Vector2`, scoring and life rules) with `node --test`. This needs ES modules and a new ADR "ES modules with no build". The [ADR-0002](adr/0002-plain-javascript-no-build.md) "no build" rule stays.
- [#25](https://github.com/Team-Kepler/looney-tooney/issues/25) **E5: PR preview deploys.** `master` deploys live at once ([ADR-0005](adr/0005-static-hosting-github-pages.md)). A preview makes review safe.
- [#26](https://github.com/Team-Kepler/looney-tooney/issues/26) **E6: Debug overlay.** A key (e.g. F2) turns on hit boxes and an FPS counter. The code for hit boxes is already there (`drawBoundingBoxes()` in `scripts/main.js`).
- [#27](https://github.com/Team-Kepler/looney-tooney/issues/27) **E7:** `CONTRIBUTING.md`, plus issue and PR templates.
- **E8:** [`AGENTS.md`](../AGENTS.md), with the rules for AI agents. Done.
- [#29](https://github.com/Team-Kepler/looney-tooney/issues/29) **E9: Modern JavaScript.** Refactor the scripts from ES5 to modern JavaScript, with a new ADR. Then turn on the modern ESLint rules. Plan it with #24.

## Rules for all UX work
- Keep game logic separate from character art (look up sprites by a hero id). Then a later art swap is cheap ([ADR-0007](adr/0007-keep-third-party-characters-for-now.md)).
- When you change a rule or the structure, say so in the PR text. A maintainer updates [game-rules.md](game-rules.md) or adds an ADR after the merge ([ADR-0009](adr/0009-maintainers-update-docs-after-merge.md)).
