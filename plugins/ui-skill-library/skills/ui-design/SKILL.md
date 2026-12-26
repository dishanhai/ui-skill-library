---
name: ui-design
description: >-
  Choose and combine UI Skill Library guidance for a design, implementation,
  prototype or review when the user needs help choosing a style, combines
  platforms, pairs a brand identity with an interface, or asks for the full
  library. 用于通用界面设计、跨场景适配、品牌标志与界面组合。
  For a single named style use its own skill directly. Exclude unrelated API,
  repository and hardware operations.
---

# UI Skill Library

Start with the user's action, where it happens and who owns input. Keep reviews read-only. Preserve the requested scope, language, data, host controls and established theme. A visual reference can change the appearance without changing how the host works.

For a logo alone, go straight to Logo Design below. For a mark inside a UI, use that skill for the identity and choose the host guidance independently. Placing an existing logo leaves the artwork intact.

## Choose the target for each interaction

Read the relevant section of [surfaces and inputs](../vibe-ui-ux/references/surfaces.md) or request its MCP brief. Use the actual target even for a screenshot, React prototype or HTML study.

| Target | Surface | What to keep usable |
| --- | --- | --- |
| Live play, pause screen or world object | `game-hud`, `game-menu`, `game-world` | Sight lines, ownership of each press, focus and return |
| Slots or recipe choice | `game-inventory` | Quantities, transfers, valid destinations, cancel |
| In-game machine or strategy station | `game-terminal` | Process, fault location, draft, matching reply |
| Game with no known layer | `game` | Viewport, scale and gameplay bindings |
| Native window or phone/tablet | `desktop`, `mobile` | Window commands or navigation stack, input, resize |
| Device panel | `embedded` | Physical controls, bounds, interruption and local exit |
| Site or browser workspace | `web` | Navigation, reflow, links and history |
| Target unresolved | `unknown` | Check context and ask only if the distinction affects the work |

Separate independently controlled regions. A mod's public issue page uses `web`. Its playable inventory uses `game-inventory`. A phone racing overlay uses `game-hud` with touch. A desktop hardware monitor uses `desktop`. Keep web navigation outside the playable region.

## Load the smallest useful set

Use these sibling files relative to this skill. Load the relevant sections, examples or helper instructions only. Do not run a study or script just to choose a style.

| Intent | Local entry |
| --- | --- |
| Logos, bilingual wordmarks, branded app icons or product families | [Logo Design](../logo-design/SKILL.md) |
| Sketches, ink, watercolor, drawn controls, field guides or patterns | [Hand-drawn](../hand-drawn/SKILL.md) |
| Oil painting, impasto, digital brushwork or a Van Gogh study | [Oil Painting](../oil-painting/SKILL.md) |
| Preserve existing visuals, fix interaction or check accessibility | [Vibe UI/UX](../vibe-ui-ux/SKILL.md) |
| Any game layer, including machinery under another skin | [Game Terminal UI](../game-terminal-ui/SKILL.md) and the matching [playbook section](../game-terminal-ui/references/playbook.md) |
| Apple platform conventions, type or materials | [Apple UI](../apple-ui/SKILL.md) |
| Google, Material, Workspace or Gemini | [Google UI](../google-ui/SKILL.md) |
| Windows, WinUI, Microsoft 365 or Fluent | [Microsoft Fluent](../microsoft-fluent/SKILL.md) |
| GitHub, Primer or repository interfaces | [GitHub UI](../github-ui/SKILL.md) |
| Tactile block controls and Minecraft Ore themes | [Ore UI](../ore-ui/SKILL.md) |
| GTSH with project defaults or mixed regions | [GTSH UI Style Library](../gtsh-ui-style-library/SKILL.md) |
| Star Lifter controls, observation or diagnostics | [Star Lifter UI](../star-lifter-ui/SKILL.md) |
| Reading hierarchy, editorial text, page composition and organic ink motion | [Humanistic Editorial UI](../humanistic-editorial-ui/SKILL.md) |
| An explicitly Ore-styled machine | [Ore Terminal](../ore-terminal/SKILL.md) and [the three-theme simulation](../ore-terminal/assets/column.html) |

For GTSH, keep operating data and actions in the Star Lifter shell and editorial content in its reading region. The [artwork notes](../artwork/SOURCES.md) describe the two visual references. Apply project defaults only within that project. Respect explicit style choices elsewhere. Minecraft alone does not select Ore.

## Use the read-only MCP when available

Use `get_ui_brief` per surface. Omit `style` when keeping an existing theme. Use the bare IDs from `list_ui_skills` for style and guide calls. The plugin prefix, `ui-design` and `ore-terminal` are invocation names outside that catalog. Use actual supported inputs from `keyboard`, `pointer`, `touch` and `gamepad`. Describe other devices separately.

For a GitHub-inspired recipe picker inside a game, start with the following calls.

`get_ui_brief` `{"surface":"game-inventory","style":"github-ui","inputs":["keyboard","pointer"]}`

`read_ui_guide` `{"skill":"game-terminal-ui","guide":"minecraft"}`

`read_ui_guide` `{"skill":"github-ui","guide":"platform"}`

If MCP is missing, stale or offline, use the bundled entries above. Read a named guide at `../<skill>/references/<guide>.md`. The plugin carries the full guides and local examples. Prefer these files when identical skill names exist in other installations.

Check the primary action, cancellation, return and failure recovery at the intended scale and with the requested inputs. Distinguish design recommendations, local simulations and observed client behavior.
