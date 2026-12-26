# Interpreting briefs, mapping patterns, and delivering results

## resolve

> Task × object × host × evidence → Δ and ≡. Use Product for workspaces, Brand for marketing, and Desktop only when matching GitHub Desktop.

Minimum brief ≔ who × object in use × current state × intended action × visible evidence of success. Look first in the current UI, requirements, and supplied inputs. Ask only if an unknown affects delivery, interaction, or compatibility and cannot be reasonably inferred.

```text
mode  ≔ prompt / spec / build / patch / audit / explain
host  ≔ web / desktop / mobile / game / canvas / other
layer ≔ shell + content + controls + theme + motion + copy + data
Δ     ≔ requested layers ∩ authorized layers
≡     ≔ locks + existing contracts outside Δ
rule  ≔ condition ⇒ action → observable result
check ≔ fixture × trigger × expected × observed × gap
```

- “Like GitHub” for a frequently used workspace ⇒ Product UI. Explicit marketing site or brand hero ⇒ Brand. Explicit GitHub desktop client ⇒ Desktop. A mention of source hosting, a GitHub icon on a page, or an Actions configuration fix alone has no visual scope.
- “Match the screenshot” ⇒ preserve visible order, spacing, relative sizes, cropping, and hues. Use a prototype, recording, or implementation to establish interactions. Without an image, design in the style and avoid claiming pixel accuracy.
- “Redo everything” ⇒ rearrange authorized layers as requested and preserve business contracts. “Make it closer” ⇒ address the largest structural difference before color. Color only ⇒ mark other differences out of scope. Reuse existing components where they can express the design.
- Honor the requested page count and deliverable type first. For small tasks, make routine judgments internally and omit the full table. Formal specs should state material assumptions, tradeoffs, and verified scope.

## map

> Host object → decision criteria → GitHub pattern → existing action. ≡ business behavior and brand, ¬ extra repository features.

Mapping ≔ original object → information needed to decide → corresponding GitHub interaction → action the host supports. Borrow only the layer needed.

|Host scenario|Borrowed structure|Host must supply|
|---|---|---|
|Mod updates|Issues query, grouped list, bulk action bar|Current and target versions, dependency conflicts, update acknowledgments|
|Build monitor|Actions runs, steps, deep links to logs|Job IDs, actual dependencies, times, permission to rerun|
|Document comparison|PR file tree, line diffs, pending comments|Both versions, source anchors, scope of changes that can be accepted|
|Device configuration|Settings groups and danger zone|Online status, when changes take effect, recovery method|
|Team inbox|Notification reasons, unread status, snoozing|Who has access and what read and done each mean|
|Asset library|Repository paths, file table, release assets|Asset types, version compatibility, preview and download support|
|Shared task board|Projects views and columns|Field represented by each column, column edit permissions, concurrent write rules|

Mixed structures ⇒ choose one source per layer. “Existing editor + GitHub review” ≔ editor ≡ fonts, shortcuts, selection. Limit Δ to the diff sidebar and comments. For in-game UI, start with `@game` even in a browser prototype. A companion website about the same game uses `@web`. Avoid importing website headers, branding, Star, Fork, or invented counts by default.

## output

> Match the deliverable. Prompts constrain a frame, specs define states and boundaries, implementation delivers working changes and tests, and reviews supply evidence.

- Prompt ⇒ one copy-ready paragraph. Order ≔ aspect ratio and host → actual goal → layout and reading order → key visual measurements → one concrete dataset and state → items to preserve. Describe one moment per static image. Across frames, identify constants and changes. Specify interaction separately and keep mutually exclusive states out of the same frame.
- Design spec ⇒ short paragraphs or tables covering regions, starting dimensions, variables, interaction states, and acceptance checks. Highlight the main path and narrow-screen changes. For comparisons, give two options using the same data and explain the choice. For multiple screens, establish shared rules first, then describe differences per screen.
- Implementation or fix ⇒ locate the existing entry point and control owner, reuse authoritative sources, and deliver the requested working change. For local demos without a backend, label simulated behavior and explain how to reset. Report changes, tested inputs, and gaps after testing.
- Screenshot review ⇒ lead with the conclusion, then give visible location, impact, proposed adjustment, and acceptance check for each finding. A still frame cannot establish keyboard behavior, performance, server behavior, or the accessibility tree. Keep read-only requests free of edits.
- Explain a standard ⇒ distinguish official principles, version-specific values, and current product recommendations. Cite original sources. Omit retrieval traces, full notation keys, and internal checklists for general audiences.

## examples

> Same list × different goals ⇒ image prompts define a frame, frontend rules define layout and behavior, and reviews identify risks. CI maintenance alone stays outside UI scope.

**Three levels of detail for one goal**

Input “Style the plugin list like GitHub Issues. Keep the existing sidebar and support bulk updates.” Select `issues/list + issues/selection + feedback/batch`. Δ ≔ rows, header, bulk action bar. ≡ ≔ sidebar, commands, version data. Layout ≔ checkbox + status + title and version + outcome. Test ≔ freeze selection → add a matching item → partial failure → retry failures only.

- Image prompt excerpt. “Light desktop plugin manager with the existing directory on the left. At the top of the main column, show a filter field, ‘12 updates available,’ and one green ‘Update 3 selected’ button. Separate white rows with 1px gray lines. The first row shows ‘Structure preview’ in semibold over monospaced 2.8.1 → 2.9.0. The third shows a red cross and ‘Incompatible dependency version.’ Align checkboxes, names, and outcomes in their own columns.”
- Narrow-screen frontend rule. “At 320px, keep access to the original navigation. Give the query a full row, place the tri-state selector and selected count together, and move versions and results below titles. Reserve content space equal to the bottom action bar's height. Restore filters and focus on return.”
- Review finding. “After filtering, ‘Update all’ leaves the scope unclear. It could cover this page or every result. Use ‘Update 3 selected’ and list the targets. Verify that paging, changing filters, and receiving new results never expand the execution set.”

“Just fix the GitHub Action cache key” ⇒ route to the CI workflow. Even if the repository shares this skill's name, this task needs no UI deliverable.
