# Orbital station engineering · tracing B2

Use the coolant view in the offline station study (`#flow`) to trace a partial outage. Can the player identify the blocked filter, tell which branch still works and recognize recovery? The readings are fictional. Substitute the target game's ports, units and machine rules.

## Establish the rule

The mixer supplies two branches. A1 delivers 8 L/min even when the B2 filter clogs. The station consumes 12 L/min. Cleaning the filter restores another 6 L/min. An alarm covering the entire mixer would hide the fact that A1 still works.

For the actual game, verify whether the lines can operate independently and where maintenance is allowed. If repairs require a visit, show how to locate B2 and leave the repair to the in-world interaction. Use the [machine terminal guide](../../game-terminal-ui/references/terminals.md) when available for branch behavior and command outcomes.

## Compose the view

Draw the split from the mixer to A1 and B2. Keep the B2 identifier on the model, in the reading and in any event row. Attach a warning shape and a short reason to the obstructed end. Use a thin leader for location and an arrow for the direction of transfer. Leave the arrow legible with motion disabled.

Compare production above the baseline with consumption below it. Both use the same scale over twelve one-minute intervals. Read the newest sample against the two branch values. The 64 L stock figure is a separate snapshot. It gives no guarantee that future demand will stay constant.

| Filter | Supply | Consumption | Net flow | Interpretation |
| --- | --- | --- | --- | --- |
| B2 blocked | 8 L/min | 12 L/min | −4 L/min | A1 alone cannot meet demand. |
| B2 clear | 14 L/min | 12 L/min | +2 L/min | Both branches together exceed demand. |

In the study, clearing the filter updates the sample immediately. The deck log (`#map`) is a separate exercise with its own history. Avoid inferring live flow from an earlier repair entry. In a networked game, a maintenance acknowledgment may arrive before fresh flow data. Label any retained sample with its age and keep recovery unconfirmed until the relevant readings arrive.

## Preserve orientation

On a wide display, leave room to follow the leader to B2 without crossing a value. At the narrowest size, replace the model with a compact flow diagram in the same direction. Keep B2, the reason, units, available action and return path visible before adding a chart or history.

Preserve the host's focus and warning roles. For GTSH, consult its [project guidance](../../gtsh-ui-style-library/SKILL.md) when available and check the active Unified UI Kernel theme. In a standalone design, a solid readout behind pale text can protect the numbers against a bright star. Give focus a frame and faults a labeled symbol so they can coexist.

## Checks in the target game

1. Locate B2 from the alarm with a keyboard or controller. Check whether the camera keeps a recognizable direction and Back restores the previous view and focus.
2. Delay the first flow sample after maintenance. Check that a screen reader can distinguish an accepted repair request from resumed transfer.
3. Switch to another station with its own B2. Deliver a delayed event for the original station. Match both station and port before changing the active view.
4. Repeat at maximum GUI scale with long translated labels, bright scenery and motion disabled. The player should still find the affected branch and its recovery state.
