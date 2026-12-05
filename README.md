# Looney Tooney

A small 2D browser game. It uses plain JavaScript and an HTML5 `<canvas>`.
Team Kepler made it in 2015 as a student team project.

**Play:** https://team-kepler.github.io/looney-tooney/ (intro) · [game page](https://team-kepler.github.io/looney-tooney/CanvasGame.html)

## Goal
Collect **50 points** before the timer reaches **3:00**. You start with **3 lives**.
The full rules are in [`docs/game-rules.md`](docs/game-rules.md).

## Controls
| Key | Action |
|---|---|
| A / ← | Move left |
| D / → | Move right |
| SPACE | Hero skill: Bugs jumps, Taz spins, Daffy poses |
| O / I / P | Change hero: Bugs / Daffy / Taz |

## Run it locally
The game has no build step and no dependencies. Serve the folder with any static server:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/ (intro) or http://localhost:8000/CanvasGame.html
```

You can also open `CanvasGame.html` directly from the file system. A server is closer to GitHub Pages.

## Project layout
```
index.html          intro page (video + link to the game)
CanvasGame.html     game page (canvas + side panel)
scripts/            game code (framework.js = mini engine, main.js = loop and rules)
styles/             CSS for both pages
images/ sounds/ fonts/ video/   assets
docs/               architecture, game rules, ADRs
```

## Contribute
We welcome help. Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first pull request. It explains, with examples:
- how to pick or report an issue,
- how to name branches (`fix/6-small-logic-bugs`),
- how to write commit messages and PR titles (`fix: ...`),
- what the PR text must say (`Fixes #6`),
- which checks must pass, and how to fix them.

## Docs
- [Contributing](CONTRIBUTING.md)
- [Rules for AI agents and maintainers](AGENTS.md)
- [Architecture](docs/architecture.md)
- [Game rules](docs/game-rules.md)
- [UX and contribution plan](docs/ux-plan.md)
- [Architecture Decision Records](docs/adr/README.md)

## Known problems
See the [open issues](https://github.com/Team-Kepler/looney-tooney/issues).

## Team
Team Kepler (2015): kkoceva, BaiGanio, CharlieScarver, Borislav Borisov, Alexandar Apostolov.

## License and copyright
The repo has **no license yet** ([#14](https://github.com/Team-Kepler/looney-tooney/issues/14)).
Looney Tunes characters and names belong to Warner Bros. This is a non-commercial fan project with no link to Warner Bros.
