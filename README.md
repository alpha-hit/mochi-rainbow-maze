# mochi-rainbow-maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/alpha-hit/mochi-rainbow-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/alpha-hit/mochi-rainbow-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**🐰 Mochi's Rainbow Maze — Paint the Maze, Rescue the Stars! 🌈**
Mochi the bunny paints every corridor **rainbow** as she hops. Rescue all
the **baby stars ⭐**, grab the **gold key 🔑** to melt the candy gate,
ride the **teleport portals 🌀**, and dodge the **jelly guards 🟣** —
then escape through the glowing rainbow **EXIT** door. The whole bright
maze is on screen from the first second, already alive in attract mode:
press any arrow key and you're playing.

## How it plays

- **Instant start** — no menu, no fog, no darkness. The live maze, hero,
  stars, key, portals, guards, timer and score are all visible at once.
- **Paint the maze** — every corridor you hop turns rainbow; the painted-%
  meter and score reward exploring the whole maze, not just the exit route.
- **Rescue the stars** — the EXIT door stays locked (showing your star
  count) until every baby star is rescued, then it glows green and pulses.
- **Key, gate, portals, candy** — the gold key melts the striped candy
  gate (levels stay solvable even with it shut), the portal pair teleports
  you across the maze, and candies are worth +100.
- **Fair jelly guards** — they patrol by BFS pathfinding, flash a red **!**
  telegraph when they spot you in a straight line, then chase — slower
  than Mochi, and a boop costs one of 3 hearts with brief invulnerability.
- **Six seeded levels** — Strawberry Fields → Minty Meadows → Blueberry
  Bay → Grape Soda Caves → Orange Fizz Falls → The Rainbow Crown: bigger
  mazes, more stars, up to 4 guards. Every maze is braided with loops and
  BFS-verified solvable; the same seed is the same maze every run.
- **Juice** — smooth buffered hopping with corner-friendly input, particles,
  floating score text, screen shake, level-clear confetti, compass arrow to
  your next goal, hint path (**H**, −25), synthesized WebAudio with mute,
  pause/restart, on-screen D-pad and swipe for touch.

Controls: **Arrow keys / WASD** move · **H** hint · **P** pause ·
**R** restart · **M** mute · swipe or tap the pad on touch.

## Screenshots

![Live attract mode: rainbow paint trail, stars, key, portals and a jelly guard](screenshots/1-start.png)
![Mid-game with a star rescued, hint path lit and guards patrolling](screenshots/2-play.png)
![A jelly guard flashing its alert telegraph](screenshots/3-guard.png)
![Level-clear confetti celebration](screenshots/4-clear.png)

## Run it

```sh
node serve.ts        # then open http://localhost:8642/
# or just open game/index.html in any browser — fully offline, no build step
MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in bundle + dossier.json
```

Headless self-test: open `game/index.html?autotest=1` — it verifies all
six levels are solvable, movement/painting, star and key pickup, gate,
portal, win path, lose path, restart and hint, and reports AUTOTEST PASS.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
