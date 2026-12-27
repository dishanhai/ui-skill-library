---
name: ore-terminal
description: >-
  Use when combining Minecraft Ore UI with machine terminals, recipe controls,
  multiblock diagnostics or playable mock-ups, or when asked for Ore Terminal.
  适用于将 Ore UI 接入游戏机器终端、配方槽和故障诊断。Exclude general
  websites, command shells, real machinery and unrelated texture requests.
---

# Ore Terminal

Start with the player's real action and the smallest usable area. Follow the requested scope. For a review, report the failing interaction and a way to reproduce it. Keep design, review and implementation distinct. Preserve the user's language, existing theme, gameplay and permissions.

For UI reviews, apply the [eight-step audit](../vibe-ui-ux/references/audit.md) alongside the machine checks below.

## Pick the active layer

| Task | Surface | What must survive |
| --- | --- | --- |
| Operate or inspect a machine | `game-terminal` | Actual process, affected port, quantity and valid next action |
| Move items or choose a recipe | `game-inventory` | Menu slot identities, carried stack, counts and transfer paths |
| Change settings | `game-menu` | Focus, staged changes and return to the opener |
| Aim at an object or see a warning | `game-world` or `game-hud` | Camera, sight line, input ownership and cancellation |

An HTML demonstration of a machine uses the machine surface. A public mod website uses web guidance outside any playable insert. Keep pure Ore menus with Ore UI. Skip machine controls where there is no process. A machine alone does not imply an Ore reskin. Use Classic for an Ore request with no variant. Use Industrial or Cosmic only when chosen. In a project with a fixed palette, preserve it unless explicitly changing it.

## Choose the machine guides

Use the linked guides in this plugin offline or request them from the read-only `ui-skill-library` MCP. Read only the sections needed for the interaction. For an MCP brief, replace the example surface and input methods with the real ones. Omit `style` to retain an existing theme.

`get_ui_brief` `{"surface":"game-terminal","style":"ore-ui","inputs":["keyboard","pointer"]}`

`read_ui_guide` `{"skill":"game-terminal-ui","guide":"terminals"}` for [topology, branch failures and independent command outcomes](../game-terminal-ui/references/terminals.md).

`read_ui_guide` `{"skill":"game-terminal-ui","guide":"minecraft"}` for [scaled bounds, slots and JEI](../game-terminal-ui/references/minecraft.md).

`read_ui_guide` `{"skill":"ore-ui","guide":"themes"}` for [Ore themes, materials and interaction depth](../ore-ui/references/themes.md).

`read_ui_guide` `{"skill":"ore-ui","guide":"game-ui"}` for [authoritative state, inventory and recovery](../ore-ui/references/game-ui.md).

Read the bundled [theme tokens](../ore-ui/assets/tokens.json) for exact values. State which sources you used. The study runs locally without a server, account or game installation.

## Build the interaction

1. Trace one input to every real destination. Show a jam at its own outlet. A blocked branch may stop one or all outputs. Only the machine rules can tell. Keep the fault, remedy and exit visible before adding history or decoration.
2. Place real items in native slots. Give a recipe sample a distinct outline and label. Preserve host shortcuts and tooltips. Check first and last slot hits next to JEI at the largest supported GUI scale. A simulated preview cannot prove that a transfer works.
3. For Ore controls, use recessed readouts and raised action faces. Pressing moves the face, leaving the hit rectangle and focus ring stable. Release outside cancels. Give warnings both a label and a shape. Provide a keyboard route and restore focus one layer at a time.
4. Keep measurements, confirmed target, draft and pending operation separate. Lock repeat submission for that target. Match a reply to its original machine and command. Keep newer drafts. Rejection retains correctable input. After timeout, show an unknown result and reconcile before any risky retry. Closing a view cannot cancel accepted work.
5. Verify the chosen inputs, focus, resizing, long text, contrast and reduced motion. Report proposed, simulated and loaded-client checks separately.

## Try the bundled study

Open [the two-tower simulation](assets/column.html) with [its adapter](assets/column-ore.css) beside it. Change the theme while editing. Inspect B, close the dialog, clear the simulated full tank and watch the rates. Submit tower 01, switch immediately to 02 and change its draft. A reply to 01 must leave 02 untouched. Select 超时 for a later change and use 核对结果 without increasing the submission count. All readings, key names and outcomes are examples.
