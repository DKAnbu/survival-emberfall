# EMBERFALL SURVIVAL

[![make.fun](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/c/best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/DKAnbu/survival-emberfall/rank.svg)](https://make.fun/c/best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/DKAnbu/survival-emberfall/reward.svg)](https://make.fun/c/best-survival-game-20261130-2200)

**EMBERFALL SURVIVAL: gather by day, survive the night — chop wood, pick
berries, craft a campfire and arrows, and keep the wolves at bay.**

A browser survival game, played with keyboard and mouse. You wake in a
procedural forest with nothing but an axe-hand and an empty stomach. Every
60 seconds the sun sets and the forest turns: wolves, shadows and bears come
out, and the only light is the fire you built yourself.

## How to play

- **Goal:** stay alive as long as you can — keep Health and Hunger above zero.
- **Gather:** walk up to trees, rocks and berry bushes and click them
  (Mouse: Harvest). Wood, stone and berries land in your inventory.
- **Craft:** press **C** to craft a campfire (5 wood) for light and warmth at
  night, and arrows (1 wood + 1 stone) to fight back from range.
- **Day/night:** a full cycle lasts 60 seconds. Days are for gathering;
  nights are dark, cold, and full of threats — stay near your fire.
- **Threats:** wolves chase you, shadows are fast and fragile, bears hit
  hard. Your attack range is shown as a red circle around you.
- **Weather:** clear, rain and fog roll through and change the mood of the
  forest.

## Controls

- **WASD / Arrow keys:** move
- **Mouse click:** harvest the resource under the cursor
- **C:** craft a campfire

## Screenshots

The three screenshots show the same seeded world (`seed=1`) in three states:

1. `1-day-gather.png` — day, gathering with a full inventory
2. `2-night-threat.png` — night, campfire lit, a wolf closing in
3. `3-craft-campfire.png` — campfire and arrows freshly crafted

Open `game/index.html` in a browser, or run `node capture.mjs` to
re-capture them (needs the headless Chrome at the path in `capture.mjs`).
Demo states are driven by `?shot=day|night|craft&seed=1`.

## Structure

- `game/game.mjs` — entry point, game loop, demo states
- `game/world.mjs` — procedural world: resources, threats, obstacles
- `game/player.mjs` — character, health, hunger, inventory
- `game/gather.mjs` — harvesting
- `game/craft.mjs` — crafting recipes
- `game/daynight.mjs` — day/night cycle and weather
- `game/render.mjs` — canvas rendering and HUD
- `game/input.mjs` — keyboard and mouse
- `game/audio.mjs` — generated WebAudio sounds and music
- `main.ts` — make.fun entry point (builds `dossier.json`)
