---
name: game-terminal-ui
description: >-
  Use when designing, implementing or reviewing in-game HUDs, menus, inventories,
  machine terminals, multiblock diagnostics and world-space controls, including
  Minecraft mod GUI, JEI and playable HTML prototypes. 游戏 UI、机器终端、仪表、产线与故障定位。
  Exclude public game websites, shell terminals and real industrial equipment.
---

# Game UI and machine terminals

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the gameplay checks below. Preserve live readings, inputs and recovery at play scale.

## Target surface

Start with a verb and the thing it changes. A player may spot a threat, route an item, trace a jam or tune a machine. Frame the playfield, object or process at the smallest usable game viewport. Keep the cause, the available action and its effect close enough to see together. A named style supplies visual details within that composition. Preserve the project's own art direction when none is requested.

Use [the matching playbook entry](references/playbook.md) for each interaction. For a machine, use [terminals](references/terminals.md) to draw its flow and decide what each reading can prove. For a Minecraft host also check [Minecraft](references/minecraft.md). With MCP, read these guides by name under `game-terminal-ui`. A public guide to a game still uses its host's document navigation.

## Start with the player's view

- Inspect the existing screen, data owners and bindings. What stays live behind it? What must the player keep seeing or holding? What makes one action succeed, fail or become unavailable? Use the existing rules. Flag missing evidence before inventing a control, rate, shortcut or permission.
- Sketch the smallest useful scene in silhouette. Give the subject the clearest outline. Place a readout where the player's eye already goes, and a control where the player can reach it. Trace one decision with your finger. A detached row of totals rarely explains which pipe is full.
- Change the layout when the activity changes. A combat warning can be a single mark. A recipe needs destinations and quantities. A fault needs a path to the failed part. A bank of machines may justify a table. Keep every region that serves an actual action, including requested navigation.
- For an HTML mock-up, preserve the game's viewport, clipping, available inputs and return path. Keep simulation controls outside it. For native work, use the installed UI framework and the existing network and localization paths. A styling task grants no new gameplay actions.

## Give the interface a material

Choose one material suggested by the world. On a cast-metal press, a recessed slot receives an item, a raised key moves under pressure and a cutaway exposes the jam. On a parchment crafting mat, ingredient silhouettes and stitched groups can express the same relationships. On a visor, protect the scene with sparse marks and local contrast. Match the host's edge weight, pixel grid, lighting and type. A single identity mark usually suffices.

Use shape for affordance, position for relationships, and changes in contrast for urgency. Keep the selected object identifiable while focus moves. Pair critical color with a word or symbol. Animate a physical change only while supported by state. Stop decorative movement on exit. With motion off, a still frame should retain the cause, direction and next action.

## Test the handoff

Walk through entry, focus, preview, commitment, interruption and return with the requested inputs. Preserve the game’s pause behavior. Verify visible focus, narration, long labels, high contrast and the largest supported GUI scale over bright and dark scenes. Check where a press ends when a layer closes or the target changes.

For a design, show the key scene and a changed state with one recovery path. For implementation, test them where possible. For review, identify the trigger, the wrong action or reading, and a concrete fix. Distinguish a proposed test, an offline simulation, the loaded game and a multiplayer check.
