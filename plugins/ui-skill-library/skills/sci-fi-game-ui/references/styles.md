# Seven styles for an orbital station

Each approach answers a different question about the same fictional station. The fragment names identify independent views in the local study. The checks below are design exercises for the target game. Adapt them to its actual mechanics.

## 1. Aerospace cockpit · `#hud`

Draw the path a docking target can take across the canopy. Reserve that space before placing text. Use short ticks along the edges for heading or drift, a broken outline around the selected dock and an open center for the approach. Give a moving target marker a different outline from the fixed aiming mark. Label whether a distance is to the station or the docking port.

**Check.** Cross a sunlit hull and then a dark gap. Keep the target visible through both transitions. If a label collides with the approach path, move its text outward and leave a small anchor at the target. A port behind the player needs a distinct turn cue.

## 2. Industrial supply and demand · `#flow`

Align production and demand for one resource on a shared time axis. Paired bars can extend from a common baseline with both magnitudes labeled. Give each direction a word or pattern. Keep stock in a separate readout with its own unit. Label the time window and make any change of scale apparent before comparing lines.

**Check.** Show a full reserve while demand exceeds supply. The player should still find the deficit. Drop one sample, then insert a measured zero. A gap with an unknown indicator and a reading on the baseline convey different events.

## 3. Minimalist upgrade menu · `#chips`

Use an inverted row for the candidate and a persistent mark for installed chips. Break the capacity strip into meaningful units. Outline a proposed addition and print the resulting total alongside the current one. For a replacement, subtract the outgoing cost once. Keep the effect and the price together when the list narrows.

**Check.** With 7 of 12 units occupied, adding a 6-unit chip would require 13 units. Show the shortfall of 1 even if the strip ends at 12. Cancel, then preview a 3-unit chip. The player should see 2 units of free space after that proposed change.

## 4. Cyberpunk component slots · `#parts`

Use a cutaway silhouette and group sockets by physical region. A single bright lead can connect the focused socket to its equipment card. Use a separate permanent mark for damage, especially on a red interface. Keep directional labels relative to the craft so a camera turn cannot rename the left assembly.

**Check.** Select a rear component and rotate to the front. For an obscured socket, retain its label in the list and offer a way to locate it if the game supports one. Check which component the next confirm press would affect.

## 5. Retro deck plan and log · `#map`

Use a restrained line drawing with distinct open and sealed passages. Repeat the same short compartment ID on the plan and in the log. Align timestamps and IDs in fixed columns while letting translated event text wrap. Keep the path legible with scan lines and bloom disabled.

**Check.** While inspecting an older alarm, receive a newer event for a different compartment. Preserve the selected row and map location. Show that new entries are available. Distinguish the historical fault from the compartment's current condition.

## 6. Diegetic telemetry · `#suit`

Place the instrument on equipment visible from the active camera. A sleeve gauge can work while aiming if the hand stays in view. Use filled segments with an unmistakable empty end and a short label. If a critical reading leaves the frame, carry it into the HUD safe area until the instrument returns. Keep one accessible name and one announcement per change of urgency.

**Check.** Sprint, aim, turn and change camera where supported. Check the threshold crossing during occlusion. A reserve percentage alone cannot tell the player how many minutes remain when consumption varies.

## 7. Space exploration cargo · `#cargo`

Keep the vessel or bay identifier attached to each grid. Distinguish mounted modules from stackable cargo by socket shape. Give quantities a fixed corner and leave an outline at the source while carrying an item. Mark valid destinations even when the item icon covers the center of a slot.

**Check.** Offer a stack larger than the target's remaining capacity. Preview the accepted quantity and remainder according to the game's transfer rules. Compare a canceled preview with an already submitted move. Reconcile both containers before displaying final counts.
