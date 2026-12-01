# SURGE // REBORN — experimental branch

A standalone, playable reimagining of SURGE. The original Phaser campaign remains intact on this branch and the submitted main branch is untouched.

## Launch
```sh
deno task build
deno task serve
```
Choose **SURGE // REBORN** on the classic main menu, or open http://127.0.0.1:8000/reborn/index.html directly. The build copies the entire public/reborn directory into dist. Classic is always available from the Reborn header. No new dependencies are required for Reborn.

## Game design
- Five lanes and nine deployment columns; protect the last stronghold.
- 12-wave campaign, three districts and Overlord encounters at waves 4, 8 and 12.
- Endless mode, three difficulty settings, elite robots and escalating waves.
- Seven familiar defenders plus Arc Coil (chain lightning) and Repair Bot (area repair).
- New Sapper enemy drains energy when attacking. Drones ignore ground defenders; Hijackers select a target, descend, grab, and escape.
- Boss shield thresholds spawn reinforcements in front; defeat them to drop the shield. Telegraphs warn of lane lasers.
- Nine defender hotkeys, unit upgrades, recall refunds, placement cooldowns and a tactical EMP pulse.
- Draft one of three randomized permanent relic upgrades after each completed wave.
- High scores and completed run count persist locally. Sound toggle and simulation speed controls are available.
- Original artwork and sound assets are reused, with procedural fallback art for new units. Verify rights to all reused assets before commercial distribution.

## Controls
Click a defender card (or 1–9), then click a tile. U toggles upgrade, R recall, Esc cancels the selected action, E activates EMP, Space pauses. Arrow keys move the keyboard cursor; Enter deploys. Start Wave skips the preparation timer.

## Architecture
- public/reborn/core.mjs: seed-based simulation, combat, wave generator, economy, boss, upgrades and defender actions. No DOM or rendering dependency.
- public/reborn/game.mjs: canvas renderer, UI, input, audio, particles and local records.
- public/reborn/style.css and index.html: responsive UI and accessible native controls.
- public/reborn/core.test.mjs: standalone simulation smoke tests, run with `deno run public/reborn/core.test.mjs` or `node public/reborn/core.test.mjs`.

The experimental mode uses browser-native Canvas and ES modules rather than changing the existing Phaser game or dependencies. It is an experimental vertical slice, not a fully tested commercial release. Browser playtesting, balancing, asset licensing and packaging remain necessary before Steam release.
