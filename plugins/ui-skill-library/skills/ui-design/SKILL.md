---
name: ui-design
description: >-
  Use when reviewing UI/UX, choosing task layouts, reducing redundant content or generic AI patterns,
  choosing styles or combining typography and platform guidance for designs, code or prototypes,
  pairing illustration, a rendered sky or brand identity with an interface, or using the full
  UI Skill Library. 用于 UI/UX 审查、去除 AI 味、布局误判、无效重复、操作低效、跨场景适配、
  字体与界面风格搭配、手绘、油画、星空渲染或品牌标志和界面的组合。
  For a single named style use its own skill directly. Exclude unrelated API,
  repository and hardware operations.
---

# UI Skill Library

Start with the user's action, where it happens and who owns input. Keep reviews read-only. Preserve the requested scope, language, data, host controls and established theme. A visual reference can change the appearance without changing how the host works.

For standalone art, a mark or a prompt, go directly to the matching entry below. For mixed work, assign each decision once. Logo Design owns the identifying form, the requested medium guides mark-making, and the host owns layout, inputs and feedback. Place existing imagery unchanged unless edits are requested. A painting title in a catalog or an artist name in metadata alone calls for no restyling.

## Review interfaces across styles

For UI/UX reviews, cleanup or acceptance, apply the [eight-step audit](../vibe-ui-ux/references/audit.md) once alongside the host and style checks. Use it even when keeping the current look. Cover every requested screen, narrowing the checks for a focused question. Rank findings by impact. Separate proposals from authorized fixes and visible evidence from untested behavior.

With MCP, set `review` to `true` on the first relevant `get_ui_brief` call if supported. If the audit is missing, use the bundled guide above. A style’s own audit supplies additional checks.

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

For layout work, choose the [dominant task](../vibe-ui-ux/references/tasks.md) per region. A thumbnail browser, a comparison and a recovery queue may use the same data. Choose what must stay visible together before styling. If the brief says “去 AI 味”, “make this premium” or “too many steps”, use the [worked cases](../vibe-ui-ux/references/patterns.md) to identify the actual cost. Keep the user's intentional style. Test [two layouts with identical import results](../vibe-ui-ux/assets/imports.html) when a demonstration would help.

## Load the smallest useful set

Use these sibling files relative to this skill. Load the relevant sections, examples or helper instructions only. Do not run a study or script just to choose a style.

| Intent | Local entry |
| --- | --- |
| Type choices, visual hierarchy, mixed scripts, aligned readings or fallback in any style | [UI Typography](../ui-typography/SKILL.md) |
| Logos, bilingual wordmarks, branded app icons or product families | [Logo Design](../logo-design/SKILL.md) |
| Sketches, ink, watercolor, drawn controls, field guides or patterns | [Hand-drawn](../hand-drawn/SKILL.md) |
| Engraved backgrounds or hand-drawn editorial scenes | [HDEL editorial illustration](../hand-drawn/references/hdel.md) |
| Oil painting, impasto, digital brushwork or a Van Gogh study | [Oil Painting](../oil-painting/SKILL.md) |
| Preserve existing visuals, fix interaction or check accessibility | [Vibe UI/UX](../vibe-ui-ux/SKILL.md) |
| Any game layer, including machinery under another skin | [Game Terminal UI](../game-terminal-ui/SKILL.md) and the matching [playbook section](../game-terminal-ui/references/playbook.md) |
| Science-fiction games with cockpit instruments, equipment displays or industrial stations | [Sci-Fi Game UI](../sci-fi-game-ui/SKILL.md) and [seven approaches](../sci-fi-game-ui/references/styles.md) |
| Research, design, implementation or review of starfields, galaxies and nebulae | [Space Rendering](../space-rendering/SKILL.md) |
| Apple platform conventions, type or materials | [Apple UI](../apple-ui/SKILL.md) |
| Google, Material, Workspace or Gemini | [Google UI](../google-ui/SKILL.md) |
| Windows, WinUI, Microsoft 365 or Fluent | [Microsoft Fluent](../microsoft-fluent/SKILL.md) |
| GitHub, Primer or repository interfaces | [GitHub UI](../github-ui/SKILL.md) |
| ROG, Zephyrus or Strix campaigns, Armoury Crate performance controls or an Ally launcher | [ROG UI](../rog-ui/SKILL.md) |
| ASUS brand sites, Zenbook material studies or MyASUS settings and diagnosis | [ASUS UI](../asus-ui/SKILL.md) |
| Tactile block controls or Minecraft Ore themes | [Ore UI](../ore-ui/SKILL.md) |
| Pixel item families, frame alignment or icons obscured by slot overlays | [MC Pixel Art](../ore-ui/references/pixel-art.md) |
| GTSH with project defaults or mixed regions | [GTSH UI Style Library](../gtsh-ui-style-library/SKILL.md) |
| Star Lifter controls, observation or diagnostics | [Star Lifter UI](../star-lifter-ui/SKILL.md) |
| Reading hierarchy, editorial text, page composition and organic ink motion | [Humanistic Editorial UI](../humanistic-editorial-ui/SKILL.md) |
| An explicitly Ore-styled machine | [Ore Terminal](../ore-terminal/SKILL.md) and [the three-theme simulation](../ore-terminal/assets/column.html) |

For GTSH, keep operating data and actions in the Star Lifter shell and editorial content in its reading region. The [artwork notes](../artwork/SOURCES.md) describe the two visual references. Apply project defaults only within that project. Respect explicit style choices elsewhere. Minecraft alone does not select Ore.

For a sci-fi cockpit, keep the flight path clear. When a pilot opens maintenance, center the affected part and retain its identifier. Compare both tasks in the [orbital station](../sci-fi-game-ui/assets/console.html). Use the [engineering guide](../sci-fi-game-ui/references/engineering.md) for flow and fault recovery.

For a requested sky, choose a [rendering approach](../space-rendering/references/rendering.md) for the camera path. In the [offline sky](../space-rendering/assets/sky.html), hide bright stars to inspect the dust lanes. Keep the host's controls, warning colors and targeting cues intact. A space setting alone leaves the existing theme in place. Use the [source guide](../space-rendering/references/sources.md) for comparisons and limit commercial or closed-source references to visible qualities in public images.

Keep a background-only HDEL request behind the live controls. Try [directional hatching](../hand-drawn/assets/hdel.html) with motion paused. For pixel icons, compare the [slot study](../ore-ui/assets/pixel-art.html) at native size before zooming. Preserve the host's existing theme when only the artwork changes.

For a hand-drawn field guide, keep wash behind the text and redraw map symbols at their smallest size. For oil-painted art select the [Van Gogh studies](../oil-painting/references/van-gogh.md) only when relevant. An illustrative background in a game menu must leave selection, errors and return prompts readable through every crop. Use the [offline comparison](../oil-painting/assets/study.html) to separate silhouettes, color and relief.

## Compare a product family

When a request spans ROG and ASUS, keep the same action, copy and viewport for the first comparison. Follow the requested application even when the hardware carries the other badge. For example, MyASUS managing a ROG board uses `asus-ui`. For an Ally launcher use `rog-ui` on `desktop` with `gamepad`. An in-game menu still needs `game-menu`.

For each style, read only the relevant guide. Choose `showcase` for presentation, `controls` for a working utility or `sources` for observed site measurements and their limits. For identity work, compare the [header and lid cases](../logo-design/references/cases.md) before drafting an original silhouette. Keep the user's own name legible at its actual size.

Open the [ROG and ASUS comparison](assets/compare.html) when a visual example helps. It links to independent studies of each product, its controls and a handheld library. Use the Markdown guides alone if a browser is unavailable.

## Use the read-only MCP when available

Use `get_ui_brief` per surface. Omit `style` when keeping an existing theme. Use the bare IDs from `list_ui_skills` for style and guide calls. The plugin prefix, `ui-design` and `ore-terminal` are invocation names outside that catalog. Use actual supported inputs from `keyboard`, `pointer`, `touch` and `gamepad`. Describe other devices separately.

When a layout decision is in scope, add the optional `task` from `list_ui_skills`, for example `{"surface":"web","task":"recover","review":true}`. Leave it out when unclear. Older servers may omit the field or ignore it. Use the bundled task section if missing. For the worked cases request `{"skill":"vibe-ui-ux","guide":"patterns"}` with `read_ui_guide`.

For font work, combine the [relevant checks](../ui-typography/references/checks.md) with the named style. For example, `{"surface":"game-terminal","task":"monitor","style":"ore-ui","typography":["mixed-script","numbers"]}` keeps the host and skin. If the server lacks the field, use the local guide. Compare [identical copy](../ui-typography/references/cases.md) before proposing a new face. Verify actual glyphs in the target renderer. The [offline specimen](../ui-typography/assets/specimen.html) demonstrates browser behavior only.

For artwork inside an interface, add `art` with `hand-drawn`, `oil-painting` or `space-rendering` independently of the control style. For just the sky behind an existing cockpit, use `{"surface":"game-hud","art":"space-rendering"}`. For a standalone starfield, call `read_ui_guide` with `{"skill":"space-rendering"}`. Leave `art` out for ordinary UI work. Older servers can lack the field or skill. Check discovery and use the bundled specialist if the brief lacks its guidance.

Use `style: "sci-fi-game-ui"` for a requested science-fiction treatment. Read `styles` or `engineering` under that skill. HDEL is the `hdel` guide under `hand-drawn`. MC Pixel Art is the `pixel-art` guide under `ore-ui`. Read either guide directly when you only need its technique.

For a GitHub-inspired recipe picker inside a game, start with the following calls.

`get_ui_brief` `{"surface":"game-inventory","style":"github-ui","inputs":["keyboard","pointer"]}`

`read_ui_guide` `{"skill":"game-terminal-ui","guide":"minecraft"}`

`read_ui_guide` `{"skill":"github-ui","guide":"platform"}`

If MCP is missing, stale or offline, use the bundled entries above. Read a named guide at `../<skill>/references/<guide>.md`. The plugin carries the full guides and local examples. Prefer these files when identical skill names exist in other installations.

Check the primary action, cancellation, return and failure recovery at the intended scale and with the requested inputs. Distinguish design recommendations, local simulations and observed client behavior.
