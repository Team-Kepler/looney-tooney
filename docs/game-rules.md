# Game rules (spec)

This file describes the game **as the code works now** (commit `1095c5f`).
Maintainers update this file after a PR that changes a rule is merged ([ADR-0009](adr/0009-maintainers-update-docs-after-merge.md)).
"Frame" means one `requestAnimationFrame` call. On a 60 Hz screen that is 1/60 s ([#3](https://github.com/Team-Kepler/looney-tooney/issues/3)).

## Screen
- The canvas is 1100 × 600 px. The ground line for the player is y = 460.
- The HUD (top of the canvas) shows `Scores: N/50`, `Timer: mm:ss` and `Lives: N`.

## Win and lose
| Condition | Result |
|---|---|
| Score ≥ 50 | Game over: **YOU WON!** |
| Lives = 0 | Game over: **YOU LOST!** |
| Timer reaches 3:00 | Game over: **YOU WON!** if score ≥ 50, else **YOU LOST!** |

At game over, the world stops and the music is muted.

## Start state
- Hero: Bugs, at x = 100. Lives: 3. Score: 0. Timer: 00:00. The timer starts when the page loads.
- 2 spikes at random x (50–900), y = 480. They never overlap the player or each other.

## Heroes
You can change the hero at any time: **O** = Bugs, **I** = Daffy, **P** = Taz.

| Hero | SPACE | Bonus value | Notes |
|---|---|---|---|
| Bugs | Jump: goes up for 12 frames at 8 px/frame, then falls at 4 px/frame | +1 | The only hero who can jump over spikes |
| Daffy | "Sign" pose (no game effect) | **+5** | |
| Taz | Spin: moves at 2× speed and passes spikes. A spike that Taz touches while he spins moves to a new random place. | **cannot collect** | |

## Movement
- A / ← and D / → move at 4 px/frame. The hero stays in x from 0 to 1020.
- The background scrolls 3 px/frame in the other direction.
- A spike blocks normal (not spinning) walking.

## Hazards
- **Spike:** landing on a spike after a jump costs **1 life**. The hero goes back to x = 100. Then the hero has a short immunity time (40 frames).
- **Yosemity** (the enemy) walks from x 10 to x 1001 at 2.5 px/frame. At each edge he fires **2 bullets** across the screen at 7 px/frame.
- **Bullet hit:** **−1 life**. The death animation plays for 20 frames. There is no immunity.

## Pickups
- **Bonus** (`FallingBonus`): falls at 4 px/frame from a random x. When the hero catches it, or it reaches y ≥ 580, a new bonus spawns at the top.
- **Present** (`FallingPresent`): falls at 2 px/frame. Catching it gives **+1 life**. Road Runner and Coyote then run across the screen (only for show, they cause no hits). After the present leaves the screen, the next present spawns at the next full wall-clock minute.

## Side panel
- **Restart Game** reloads the page.
- **Mute** mutes the music.
- **Vol+ / Vol-** change the volume by ±0.1 ([#2](https://github.com/Team-Kepler/looney-tooney/issues/2)).
