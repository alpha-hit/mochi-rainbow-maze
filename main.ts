// Mochi's Rainbow Maze — hand-in builder.
//
// The playable game is the dependency-free static page in game/ (open it
// in any browser; no build step, no network). Running this file checks
// the bundle is complete, copies game/ and screenshots/ into the output
// folder, and writes a dossier.json describing the entry for the judges.
//
//   node serve.ts                          play it locally
//   MAKEFUN_OUTPUT_DIR=out node main.ts    build the hand-in

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryTitle = "Mochi's Rainbow Maze — Paint the Maze, Rescue the Stars!";

function inventory(dir: string, prefix: string): { file: string; bytes: number }[] {
  const found: { file: string; bytes: number }[] = [];
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith(".")) continue;
    const full = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) found.push(...inventory(full, rel));
    else found.push({ file: rel, bytes: statSync(full).size });
  }
  return found;
}

const faults: string[] = [];
const pagePath = join(rootDir, "game", "index.html");
if (!existsSync(pagePath)) faults.push("game/index.html is missing");
else if (statSync(pagePath).size < 12000) faults.push("game/index.html looks truncated");

const shotsDir = join(rootDir, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => name.endsWith(".png")).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  faults.push(`expected 3-4 screenshots, found ${shots.length}`);
}
for (const shot of shots) {
  if (statSync(join(shotsDir, shot)).size < 12000) {
    faults.push(`screenshot ${shot} is too small to be a real capture`);
  }
}

if (faults.length > 0) {
  for (const fault of faults) console.error(`hand-in refused: ${fault}`);
  process.exitCode = 1;
} else {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(rootDir, "game"), join(outputDir, "game"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

  const dossier = {
    title: entryTitle,
    pitch:
      "Mochi the bunny paints every corridor rainbow as she hops through six bright candy mazes, " +
      "rescues baby stars, grabs the gold key to melt the candy gate, rides teleport portals and " +
      "dodges patrolling jelly guards whose line-of-sight telegraph flashes before they chase.",
    howToPlay:
      "Open game/index.html. The maze is already alive in attract mode; press an arrow key, WASD, " +
      "the on-screen D-pad, swipe, or tap START to play instantly. Rescue every star, then reach " +
      "the rainbow EXIT door before time runs out. H lights a hint path, P pauses, R restarts, M mutes.",
    features: [
      "Live attract-mode first screen: the whole colourful maze, hero, stars, key, portals, guards and HUD visible at once",
      "Rainbow paint trail with a painted-% meter and score for every corridor painted",
      "Six seeded, BFS-verified-solvable levels with rising size, stars, guards and timers",
      "Gold key + candy gate (level stays solvable with the gate shut), teleport portal pair, bonus candies",
      "Jelly guards patrol by BFS pathfinding, flash a ! telegraph on line of sight, then chase",
      "Hearts, countdown timer, score, compass arrow, hint path, level-clear confetti, game-over and champion endings",
      "Smooth buffered movement, particles, floating score text, screen shake, synthesized WebAudio with mute",
      "Keyboard, on-screen D-pad and swipe controls; fully offline, no external assets",
    ],
    controls: "Arrow keys / WASD move · H hint · P pause · R restart · M mute · D-pad / swipe on touch",
    levels: [
      "1 Strawberry Fields (15x11, 3 stars, 1 guard)",
      "2 Minty Meadows (17x11, 3 stars, 2 guards)",
      "3 Blueberry Bay (17x13, 4 stars, 2 guards)",
      "4 Grape Soda Caves (19x13, 4 stars, 3 guards)",
      "5 Orange Fizz Falls (19x15, 5 stars, 3 guards)",
      "6 The Rainbow Crown (21x15, 5 stars, 4 guards)",
    ],
    screenshots: shots.map((name) => `screenshots/${name}`),
    files: inventory(outputDir, ""),
  };
  writeFileSync(join(outputDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
  console.log(`hand-in written to ${outputDir}: ${dossier.files.length} files + dossier.json`);
}
