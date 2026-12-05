# Architecture

Status: describes the code at commit `1095c5f` (December 2026). Maintainers update this file after a PR that changes the structure is merged ([ADR-0009](adr/0009-maintainers-update-docs-after-merge.md)).

## 1. Context

```mermaid
flowchart LR
  Player((Player)) -- keyboard / mouse --> Browser
  Browser -- HTTPS --> GH[GitHub Pages<br/>static files]
  Browser -- HTTP(S) --> GF[Google Fonts]
```

- The whole game runs in the browser. There is no server code, no backend and no storage.
- GitHub Pages serves the files exactly as they are in the repo.
- The only outside service is Google Fonts (font *Berkshire Swash*).

## 2. Constraints
- Plain ES5 JavaScript with `<script>` tags. No modules, no bundler, no npm ([ADR-0002](adr/0002-plain-javascript-no-build.md)).
- The canvas is a fixed 1100 × 600 px. The page is a fixed 1260 px wide.
- The keyboard is the only input.
- All assets are committed to git ([ADR-0006](adr/0006-binary-assets-in-git.md)).

## 3. Logical components

```mermaid
flowchart TB
  subgraph Intro["Intro page (index.html)"]
    IV[Intro video + animated title link]
  end
  subgraph Game["Game page (CanvasGame.html)"]
    Panel[Side panel UI<br/>controls.js, style.css]
    Loop[Game loop + rules + HUD<br/>main.js]
    subgraph Entities["Entities (scripts/*.js)"]
      P[Player<br/>Bugs / Daffy / Taz]
      S[Spike x2]
      Y[Yosemity + Bullet x2]
      C[Coyote + RoadRunner]
      FB[FallingBonus]
      FP[FallingPresent]
      BG[Background]
    end
    FW[Mini engine<br/>framework.js]
  end
  IV -->|link| Game
  Panel -->|mute / volume / reload| Loop
  Loop --> Entities
  Entities --> FW
  Loop --> FW
```

| Component | Files | What it does |
|---|---|---|
| Intro | `index.html`, `styles/intro-style.css`, `video/Intro2.mp4` | Plays the intro video. Shows the animated "TEAM KEPLER" link to the game. |
| Mini engine | `scripts/framework.js` | `Vector2`, `Rectangle` (AABB hit test, i.e. a test between axis-aligned boxes), `Color`, `Animation` (sprite-sheet frames), `Input` + `attachListeners` (key and mouse state flags), `Array.prototype` helpers. It has no game logic. |
| Game loop and rules | `scripts/main.js` | Creates all entities. Runs `update()` → `tick()` + `render()` with `requestAnimationFrame`. Holds the timer, the score and lives checks, the spawning and the collisions. Draws the HUD and the Game Over box. |
| Entities | `player.js`, `spike.js`, `enemy.js` (Yosemity), `bullet.js`, `coyote.js`, `roadRunner.js`, `fallingBonus.js`, `fallingPresent.js`, `background.js` | One constructor per object type. Each one has a `position`, a `boundingBox`, an `animation`, `update()` and `render(ctx)`. |
| Side panel | `CanvasGame.html`, `scripts/controls.js`, `styles/style.css` | Controls help, Restart (page reload), Mute, Vol+ / Vol-. |
| Assets | `images/`, `sounds/`, `fonts/`, `video/` | Sprite sheets, backgrounds, music, intro video, intro font. |

### Load order (matters)
`framework.js` (in `<head>`) → `background` → `roadRunner` → `coyote` → `bullet` → `spike` → `player` → `enemy` → `fallingBonus` → `fallingPresent` → `main` → `controls`.
`main.js` uses all the constructors and starts the loop at load. `controls.js` calls `enableMute` / `disableMute` from `main.js`.

## 4. Runtime: one frame

```mermaid
sequenceDiagram
  participant RAF as requestAnimationFrame
  participant M as main.js
  participant E as Entities
  participant C as Canvas 2D
  RAF->>M: update()
  M->>M: tick(): timer, win/lose check
  M->>E: read input → set player.movement flags
  M->>E: collisions (bonus, present, bullets, spikes via Taz)
  M->>E: respawn objects as needed
  M->>E: entity.update() for all
  M->>C: render(): clouds, background, entities, HUD, Game Over
  M->>RAF: requestAnimationFrame(update)
```

- All speeds are **pixels per frame**. There is no delta time ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).
- The timer counts wall-clock seconds ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).
- When `gameOver` is true, `tick()` stops the updates, but `render()` keeps drawing.

## 5. Architectural style
- **Client-only static web app.** One monolith with no backend.
- **Game loop pattern** with update and render steps.
- **Entity objects.** Each object type has its own `update` / `render` (a simple OO entity model, not ECS). There is no scene manager and no entity list. `main.js` names each entity one by one.
- **Revealing-module IIFEs on the global scope.** Each file sets one global (`var Player = (function(){...}())`).
- **Shared mutable global state.** `player`, `spike1`, `input`, `ctx`, `canvas`, `ground` and others are globals. Entities read other globals directly (e.g. `Player.update` reads `spike1`, `spike2` and `input`).

## 6. Quality goals (architecture characteristics)

| Characteristic | Now | Notes |
|---|---|---|
| Simplicity / ease of start | 🟢 Good | No tooling. Open the file and play. |
| Deployability | 🟢 Good | PR with checks ([ADR-0008](adr/0008-ci-checks-on-pull-requests.md)) → merge to `master` → GitHub Pages. |
| Playability (60 fps) | 🟡 OK | Smooth on 60 Hz. Wrong speed on 120 Hz+ ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)). |
| Load performance | 🔴 Poor | First visit is about 40 MB ([#13](https://github.com/Team-Kepler/looney-tooney/issues/13)). |
| Maintainability / modifiability | 🔴 Poor | Globals, many fixed numbers, rules spread over `main.js` and entities. |
| Testability | 🔴 Poor | No tests. Logic is tied to globals and the canvas. |
| Accessibility | 🔴 Poor | Keyboard only, no focus styles, no text alternative ([#12](https://github.com/Team-Kepler/looney-tooney/issues/12)). |
| Portability (devices) | 🔴 Poor | Fixed width, no touch ([#9](https://github.com/Team-Kepler/looney-tooney/issues/9), [#10](https://github.com/Team-Kepler/looney-tooney/issues/10)). |
| Legal clarity | 🔴 Poor | No license, third-party IP ([#14](https://github.com/Team-Kepler/looney-tooney/issues/14)). |

Top goals for the next work, in this order: **playability**, **modifiability**, **load performance**, **accessibility**.

## 7. Risks and technical debt
See the issue tracker. Main items:
- Frame-rate-dependent speed and a wall-clock timer ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).
- Input conflicts with the panel controls ([#1](https://github.com/Team-Kepler/looney-tooney/issues/1)).
- Blocked fonts and autoplay ([#4](https://github.com/Team-Kepler/looney-tooney/issues/4), [#5](https://github.com/Team-Kepler/looney-tooney/issues/5)).
- Small logic bugs in the engine ([#6](https://github.com/Team-Kepler/looney-tooney/issues/6)).
- Repo size ([#13](https://github.com/Team-Kepler/looney-tooney/issues/13)).
- Copyright ([#14](https://github.com/Team-Kepler/looney-tooney/issues/14)).

## 8. Decisions
See [ADR index](adr/README.md).
