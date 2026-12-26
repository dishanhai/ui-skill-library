# Choose the interaction

Read the entry that owns the current action. Each lowercase heading also supplies the corresponding MCP brief. For input alternatives see [Xbox Accessibility Guideline 107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input). For focus, reflow and a consistent way back see [Guideline 112](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation).

## game

Sketch the small playable scene first. While the player moves, anchor a cue to what they watch. When they open a menu, hand focus to its controls. When they move an item, show source and destination. When they run a machine, follow the actual process. For a control attached to a world object, check distance and sight lines. Separate these layers even when an HTML prototype shares a single canvas. If the decisive action is unclear, identify it before borrowing navigation from a visual sample.

## game-hud

Mark what the player tracks and which hands are occupied. Put the next decision just outside that sight line. Keep a persistent instrument at the edge only if it helps during play. A winch can show a hook and range at the target, then load during traction and a specific reason on release. Match the real bindings. For a sustained hold, check the game's accessible alternative or propose one separately. When a panel takes input mid-hold, resolve the held action through the host and require a fresh press on return. Test loss of the target or controller while held, including with motion and sound off.

## game-menu

Compose around the choice and its consequence. Put the changed setting beside its preview. Keep the actual value marked while focus moves. Reserve a stable place for current prompts. Verify whether play continues in this mode, especially in multiplayer. Opening a confirmation moves focus inside it. For irreversible actions name the target and cost and focus the safe option first. On Back consume the original press and restore the previous option by identity. Rebuild directional neighbors after filtering or a scale change. Try holding confirm across a transition.

## game-inventory

Draw a path from the held stack to a permitted destination. Give live slots a consistent rim, show required items as labeled silhouettes and keep quantities visible under focus. Preserve empty positions in a shaped recipe. Distinguish “one of these” from “all required.” Show the change to equipped stats beside the proposed item. A preview can be discarded locally. Once the host owns a carried stack, let its transfer rules settle a cancellation. Try the final visible slot after sorting, a partial transfer and closing with a stack held. For Minecraft read the minecraft guide in game-terminal-ui.

## game-terminal

Draw the actual machine, process or map first. Follow each branch to its own destination, attach a blocker to the affected port and state whether the rest can work only when known. Keep the smallest view usable by folding history before controls. Separate the measured value, editable target and command result. A timeout makes the result uncertain. It says nothing by itself about the age of telemetry. After switching machines, a late reply belongs to the original operation. Test both machines with pending work. Read the terminals guide in game-terminal-ui for the layout and recovery sequence, plus minecraft for mod screens.

## game-world

Keep the interaction attached to the object as the camera turns. Give the target a silhouette or contact mark, then reveal its short verb at usable range. Reserve a screen-space alternative for essential details at grazing angles. Check occlusion separately from distance. Bind a press to the original object. If the ray moves onto another object, release cannot activate the replacement. For an inspection view, preserve camera pose and target when opening details. Try occlusion, a moving target, camera shake and leaving range mid-press.
