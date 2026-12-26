---
name: microsoft-fluent
description: "Use when designing, building, adapting or reviewing Microsoft-style UI and motion for Microsoft Fluent 2, Fluent Design, Windows 11 / WinUI, Microsoft 365, Teams, File Explorer, Copilot-style assistants, Fluent UI React or WPF. Covers Mica and Acrylic materials, desktop interactions, settings pages, command bars, inspectors, visual briefs, design prompts and screenshot reviews. Exclude generic Windows troubleshooting, Microsoft Graph, sign-in, Office file operations, Copilot installation and unrelated design work unless there is a matching UI request."
---

# Microsoft Fluent

Use the brief, screenshots and target code to define the deliverable. Prioritize the user's actual workflow and choose controls and materials the platform supports. Read only the sections needed for this task. Deliver in the user's language. Keep rule IDs and working notation out of the UI.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the Fluent checks below. Preserve command access and meaningful selection indicators.

## Target surface

Choose the layout from the intended setting, the user's next action, primary input, viewing distance and display scale. An HTML preview of a native interface should preserve its interaction model. A Windows 11 style request can guide visual details while the product owns navigation. Use Windows conventions for desktop windows and Fluent 2 Web for web applications.

For equipment comparison in a console RPG, keep the game's slots. Pin the equipped item while the player cycles candidates with the D-pad. Borrow Fluent's accent bar for the equipped row and a separate focus ring for the candidate. Align signed stat changes. Skip Explorer breadcrumbs, hover actions and the Fluent Workbench sidebar. At TV distance, verify that players can read the tradeoff, open details and return to the same candidate using only the controller.

## 1 · Resolve

`≔` defines, `⇒` specifies a conditional action, `→` marks a sequence or transition, `∧ ∨ ¬` mean AND, OR and NOT, `≡` preserves, `Δ` may change, `∖` excludes, `∩` intersects, `∅` is empty, `×` combines, `@` specifies a layer and `≈` suggests a tunable value. `[M]` marks Microsoft principles or platform guidance, `[W]` highlights web standards and `[D]` marks this skill's recommendations. Treat unmarked examples, assertions and values as [D].

```text
B ≔ task × target × host × evidence
K ≔ explicit locks + untouched behavior/data/permission contracts
Δ ≔ (requested layers ∩ authorized scope) ∖ K
P ≔ one base + optional modifier@named layer
B → Δ,K → P → select relevant rules → deliver → verify Δ ∧ preserve K
```

- task ≔ explain / prompt / spec / build / patch / audit. Reviews are read-only. Implementation requests require actual changes. Motion only ⇒ preserve geometry, data and actions. Inspecting styles gives no additional write access.
- host ≔ WinUI / WPF / Win32 / Electron / Web / embedded / custom. Check actual dependencies, target OS and design assets first. Refer to Windows 11 for windows and system materials and Fluent 2 for cross-platform web apps. In embedded views, follow host navigation and permissions. Explicit user constraints and version requirements take precedence.
- base ≔ host for the product's own interaction model / Settings for system preferences / Explorer for file management / Office for editing / Teams for collaboration / Copilot for assistance / Admin console for diagnostics. When combining styles, assign one owner per layer, e.g. host@layout + Fluent@controls. Leave branding, protocols and server decisions intact by default.
- When information is missing, make only the assumptions needed to proceed. Quantify any real conflict before proposing a feasible solution. Never present sample parameters the user left unspecified as official values. For current facts or APIs, check the relevant official references in sources.

## 2 · Select

Use the table to find level-two headings in `references/<module>.md`. Start with one work scenario and the sections covering its main risks. Go straight to a section when the target is clear. Carry scope, locked items, roles, actual state and untested risks across turns without reloading the whole library.

|Topic|Module|Section IDs|
|---|---|---|
|Direction and hierarchy|[system](references/system.md)|intent · hierarchy · boundaries|
|Window shell|[windows](references/windows.md)|frame · nav · tabs|
|Material fallbacks|[material](references/material.md)|choice · resources · fallback · composite|
|Color and typography|[visual](references/visual.md)|theme · type · geometry · icons|
|Responsive layout|[layout](references/layout.md)|fit · reflow · dpi|
|Commands and input|[command](references/command.md)|priority · keys · menus|
|Settings|[settings](references/settings.md)|groups · inputs · save|
|Files and search|[explorer](references/explorer.md)|files · list · search|
|Documents|[office](references/office.md)|ribbon · editor · review|
|Collaboration|[teams](references/teams.md)|messages · presence · calls|
|AI assistants|[copilot](references/copilot.md)|composer · stream · action|
|Data monitoring|[data](references/data.md)|grid · telemetry · charts|
|Feedback|[feedback](references/feedback.md)|status · overlays · words|
|Motion|[motion](references/motion.md)|flows · timing · runtime|
|Accessibility|[access](references/access.md)|contrast · keyboard · inclusive|
|Framework implementation|[implementation](references/implementation.md)|winui · wpf · react · desktop|
|Review|[audit](references/audit.md)|evidence · matrix · fixes|
|Formal assertions|[contracts](references/contracts.md)|scope · material · events · motion|
|Examples|[samples](references/samples.md)|patch · spec · prompt|
|Primary sources|[sources](references/sources.md)|fluent · windows · dev|

The optional tools use only the Python 3.9+ standard library. Run these commands from the skill root or use absolute script paths. On Windows, you can replace python3 with py -3. If you cannot run scripts, use the table to read the sections directly.
```sh
python3 scripts/guide.py '@title' --max-chars 3200
python3 scripts/guide.py '@copilot' contracts/events --count
python3 scripts/guide.py --list
python3 scripts/layout.py 360 1000 1100 1280 --priority detail
python3 scripts/theme.py check
python3 scripts/theme.py ratio '#0F6CBD' '#FFFFFF'
python3 scripts/theme.py css --out fluent.css
python3 scripts/handbook.py --out Fluent-Workbench.html
```
- Combine presets @start @mica @title @nav @compact @settings @files @search @office @teams @copilot @data @theme @icons @motion @async @a11y @review @web @patch with any module or module/section. The selector removes duplicates and keeps sections whole. Select fewer sections if you exceed the limit. Character counts differ from token counts.
- layout.py evaluates one axis at a time using a desktop shell. Use the same logical units for all inputs. theme.py generates --mf-* variables scoped to .mf from the sample web values in assets/theme.json. Copy the JSON as needed and use --theme to check your own light and dark values. It checks only declared solid-color pairs. assets/Fluent-Workbench.html is an offline reader for the reference modules. Reuse relevant theme values independently of its layout. Run handbook.py only when the user requests a sample or handbook.

## 3 · Execute

1. Object → key state → next step. Clarify how the title, navigation, commands, content and inspector relate. Align content, keep repeated rows on one surface and distinguish windows from overlays. Let interactions and structure identify the style. Avoid inert system buttons, imitation permission prompts and full-screen glass.
2. Consider Mica for persistent windows, Acrylic for lightweight transient overlays and Smoke for modal scrims. Solid fallbacks and contrast themes take precedence over appearance. Disclose web approximations. Keep window drag regions clear of interactive areas.
3. Reuse existing events and validation. intent → pending → confirmed | rejected | unknown. Match each acknowledgment to its entity and attempt. Never invent progress when the outcome is unknown. Preserve selection, focus, scroll position and drafts across command overflow, resizing and theme changes.
4. Where applicable, test the main path, failures, narrow windows, DPI, keyboard use, long labels, light and dark themes, transparency off, contrast themes and zero motion. Normal web text needs at least 4.5:1 contrast. Essential non-text elements usually need 3:1. See access/contrast for exceptions.
5. Deliver in the requested format. Lead reviews with high-impact findings supported by evidence. For implementation, describe the changes, tests run and important limits. Still images cannot establish native material use, performance or keyboard access.
