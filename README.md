# UI Skill Library

Eighteen portable skills for typography, illustration, painting, space rendering, logo and UI design, plus a read-only MCP server for games, desktop apps, mobile apps, embedded panels and the web. Choose a medium for a standalone image or combine it with an interface's existing controls.

## UI Skill Library for Codex

Install **UI Skill Library** for the [general design workflow](plugins/ui-skill-library/skills/ui-design/SKILL.md), [all eighteen skills](#skills), [Ore Terminal](#ore-terminal-for-codex) and the read-only MCP. The plugin includes the full guides, local examples, scripts and artwork. It works across games, desktop, mobile, embedded panels and websites. You can select individual skills without loading the entire library into a conversation.

With a Codex CLI that supports plugins, register this repository once and install the full package.

```sh
codex plugin marketplace add dishanhai/ui-skill-library --ref main
codex plugin add ui-skill-library@dishanhai-ui
```

If you have the old Ore Terminal plugin, follow the [migration steps](#ore-terminal-for-codex) below. Otherwise, if you already registered `dishanhai-ui` from this repository, use `codex plugin marketplace upgrade dishanhai-ui` in place of the first command.

The plugin declares the [same pinned MCP](plugins/ui-skill-library/mcp.json) as the standalone setup. It needs Node.js 22.12+, npm and a network connection for the first MCP launch. Skip separate MCP registration for this plugin. Local skills and their bundled files remain usable without MCP.

In a new conversation select **UI Skill Library**, or invoke a specific skill by its qualified name.

| Try | Expected behavior |
| --- | --- |
| `$ui-skill-library:ui-typography 审查中文、API 名称和实时读数。为什么同为 16px 看起来不齐？请保留现有主题。` | Inspect roles, actual fallback, baselines and digit widths, separating unverified causes from observations. |
| `$ui-skill-library:ui-design 按八步标准审查项目列表和归档页，先只列问题、证据和复验方法。` | Rank user impact across both views. Separate reported risks from reproduced failures and leave files unchanged. |
| `$ui-skill-library:ui-design 用 Fluent 做桌面配方编辑器和游戏内配方选择器的 HTML 原型。` | Keep window commands in the editor and playable slots in the selector. |
| `$ui-skill-library:hand-drawn 给观鸟图鉴画水彩扉页和 20 px 地图图标。` | Keep the pose recognizable and redraw the gaps in the small silhouette. |
| `$ui-skill-library:oil-painting 比较梵高《星夜》的油画和墨水素描，再为海港试写一段笔触说明。` | Trace the direction of the marks in both works and apply the finding to a new subject. |
| `$ui-skill-library:logo-design 为「山径 Ridgeway」设计双语字标和 16 px 图标，比较深浅底表现。` | Balance both names and test which detail survives in the small symbol. |
| `$ui-skill-library:rog-ui 给掌机游戏库加收藏筛选，手柄按 B 返回时恢复焦点。` | Keep the selected game in reach as the list changes. |
| `$ui-skill-library:asus-ui 用 MyASUS 的方式设计设备诊断，演示取消和重试。` | Keep device status visible and ignore late results from an earlier run. |
| `$ui-skill-library:google-ui 评审这个手机文件列表的触控和返回行为。` | Apply Google conventions to the app's existing navigation. |
| `$ui-skill-library:ore-terminal 用 Industrial Ore 设计一台能定位堵塞出口的机器。` | Combine the two game skills and try the local three-theme study. |
| `$ui-skill-library:sci-fi-game-ui 设计轨道站驾驶舱和检修界面，让玩家定位堵塞的冷却管。` | Keep the approach clear in flight and show the affected branch during maintenance. |
| `$ui-skill-library:space-rendering 只改驾驶舱外的星空，让银河暗带更清楚，保留准星和航向提示。` | Shape the dust lanes behind the existing HUD. Check the reticle against the brightest part of the sky. |
| `$ui-skill-library:hand-drawn 只把菜单背景改成 HDEL 版画，保留现有文字和操作。` | Place directional hatching around the live foreground and test a still frame. |
| `$ui-skill-library:ore-ui 用 MC Pixel Art 检查物品图标的孔洞、数量遮挡和动画漂移。` | Check the item at slot size and keep the inventory theme. |

For other direct calls, append the folder name from [Skills](#skills) to `$ui-skill-library:`. MCP uses the eighteen bare skill IDs. The additional `ui-design` and `ore-terminal` workflows combine those skills inside the plugin. To remove only the full plugin, use `codex plugin remove ui-skill-library@dishanhai-ui`.

### Review a UI across styles

The [eight-step UI/UX audit](vibe-ui-ux/references/audit.md) applies to interface reviews, cleanup and acceptance. It covers copy, visual noise, hierarchy, typography and spacing, interaction, consistency, design decisions and verification. A named style adds its own checks. For standalone skill installations, include `vibe-ui-ux/` alongside the chosen style to use the shared audit offline.

Start with the requested screens, tasks and available evidence. A review stays read-only. For authorized fixes, compare equivalent states before and after. A major redesign without a chosen direction calls for three distinct structures and a decision before implementation. Standalone artwork keeps its own review criteria.

### Choose a layout by task

The same 30 files can serve a photographer identifying an image, an editor comparing sizes or an operator resolving failures. Choose the [dominant task](vibe-ui-ux/references/tasks.md) per region and use the [worked cases](vibe-ui-ux/references/patterns.md) to decide which panels, copy and repeated actions earn their space.

Open [Lake imports](vibe-ui-ux/assets/imports.html) offline. Switch between a list and thumbnails with the same records. Resolve the unconfirmed item, then replace both rejected samples. Expect two simulated writes and one status check. Switch layouts mid-task to check that completed work stays complete. No uploads or external data are involved.

### Choose and verify type

Use [UI Typography](ui-typography/SKILL.md) alongside the selected theme. Compare [the same copy in six situations](ui-typography/references/cases.md). Use the [focused checks](ui-typography/references/checks.md) to distinguish a design choice from missing glyphs, a substituted weight or a shifting number. Consult [the evidence](ui-typography/references/sources.md) for the font measurements and their limits.

Open [Type Proof · 排印校样](ui-typography/assets/specimen.html) locally. Change the title face, compare `1111` with `8888`, then try `9.99` and `10.00`. Switch to the baseline experiment to compare a centered unit with an aligned one. Both samples use the same Chinese text and local fonts. Measurements vary by machine. The optional [read-only browser probe](ui-typography/scripts/inspect-type.js) highlights differences between marked roles, native controls and possible clipping. Follow the [verification guide](ui-typography/references/verification.md) for limits and rendered font checks. The server only returns Markdown.

### Skill icons

<p>
  <img src="apple-ui/assets/icon.svg" width="72" alt="Apple UI, a smiling computer with a sprout">
  <img src="github-ui/assets/icon.svg" width="72" alt="GitHub UI, a kitten in a box marked with a branch">
  <img src="humanistic-editorial-ui/assets/icon.svg" width="72" alt="Humanistic Editorial UI, an open book with a sprig">
  <img src="plugins/ui-skill-library/skills/ore-terminal/assets/icon.svg" width="72" alt="Ore Terminal, a copper machine with a lever">
  <img src="space-rendering/assets/icon.svg" width="72" alt="Space Rendering, a ringed violet planet">
</p>

Each of the 20 skills and the library itself has two hand-drawn SVGs. The larger drawing (`assets/icon.svg`) uses ink contours and coloured-pencil hatching. The compact drawing (`assets/icon-small.svg`) opens up small gaps and simplifies details for lists. Compare the [detailed kitten](github-ui/assets/icon.svg) with the [compact kitten](github-ui/assets/icon-small.svg).

Keep each pair with its skill. The 18 portable skills own their source artwork at the repository root. The two plugin workflows and the library mark live in the plugin directory. The drawings are original illustrations for independent design guides. Brand names identify the subject of each guide and imply no endorsement.

### Maintain the full package

For local development, pass the checkout root to `codex plugin marketplace add` instead of the GitHub source.

Edit the portable skills and artwork at the repository root. Keep the published source paths and skill IDs current in `MANIFEST.json`. Run `node scripts/build-library-plugin.mjs` to copy these files into the plugin. The builder preserves sibling paths, qualifies prompts and omits the legacy all-products list in plugin copies.

Maintain `ui-design`, `ore-terminal`, their local assets, the plugin icon and manifests inside [UI Skill Library](plugins/ui-skill-library/). After editing the base tower, Ore CSS or theme list, run `node scripts/build-ore-terminal.mjs` to regenerate the two-tower HTML directly in the plugin. Run `npm test` and review any stale files before removing them. Bump the plugin version when shipping changes and refresh the tracked file hashes. The standalone MCP version is independent.

## Ore Terminal for Codex

[Ore Terminal](plugins/ui-skill-library/skills/ore-terminal/SKILL.md) is part of **UI Skill Library**. It combines [Ore UI](ore-ui/SKILL.md) controls with the [Game Terminal UI](game-terminal-ui/SKILL.md) machine workflow. It preserves the current theme unless you request an Ore reskin.

In a new conversation, select **UI Skill Library** or invoke `$ui-skill-library:ore-terminal` directly. Try “Use Industrial Ore for a Minecraft distillation tower. Show me which outlet is full and how I can recover if the server rejects a setting.”

To try Classic, Industrial and Cosmic themes offline, open [column.html](plugins/ui-skill-library/skills/ore-terminal/assets/column.html) with [column-ore.css](plugins/ui-skill-library/skills/ore-terminal/assets/column-ore.css) beside it. Toggle B 罐已满, change the draft, then change the theme. Submit a change and switch towers before the reply arrives. The pending edit stays with its original tower. This simulation runs locally without MCP or a game client.

**Migrating from the standalone plugin**

1. Install UI Skill Library with `codex plugin add ui-skill-library@dishanhai-ui` if needed. Confirm that `$ui-skill-library:ore-terminal` works in a new conversation.
2. Remove the old plugin with `codex plugin remove ore-terminal@dishanhai-ui`.
3. Run `codex plugin marketplace upgrade dishanhai-ui` to refresh the Git marketplace. Check `codex plugin list --marketplace dishanhai-ui` for a single enabled entry, **UI Skill Library**.

## Quick start with MCP

**[Install in VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=ui-skill-library&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22--yes%22%2C%22--ignore-scripts%22%2C%22--prefer-offline%22%2C%22--package%3Dhttps%3A%2F%2Fcodeload.github.com%2Fdishanhai%2Fui-skill-library%2Ftar.gz%2Fbb70128d4b2784c3fca5f5256508d6a59cc2b12d%22%2C%22ui-skill-library-mcp%22%5D%7D)** · **[Install in Cursor](https://cursor.com/en/install-mcp?name=ui-skill-library&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyItLXllcyIsIi0taWdub3JlLXNjcmlwdHMiLCItLXByZWZlci1vZmZsaW5lIiwiLS1wYWNrYWdlPWh0dHBzOi8vY29kZWxvYWQuZ2l0aHViLmNvbS9kaXNoYW5oYWkvdWktc2tpbGwtbGlicmFyeS90YXIuZ3ovYmI3MDEyOGQ0YjI3ODRjM2ZjYTVmNTI1NjUwOGQ2YTU5Y2MyYjEyZCIsInVpLXNraWxsLWxpYnJhcnktbWNwIl19)** · **[Download Windows setup for Codex](https://github.com/dishanhai/ui-skill-library/raw/refs/heads/main/Install-Codex.cmd)**

Requires Node.js 22.12+ with npm. Review the command before confirming. These options start a local stdio server from [the pinned 1.11.0 source](https://github.com/dishanhai/ui-skill-library/commit/bb70128d4b2784c3fca5f5256508d6a59cc2b12d). First use downloads the GitHub archive and dependencies to the npm cache. The server itself reads only bundled Markdown, needs no key and opens no network listener. It does not install skill folders or run the example scripts.

**Codex on Windows.** With the Codex CLI on PATH, review [Install-Codex.cmd](Install-Codex.cmd), then double-click the downloaded file and confirm. It checks the package before registering it and leaves an existing entry alone.

**Codex CLI on any platform.** Check for an existing name with `codex mcp list`. Run the first line once to download and check the package, then register it. If the name is already in use, review the existing entry before replacing it.

```sh
npx --yes --ignore-scripts --prefer-offline --package=https://codeload.github.com/dishanhai/ui-skill-library/tar.gz/bb70128d4b2784c3fca5f5256508d6a59cc2b12d ui-skill-library-mcp --check
codex mcp add ui-skill-library -- npx --yes --ignore-scripts --prefer-offline --package=https://codeload.github.com/dishanhai/ui-skill-library/tar.gz/bb70128d4b2784c3fca5f5256508d6a59cc2b12d ui-skill-library-mcp
codex mcp get ui-skill-library
```

Open a new session and ask the assistant to use `get_ui_brief`. A successful call returns guidance for the selected surface. To uninstall from Codex, run `codex mcp remove ui-skill-library`. For a local checkout without network access at startup, run `npm ci --ignore-scripts` once and configure the client to launch `node` with the absolute path to `mcp/server.mjs`.

<details>
<summary>Other stdio clients and slow connections</summary>

For clients using `mcpServers`, merge this entry with your existing configuration. If the first connection times out, run the `npx` check above to populate the cache, then reconnect. npm can still contact GitHub on later launches.

```json
{
  "mcpServers": {
    "ui-skill-library": {
      "command": "npx",
      "args": [
        "--yes",
        "--ignore-scripts",
        "--prefer-offline",
        "--package=https://codeload.github.com/dishanhai/ui-skill-library/tar.gz/bb70128d4b2784c3fca5f5256508d6a59cc2b12d",
        "ui-skill-library-mcp"
      ]
    }
  }
}
```

</details>

| Tool | When to use it |
| --- | --- |
| `get_ui_brief` | Start with the final `surface`. Add `task`, `inputs`, `style`, `typography` and `art` independently. Omit `style` to keep the existing theme. Set `review` to `true` for the eight-step UI/UX audit. |
| `list_ui_skills` | Discover surface, task, input, skill, typography, artwork and guide IDs. |
| `read_ui_guide` | Read a full skill by `skill` ID, or supply a `guide` such as `surfaces` for `vibe-ui-ux`. The same documents are available as MCP resources. |

For an audit of a game inventory, use `get_ui_brief` with `{"surface":"game-inventory","inputs":["keyboard","pointer"],"review":true}`. The response includes the host checks and the shared standard. For multiple surfaces, include the standard once. To read it separately, use `read_ui_guide` with `{"skill":"vibe-ui-ux","guide":"audit"}`. If an older server lacks the guide, use the plugin’s local copy.

For the import example, call `get_ui_brief` with `{"surface":"web","task":"recover","inputs":["keyboard"],"review":true}`. Change just `task` to `browse` when choosing images by appearance. The optional values are `read`, `browse`, `compare`, `edit`, `configure`, `monitor`, `operate`, `recover` and `showcase`. Omit it for an undecided task or an older server. Read the local guides above or request `tasks` and `patterns` under `vibe-ui-ux`.

For a machine readout try `{"surface":"game-terminal","task":"monitor","style":"ore-ui","typography":["mixed-script","numbers"]}`. Choose one to six checks from `choose`, `hierarchy`, `mixed-script`, `alignment`, `numbers` and `loading`. The list is optional. Repeated names are shown once. If your server lacks the field, use the local guide. With `read_ui_guide` request `{"skill":"ui-typography","guide":"verification"}` for the test procedure.

## Choose the surface before the style

For each game surface, `get_ui_brief` includes the matching [gameplay guidance](game-terminal-ui/references/playbook.md) alongside the chosen visual style. Leave `style` out to preserve the project's theme. For an in-game terminal try `{"surface":"game-terminal","inputs":["keyboard","pointer"]}`. For a deeper review call `read_ui_guide` with `{"skill":"game-terminal-ui","guide":"terminals"}` or choose `minecraft` for slot mapping, overlays and scale. Public websites about machines use `web`.

Try **“Use GitHub styling for a Minecraft recipe selector. Give me an interactive React preview for keyboard and mouse.”**

```json
{ "surface": "game-inventory", "style": "github-ui", "inputs": ["keyboard", "pointer"] }
```

Keep the machine's slots, quantities, focus and Esc behavior. Borrow the visual hierarchy of an Issues row. Check slot hits after GUI scaling. A browser preview can demonstrate cancellation, while only the game client can confirm real input routing.

| The same style request applied to… | Choose | Preserve |
| --- | --- | --- |
| A game's public issue tracker | `web` | Filters, links, browser history and document reflow |
| A playable inventory inside that page | `game-inventory` | Slot bounds, transfer rules and cancel |
| A racing overlay | `game-hud` | Road visibility and simultaneous touch input |
| A machine control screen | `game-terminal` | Material flow, fault location, live values, drafts and command outcomes |
| A machine in the 3D scene | `game-world` | Projection, occlusion and interaction range |
| An unspecified “task center” | `unknown` | Identify the target before choosing navigation |

See [surface and input guidance](vibe-ui-ux/references/surfaces.md) for menus, terminals, desktop, mobile, embedded panels and source notes. The same decisions apply when using a skill directly. An HTML study illustrates a particular task.

## Skills

- [`ui-typography/`](ui-typography/SKILL.md) — choose type, test CJK and Latin together, and verify baselines, digit advances and font loading across hosts.

- [`hand-drawn/`](hand-drawn/SKILL.md) — choose a [medium and scale](hand-drawn/references/media.md) for illustrations, patterns and icons. Compare [five groups of works](hand-drawn/references/cases.md) through water, negative space, birds, borders and gesture.
- [`oil-painting/`](oil-painting/SKILL.md) — plan light, edges, brush direction and relief. Study [paint handling and digital brushes](oil-painting/references/paint.md) or [five Van Gogh comparisons](oil-painting/references/van-gogh.md).
- [`logo-design/`](logo-design/SKILL.md) — original marks, bilingual wordmarks, brand refreshes and product icon families. Compare [28 visual cases and a sound example](logo-design/references/cases.md), check [production constraints](logo-design/references/production.md) or open the [offline proof page](logo-design/assets/proof.html).
- [`rog-ui/`](rog-ui/SKILL.md) — ROG product pages, Armoury Crate performance controls and handheld navigation. Try the [console](rog-ui/assets/console.html#controls) and [controller library](rog-ui/assets/handheld.html).
- [`asus-ui/`](asus-ui/SKILL.md) — ASUS product pages, Zenbook materials, MyASUS settings and diagnosis. Switch between the [product](asus-ui/assets/studio.html#showcase) and [device controls](asus-ui/assets/studio.html#controls).
- [`apple-ui/`](apple-ui/SKILL.md) — standalone English rules for Apple platform design, implementation and review. Includes a [HIG reference](apple-ui/references/hig.md) and [worked examples](apple-ui/references/examples.md) for native and other hosts.
- [`google-ui/`](google-ui/SKILL.md) — Material Design 3, Material 3 Expressive, Pixel, Workspace, Search and Gemini-inspired UI design and review. Includes 16 reference modules, theme tokens, two offline helper scripts, and an [interactive study](google-ui/assets/Google-UI-Study.html).
- [`microsoft-fluent/`](microsoft-fluent/SKILL.md) — Fluent 2, Windows 11 / WinUI, Microsoft 365, Explorer, Teams, and Copilot UI. Includes 20 reference modules, four offline helpers and an [interactive Fluent Workbench](microsoft-fluent/assets/Fluent-Workbench.html).
- [`github-ui/`](github-ui/SKILL.md) — GitHub and Primer-inspired repositories, issues, pull requests, Actions, Projects, review and developer workflows. Includes 23 reference modules, 38 presets including `@game`, contrast checks, and an [interactive issue workspace](github-ui/assets/issues.html).
- [`vibe-ui-ux/`](vibe-ui-ux/SKILL.md) — task layouts, control semantics, state, motion and acceptance across styles. Includes nine guides covering the [shared audit](vibe-ui-ux/references/audit.md) and supporting checks, a [read-only web inspector](vibe-ui-ux/scripts/inspect-ui.js), [import comparison](vibe-ui-ux/assets/imports.html) and [interaction lab](vibe-ui-ux/assets/interaction-lab.html).
- [`game-terminal-ui/`](game-terminal-ui/SKILL.md) — in-game HUDs, menus, inventories, world interactions and [machine terminals](game-terminal-ui/references/terminals.md). Includes a [Minecraft integration checklist](game-terminal-ui/references/minecraft.md) and a playable two-tower simulation.
- [`sci-fi-game-ui/`](sci-fi-game-ui/SKILL.md) — [seven styles](sci-fi-game-ui/references/styles.md) for spacecraft instruments, industrial terminals, equipment screens and cargo. Trace a blocked branch in the [station engineering guide](sci-fi-game-ui/references/engineering.md).
- [`space-rendering/`](space-rendering/SKILL.md) — research, design, implement or review starfields, galaxies and nebulae. Choose a [rendering approach](space-rendering/references/rendering.md) for the camera path. The [source guide](space-rendering/references/sources.md) separates astronomical imagery and public implementations from visual observations of commercial and closed-source work.
- [`ore-ui/`](ore-ui/SKILL.md) — Minecraft Bedrock-style menus, inventories and machine terminals. Includes 53 components, three themes and six offline examples with [Chinese guides](ore-ui/README.md). See the [component gallery](ore-ui/previews/gallery.png) and [machine terminal](ore-ui/previews/machine.png).
- `gtsh-ui-style-library/` — combined entrypoint and current GTSH routing rules.
- `star-lifter-ui/` — Star Lifter machine terminals, observation, recipes and diagnostics.
- `humanistic-editorial-ui/` — Humanistic Editorial UI, type, ink illustration, composition, organic motion, and [Anthropic-inspired writing guidance](humanistic-editorial-ui/references/voice.md) for page copy, controls and status messages.
- `artwork/` — two completed long-form PNG references and provenance notes. Artwork is optional reference material, not a claim of live-runtime acceptance.

### Four offline studies

Open the HTML files from a local checkout or the matching plugin skill folder. The studies use original vector drawings, procedural shading and hand-placed pixels. They load no external assets and include no game screenshots, resource pack textures, player submissions or third-party example code. All readings and item states are simulated.

| Study | Try it | Read with MCP via `read_ui_guide` |
| --- | --- | --- |
| [Sci-Fi Game UI · Orbital station](sci-fi-game-ui/assets/console.html) | Switch between the seven views. Clear the B2 filter and compare the net flow with A1 still operating. Preview a chip that exceeds capacity, then cancel. | `{"skill":"sci-fi-game-ui","guide":"engineering"}` or use `styles` |
| [Space Rendering · Galactic dust](space-rendering/assets/sky.html) | Hide the bright stars and switch to grayscale. Toggle the dust to see where it breaks up the luminous band. | `{"skill":"space-rendering","guide":"rendering"}` or use `sources` |
| [HDEL · Crossing the strait](hand-drawn/assets/hdel.html) | Pause the water and toggle the engraved strokes. The [illustration guide](hand-drawn/references/hdel.md) explains how to protect the caption. A static SVG is available without WebGL 2. | `{"skill":"hand-drawn","guide":"hdel"}` |
| [MC Pixel Art · Key workshop](ore-ui/assets/pixel-art.html) | Compare the same key at 1×, 3× and 12×. Introduce a broken shaft or step through anchor drift. See the [slot checklist](ore-ui/references/pixel-art.md). | `{"skill":"ore-ui","guide":"pixel-art"}` |

For a standalone starfield, call `read_ui_guide` with `{"skill":"space-rendering"}`. For a new cockpit HUD over a rendered galaxy, use `get_ui_brief` with `{"surface":"game-hud","style":"sci-fi-game-ui","art":"space-rendering","inputs":["gamepad"]}`. Omit `style` to keep an existing HUD.

For a sci-fi game terminal with an illustrated sky, call `get_ui_brief` with `{"surface":"game-terminal","style":"sci-fi-game-ui","art":"hand-drawn","inputs":["gamepad"]}`. Read the HDEL guide for the sky. For changes to icons alone, read the pixel art guide directly and keep the existing skin.

### Illustration · Can you still see the sail?

Open a local copy of [Wind at the Headland](oil-painting/assets/study.html). Keep the same lighthouse and bay while switching between ink, flat color, broken color and simulated impasto. Move the divider, switch to grayscale and look for the sail in the 50 px thumbnail. The bilingual page runs offline in a browser.

For standalone research call `read_ui_guide` with `{"skill":"hand-drawn","guide":"cases"}` or `{"skill":"oil-painting","guide":"van-gogh"}`. The interactive page ships with the oil painting folder and the full plugin. MCP serves the written guides.

For a game menu with Fluent controls and an oil-painted background, try `get_ui_brief` with `{"surface":"game-menu","style":"microsoft-fluent","art":"oil-painting","inputs":["gamepad"]}`. Keep text, focus and controller prompts live. For a mobile field guide with an existing theme, use `{"surface":"mobile","art":"hand-drawn","inputs":["touch"]}`. If an older server lacks `art`, use the bundled specialist alongside the host brief.

### ROG and ASUS · Compare a product family

Open the [comparison](plugins/ui-skill-library/skills/ui-design/assets/compare.html) in a local copy of the full plugin. Switch between campaign cards and a region prompt, lock hover or focus, then try each button color as small text on charcoal. The [ROG](rog-ui/references/sources.md) and [ASUS](asus-ui/references/sources.md) notes separate observed desktop values from the original artwork and simulated hardware.

Follow the same fictional laptop from a [ROG launch page](rog-ui/assets/console.html#showcase) into performance controls. Try a rejected change and a retry. In the ASUS study, switch finishes and cancel a diagnostic. In the handheld library, remove the last favorite with the filter active and check where focus lands. The studies work offline and leave device settings untouched.

With MCP, use `get_ui_brief` with `{"surface":"desktop","style":"rog-ui","inputs":["gamepad"]}` for a Windows launcher. For MyASUS on a ROG motherboard, choose `asus-ui`. Use `read_ui_guide` with `{"skill":"asus-ui","guide":"controls"}` for device behavior. Both styles also support `showcase` and `sources`. The interactive pages ship with the files, while MCP serves the Markdown.

### Logo Design · Which detail survives?

Try `Use $logo-design to compare two original marks for a cycling map. Show what happens in a wide bilingual header, a browser tab and a one-color stamp.` To combine identity work with an interface, ask `$ui-skill-library:ui-design` to keep the host's navigation, focus and existing theme.

Open a local copy of [Logo Proof](logo-design/assets/proof.html) in a browser. Select a static SVG or PNG to view it on white and dark backgrounds at six sizes. Grayscale removes hue. Load the actual one-ink or reversed drawing separately. The page runs offline and keeps the file in the browser.

With MCP alone, use `read_ui_guide` with `{"skill":"logo-design"}`. Add `"guide":"cases"` for comparisons or `"guide":"production"` for artwork checks. The HTML page ships with the skill folder and full plugin.

### Game UI · Find the blocked outlet

![Cutaway of a simulated distillation tower with its blocked lower outlet marked](game-terminal-ui/examples/preview.png)

Try `Use $game-terminal-ui to design a Minecraft distillation tower. I need to spot a blocked outlet, tune reflux and switch towers while awaiting a reply. Keep my mod's existing theme.`

Open [the offline tower](game-terminal-ui/examples/column.html) from a local copy of the folder. The Chinese study shows two outlets on a cutaway. Inspect B, clear the simulated full tank, edit the ratio and switch towers before the reply arrives. Try a rejection or a lost reply with the simulator below the frame. All values and responses are simulated.

### Sonora · Apple UI example

![Sonora playing Blue Hour with a live sound meter](apple-ui/assets/sonora/preview.jpg)

Open [Sonora](apple-ui/assets/sonora/index.html) from a local copy of the complete folder. Play a scene, swipe across the photo, or change the toolbar material and text size in settings. The demo uses Web Audio and five local photographs. See the [interaction checks](apple-ui/references/examples.md#sonora) for keyboard, touch and reduced motion.

## Install

Manual installation lets you use the skills and offline examples independently of MCP.

Copy any of the first fifteen folders below into `.codex/skills/` to use that skill independently. For the GTSH router, install the last three folders together. A complete install has this layout.

```text
.codex/skills/apple-ui/
.codex/skills/google-ui/
.codex/skills/microsoft-fluent/
.codex/skills/github-ui/
.codex/skills/vibe-ui-ux/
.codex/skills/ui-typography/
.codex/skills/ore-ui/
.codex/skills/game-terminal-ui/
.codex/skills/sci-fi-game-ui/
.codex/skills/space-rendering/
.codex/skills/logo-design/
.codex/skills/hand-drawn/
.codex/skills/oil-painting/
.codex/skills/rog-ui/
.codex/skills/asus-ui/
.codex/skills/gtsh-ui-style-library/
.codex/skills/star-lifter-ui/
.codex/skills/humanistic-editorial-ui/
```

Try `Use $apple-ui to review this iPad layout at narrow widths and large text sizes.` The skill translates Apple design guidance to web or game interfaces when requested. It leaves GTSH defaults unchanged.

Try `Use $google-ui to refine a Workspace layout with Gemini motion, retaining existing behavior.` Open the Google UI study offline, or run `python scripts/theme.py demo --out example.html` from the skill folder. The Google style is opt-in and does not change GTSH defaults.

Try `Use $microsoft-fluent to review a Fluent 2 desktop interface and preserve existing interactions.` Open the Workbench offline, or run `python scripts/handbook.py --out Fluent-Workbench.html` from the skill folder. Fluent is opt-in and does not change GTSH defaults.

Try `Use $github-ui to review a pull request or issues workspace with accessible Primer-style controls.` Open the issue workspace offline. This style is opt-in and does not modify GTSH defaults.

Try `Use $vibe-ui-ux to repair control semantics, async state, motion and responsive layouts while preserving the existing visual style and business rules.` Open the offline lab to compare the intentional bad and corrected patterns.

Try `Use $ore-ui to review a Minecraft furnace. Check slot hits, cancellation and rejected requests at each GUI scale.` Open the [offline terminal](ore-ui/examples/machine-terminal.html) from a local copy of the full folder to simulate a rejection and retry. For MCP, use `{"surface":"game-terminal","style":"ore-ui","inputs":["keyboard","pointer"]}` with `get_ui_brief`.

Invoke `$gtsh-ui-style-library`, `$star-lifter-ui`, or `$humanistic-editorial-ui` for GTSH work. The combined skill routes a task to Star Lifter, Humanistic Editorial, or a deliberate shell/content composition.

## Style boundary

Hand-drawn, Oil Painting and Space Rendering guide the requested artwork. The host keeps its layout, input and feedback. Use Logo Design for the identifying form of a mark. A painting title or a mention of a galaxy in a catalog leaves the catalog's theme intact.

Game Terminal UI covers gameplay and operator decisions across themes. Ore UI supplies tactile, block-based controls when requested. Within GTSH, Star Lifter owns machine-terminal hierarchy, 3D observation, production data, recipes, diagnostics and operator actions. Humanistic Editorial owns warm-dark editorial content, hand-drawn/ink assets, long-form announcements, image-text composition and quiet organic motion. Explicit user direction wins. The GTSH defaults use deep-space silver-blue and cold white, restrained lavender, amber warnings only, no new green or cyan, native host fonts, no fake glass or full-screen blur, and no invented telemetry.

## Validation

Run `npm ci --ignore-scripts` and `npm test` in the checkout. Tests launch the server over stdio, exercise the public tools, compare resources against source documents and decode the installation links. Keep the `Target surface` section in each skill and the lowercase section IDs in the surface, task and typography checks guides stable. Match each game ID in the playbook. The server reads those sections directly.

For behavior checks, replay the [paired design briefs](tests/design-briefs.md) in fresh sessions. Protocol tests alone cannot establish the quality of an assistant's design.

`MANIFEST.json` records the byte size and SHA-256 of each tracked file except the manifest itself. Verify against Git blobs before checkout line-ending conversion. The repository excludes videos, ZIPs, fonts, and large project/build trees.
