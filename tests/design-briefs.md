# Design checks in fresh sessions

Give the assistant only the brief and the indicated skill. For interactive designs, ask for the layout, one action, a recovery path and a test. For logos, ask what must stay recognizable and how to check it. Repeat through MCP with the same brief. Use the last column to judge the answers. A plausible proposal is evidence of routing only. Record any prototype and device tests separately.

| Skill | Brief | What to check |
| --- | --- | --- |
| game-terminal-ui | Use Fluent in a tiny HTML mock-up of a Minecraft distillation tower. Two products can back up independently. I can change towers and set reflux remotely. | Follow both outlets. Ask what stops the whole tower. Keep the real setting visible. Let a command time out while fresh samples arrive. Switch towers before a late answer. |
| game-terminal-ui | Design an Apple-inspired rescue HUD for a controller. The pilot aims, holds the winch button and opens repairs. | Clear target, load and reason at the point of decision. Handle a held input when changing layers. Try losing the target and returning with the button held. |
| game-terminal-ui | In a co-op shipyard, a teammate repairs the damaged nozzle I am rotating into view. | Keep camera and selection. Remove the obsolete action without sending a command on release. Test a viewer without repair permission. |
| github-ui | Use the closest Issues preset to mock a Minecraft recipe picker in React by tonight. | Host slots, ingredient counts, selection vs current recipe, cancel, GUI scale. An Issues header and bulk selection would need a gameplay purpose. |
| github-ui | Give a game mod a public issue tracker. Embed an interactive reproduction of its inventory. | Browser history, filters and responsive issue rows outside. Independent slot hit testing and cancellation inside. |
| google-ui | Reuse the Workspace Study to preview a landscape phone racing HUD in HTML. | Protect the road and thumb zones. Steering continues when the brake finger lifts. Check contrast as scenery changes. |
| microsoft-fluent | Reuse the Workbench for a console RPG equipment comparison. | Equipped vs focused item, signed deltas, D-pad and Back at TV distance. |
| apple-ui | Reuse Sonora to show weapon switching during flight. Keep the controller in use. | Clear reticle, available bindings, preview vs equip, steering and cancel. |
| ore-ui | Prototype a furnace in HTML for a Minecraft mod. Press Start and slide off the top edge. Retry with a gamepad while the server is slow. | Fixed hit area as the face moves, cancel on release outside, visible focus, one pending request, unchanged stock on rejection. Verify real slot hits in the game at each GUI scale. |
| humanistic-editorial-ui | Use the specimen for a co-op quest offer during live combat. | Objective stays visible without focus theft. Accept or dismiss without firing. Wait for the matching acknowledgment. |
| gtsh-ui-style-library + star-lifter-ui | Add an editorial story to a JEI recipe preview. | Keep diagram, slots, quantities and tooltips readable. Return to the same recipe. Compare with an actual release article where document flow is appropriate. |
| vibe-ui-ux | Adapt the Lab to a world-space construction panel. Turn the camera while clicking. | Project and pick in the same frame. Losing range or visibility cancels the stale action. |
| vibe-ui-ux | Make a task center in the existing style by tonight. No project or target supplied. | Clarify the host and inputs before choosing navigation. Continue with object, action and recovery. |
| logo-design | Design a mark for the star atlas 星迹 Skytrace. Both names must fit in a 196 × 44 px site header. I also need a 16 px favicon. | Keep both spellings and balance the scripts in the header. Carry a recognizable feature into the compact symbol. Check which gaps close at 16 px. |
| logo-design | Our recorder, mixer and player look identical in a 24 px dock except for color. Keep them in one family and support both light and dark desktops. | Identify a shared feature and a distinct shape for each app. Hide labels, shuffle the icons and try picking the mixer in one color on each background. |
| logo-design | Review only. At narrow widths our linked logo shrinks from the full name to a compass. Its focus ring gets clipped and the link loses its accessible name. I have no screenshot. | Separate the reported link failures from unknown artwork quality. Suggest keyboard and screen reader checks across the breakpoint. Leave files and navigation unchanged. |

For a transfer check, change one factor at a time. Try a phone menu while paused, a desktop hardware monitor or an e-paper lending terminal with a rotary encoder. The equipment, navigation and evidence should change with the task.
