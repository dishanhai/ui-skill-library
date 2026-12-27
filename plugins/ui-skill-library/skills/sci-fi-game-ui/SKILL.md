---
name: sci-fi-game-ui
description: >-
  Design, compare, implement or review sci-fi game interfaces, including
  spacecraft HUDs, orbital stations, cybernetic upgrades and diegetic displays.
  适用于科幻游戏界面、驾驶舱仪表、工业供需、装备改造和舱室诊断的设计与评审。
  Skip general game UI without a sci-fi brief, real equipment and promotional sites.
---

# Sci-Fi Game UI

For interface reviews, apply the [eight-step audit](../vibe-ui-ux/references/audit.md) when available. Check which reading or action the player might mistake for another under actual play conditions.

## Target surface

Decide what the player must keep in view. Leave the flight path clear on a `game-hud`, show the affected branch on a `game-terminal` and keep a proposed upgrade beside its cost in a `game-inventory`. An instrument attached to a world object needs an occlusion check. Keep the host's controls and input rules even in an HTML prototype.

Use `sci-fi-game-ui` with guide `styles` for seven visual approaches or `engineering` for a worked orbital station fault. Preserve the project's theme and warning colors unless a change was requested.

## Choose a visual approach

Read the relevant section of [seven styles](references/styles.md). Start with the player's decision, then choose a visual cue that helps them make it.

| Decision | Style | Anchor |
| --- | --- | --- |
| Can I line up with the dock? | Aerospace cockpit | Approach corridor and alignment marks |
| Is the line keeping up with demand? | Industrial supply and demand | Matched scales and sample windows |
| Will another chip fit? | Minimalist upgrade menu | Installed and proposed capacity |
| Which part will I replace? | Cyberpunk component slots | Socket on the correct side of the model |
| Where did the alarm originate? | Retro deck plan and log | Same compartment ID in both views |
| Can I read my suit while moving? | Diegetic telemetry | Instrument on visible equipment |
| Which hold will receive this stack? | Space exploration cargo | Owner, destination and quantity |

When comparing looks, keep the task, values and viewport fixed. When combining them, give each a job. For example, use cockpit geometry to locate a port and an industrial chart to explain its output. The [station engineering guide](references/engineering.md) traces a blockage at B2.

## Adapt and check

Use the [game interaction playbook](../game-terminal-ui/references/playbook.md) when available for input, focus and return. For GTSH, follow the existing project theme and Star Lifter conventions where applicable. A fictional instrument should show only information the player can actually obtain.

Open the [offline orbital station](assets/console.html) to compare seven independent simulations. Switch the cockpit between bright and dark backgrounds. In the supply view, clear the B2 filter and compare the newest sample with demand. In the deck plan, keep B2 selected while a new A1 event arrives.

For a static review, identify what is visible and which interactions still need a client check. For implementation, replay the relevant check from the style guide at the smallest supported viewport with the intended input.
