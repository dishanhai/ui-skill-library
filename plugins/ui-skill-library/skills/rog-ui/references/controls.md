# Performance controls, launchers and play

Choose the interface by what the user can change. The desktop and handheld applications have different jobs. [Source notes](sources.md) separate their documented features from these adaptation and test ideas.

## Armoury Crate 6 · desktop

Make the selected device, its current mode and the affected reading visible together. A small navigation rail can leave room for a device image and aligned CPU, GPU, fan and memory readings. Narrow windows can move secondary readings below the active mode. Keep the device name and the action's result in view.

- Keep the number and unit readable without the arc. Use stable widths for changing digits. Pair color with a metric label and an explicit warning. Mark missing or stale readings with a label and sample time where available. Zero implies a real reading.
- Use a single-choice group for mutually exclusive modes. Place a concise consequence by each choice. Mark the applied mode separately when changes need confirmation. For immediate settings, follow the host's commit behavior.
- A curve editor can pair a selected point with numeric fields and units. Keep the pointer and preview together while dragging. Provide keyboard edits. Derive bounds and ordering from the supported device. Cancel restores the starting point. Explain the difference between discarding edits and restoring defaults.

### Exercise a delayed reply

| Event | What the operator should see |
| --- | --- |
| Balanced is applied. Focus moves to Performance. | Visible focus. The applied label remains at Balanced. |
| Select Performance and press Apply. | An immediate pressed state, then one pending request. Keep the confirmed value visible. |
| New fan readings arrive. | Update readings independently. A faster fan cannot confirm the mode. |
| The device rejects the change. | Keep the draft and confirmed mode distinct. Put the reason, retry and revert near the change. |
| No reply arrives. | Mark the result unknown. Reconcile with the device before resubmitting. |
| The operator changes devices. | A late result belongs to the original device and request. Check the target and revision before updating. |

On a matching final success, show the confirmed mode. Announce the result once. Avoid announcing every telemetry sample or stealing focus. Verify a failed retry and a change of device while a request is in flight.

## Armoury Crate SE · Windows handheld

Start at the focused cover in a grid or list. Let a directional move follow a visible neighbor. Keep the title and current controls legible at handheld distance. One clear frame can mark focus while a separate icon or word identifies an installed, running or unavailable game. Show bindings from the host, including remapped controls.

Try a controller-only sequence. Move to the last cover in a row, open options, close one layer, filter the list and return. Restore by game identity. If the game disappeared, focus a nearby visible item or the empty-state action. Check reconnection and switching to touch without accidentally launching a game.

## Inside a game

For a HUD, keep sight lines and held controls clear. For an inventory, apply the corner motif to the focused slot while preserving item counts, transfer rules and tooltips at every GUI scale. For a machine, highlight the blocked part in the process view. Keep alarms distinguishable from ordinary red accents. A modal owns the opening press through release and returns focus on close.

**Review example.** If a red border marks both the equipped item and the cursor, move focus away and try to identify the equipped item. Add a persistent equipped marker and a separate focus frame. Repeat with color removed, narration on and a held confirm button. Report which steps ran in the actual client.
