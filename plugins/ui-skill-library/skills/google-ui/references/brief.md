# Brief · Reusable rules

## grammar · Optional structured input
Accept natural language, tables, existing code or the shorthand below. No template required. Symbols are shared conventions. Preserve variable names and domain terms. Check nearby definitions before interpreting unfamiliar abbreviations.
```text
task   ≔ explain | prompt | spec | build | patch | audit
base   ≔ Search | Workspace | Pixel | Gemini | host
scope  ≔ Δ{target.layer,...} + ≡{mustPreserve,...} + ¬{exclude,...}
env    ≔ surface × viewport × input × locale × scheme × motion
state  ≔ source --event[guard]→ target / effects / fallback
verify ≔ given → action → observable result
```
- Layers include layout/type/color/icon/art/motion/copy/behavior. Δ permits changes without requiring all of them. ≡ covers implicit dependencies. Even font-size edits must preserve hit areas and clipping. Apply exclusions per layer.
- Conflicting requests for the same property ⇒ prioritize newer, more specific user limits while respecting actual constraints. If incompatible, state one concrete conflict and viable choices. Continue unaffected work. Never require internal codes from users.
- Example ≔ patch · host + Pixel@motion · Δ{toggle.motion} ≡{layout,labels,handler,network} ¬{overshoot} · verify reduced→toggle→value+focus stable.
- In plain language, “Change only the switch animation. Keep layout, text, logic and requests. Move smoothly by default, snap to the target with reduced motion and preserve focus.”
- Hand off only decisions, evidence and open questions. Keep symbols, rule numbers, reasoning and internal checklists out of the user interface.

## outputs · Deliverables
- explain ⇒ highlight the defining design relationship, one product example and actionable advice. For sources or current behavior, check official pages, version and platform.
- prompt ⇒ supply a ready-to-use prompt covering product/task, composition, state, type and color roles, exclusions and acceptance. Separate image prompts from engineering constraints. Document behavior that stills cannot verify in interaction notes.
- spec ⇒ page structure → component roles and states → breakpoint fallbacks → events and failures → acceptance. Label values as project settings, standards or recommendations. Leave undecided business parameters open.
- build / patch ⇒ inspect the implementation, establish a minimal working path, then update styles and feedback. Deliver a runnable result. Check preserved behavior and regressions. Report edits, tests and gaps. A requested implementation requires working changes.
- audit ⇒ rank by impact. Give evidence, location, consequence, correction and retest. Keep read-only requests read-only. Stay within styling scope when business, branding or operations plans are outside the brief.

## examples · Mapping requests to work
1. “Give only the folder page a Drive look. Keep the left filter.” ⇒ Workspace@surface + workspace/list. Preserve filter position, fields, sorting and behavior. Use sheet for the list and accent for selection. Keep trailing row actions accessible. Test long names and multiselect after filtering.
2. “Add a Gemini glow only to the input. No purple or blur.” ⇒ host + Gemini@signal. Vary project color brightness along a local edge. Animate only during actual pending work. Without an event source stay static and add no requests.
3. “Make Android settings playful and usable with animations off.” ⇒ Pixel + workspace/settings. Use small radii at group seams. Convey selection by position and semantics. Show results immediately without motion. Restore confirmed values on failure.
4. “Add keyboard support only to search suggestions.” ⇒ Search@suggest. Update the active item relationship between input and popup. Preserve query, network and styles. Prevent duplicate submission after IME selection. Esc closes suggestions first.
5. “Use Google sign-in. Keep the UI as is.” ⇒ identity integration only. Respect the visual lock even if the skill is explicitly invoked.
6. “Review a dark chat screenshot.” ⇒ Gemini + audit/inspect. Report only visible hierarchy, clipping and estimated contrast risks. Flag device input, stop response and screen readers as untested.
7. “Show a set of Google-style image prompts.” ⇒ specify viewport, subject, alignment, text placeholders and required states per image. Omit invisible technical details and conflicting camera directions.
8. “Put the Gemini editor in Workspace. Keep table density.” ⇒ Workspace@layout + Gemini@composer. Emphasize only the entry point. Preserve table reading order, column widths, hit areas and filters.
