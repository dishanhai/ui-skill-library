---
name: ui-typography
description: >-
  Choose, pair, implement or audit interface fonts, type scales, CJK and Latin text, baselines,
  numeric alignment and font fallback. 用于字体选择与搭配、字号层级、中文和中英混排、字重失效、
  文字不齐、数字跳动、缺字及加载后换行。For standalone lettering, logo artwork or layout alone,
  use the relevant specialist.
---

# UI Typography

## Target surface

Start with the line the user must recognize, the likely misread and the action it affects. Preserve the host's type system and requested visual direction. Distinguish sustained reading, identifying a brand, operating a control and comparing live values. A web mockup can suggest hierarchy. Validate native text with the actual renderer, language, viewing distance and scale.

Compare like roles in the same state, locale, density and breakpoint. Separate the requested family from the face that drew each script. A screenshot can reveal clipping but cannot identify a font file. Keep reviews read-only. For a fix, reproduce the failure, trace the shared style or font provider, then replay the same case.

## Choose the check

Use the matching sections of [type checks](references/checks.md). A problem can cross two sections. Keep unrelated layers intact.

| Symptom or decision | Focus |
| --- | --- |
| Generic look, inappropriate type, gratuitous pairing | `choose` |
| Everything shouts, nearby controls drift, bold has no effect | `hierarchy` |
| Chinese looks heavy next to Latin, regional forms, punctuation | `mixed-script` |
| Values, units, icons or field labels sit at different heights | `alignment` |
| Counters jump, decimal points wander, codes are misread | `numbers` |
| Missing glyphs, inconsistent devices, text reflows after a swap | `loading` |

For a new direction, use the [same-copy comparisons](references/cases.md). When a system exists, test the smallest change first. Record only relevant roles with their family or provider, fallback, size and unit, leading, available weight, spacing, alignment and scaling behavior. Resolve a drift at the shared owner. Explain intentional exceptions.

For a broader interface review, apply the [shared eight-step audit](../vibe-ui-ux/references/audit.md) once if installed. This skill works alone for type. With MCP, use `get_ui_brief` with the actual `surface` and an optional `typography` list such as `["mixed-script","numbers"]` alongside the existing style. If discovery lacks the field, read this guide locally. For the full checks use `read_ui_guide` with `{"skill":"ui-typography","guide":"checks"}`.

## Verify and hand off

Follow [verification](references/verification.md) for rendered fonts, mixed-language specimens, scaling, focus and failure cases. For authorized web inspection, the optional [local probe](scripts/inspect-type.js) flags possible problems without exporting text. Try the [offline specimen](assets/specimen.html) to isolate a title, changing digits or a baseline. The browser, installed fonts and rendering settings affect the result. Neither local file runs through MCP.

Report the affected line, task impact, evidence, proposed or applied change and retest. Separate observed failures from preferences and unverified hosts. Read [sources and measurement limits](references/sources.md) when a decision depends on research or a numeric claim.
