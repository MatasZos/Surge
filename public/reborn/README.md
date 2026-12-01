# SURGE // REBORN: CATACLYSM

Experimental expansion of the separate Reborn mode. Classic SURGE and main remain untouched.

## Launch
```sh
git fetch origin
git switch experimental/surge-reborn
git pull --ff-only origin experimental/surge-reborn
deno task build
deno task serve
```
Open http://127.0.0.1:8000/reborn/index.html or choose SURGE // REBORN on the classic menu.

## Content
- 18 campaign waves across six animated districts, endless survival, three difficulty levels.
- 15 defenders: Rifleman, Reactor, Bulwark, Twinfire, Cryo, Mine, Scrapper, Arc Coil, Repair Bot, Railgun, Hellfire, Siege Mortar, Aegis, Ghost and Drone Hive.
- 13 enemy types including Razor Hound, Phalanx, Brood Walker, Mender, Kamikaze and Phase Stalker.
- Six boss encounters: Sentinel, Tempest, Frost Tyrant, Inferno, Null and Omega. Shield phases, reinforcements, special attacks and telegraphed lane hazards.
- 14 research relics, randomized wave rewards, individual defender upgrades, charge-based orbital strike and overdrive, plus EMP.
- Original SVG sprite atlas: 15 designs with six frames each (90 frames), six procedural backgrounds, six bespoke animated boss silhouettes, attack beams, mortar arcs, fire, particles, shields and weather.
- Local score records, adjustable simulation speed, keyboard and mouse controls.

## Controls
Click a defender card then a tile. 1–9 select the first nine units; Shift+1–6 select the remaining six. U upgrades, R recalls, Esc cancels, Space pauses, E triggers EMP, O selects orbital strike (35 charge), Q uses overdrive (100 charge). Charge comes from kills. Arrow keys move the cursor and Enter deploys.

## Architecture and tests
- core.mjs: deterministic simulation and balance tables.
- art/arsenal.svg: original sprite atlas.
- art.mjs: atlas rendering, scenery and boss animation.
- game.mjs: canvas renderer, UI, sound, effects and controls.
- core.test.mjs: simulation regression checks (run with `node public/reborn/core.test.mjs` or `deno run public/reborn/core.test.mjs`).

Experimental build: not a certified commercial release. Full browser playtesting, balance tuning, asset licensing for inherited sprites and sounds, and packaging are still necessary.
