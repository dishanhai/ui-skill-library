# Composition branches

Choose the layout for the activity first. The page grid and type sizes below illustrate reading and workspace layouts. For an overlay, use the host’s safe areas, text scale and input bindings. Check contrast against the scene while it changes.

```text
read_only_if_relevant(target)
units := CSS px at 1×; translate by optical size on native hosts
grid := (viewport_rem, columns, gutter_px, example)
  ≥64     12   24   intro:7 + art:5 → next chapter:4 + 8
  [44,64)  8   20   title:4 + art:4 → stack if reading order breaks
  <44      4   16   title → task → supporting art; margin notes follow anchor
rhythm_px := 4 × {2:label, 4:group, 8:paragraph, 16..28:section}
align blocks to rhythm; keep exact role line-height from SKILL.md
type_px := {display:38..100, h1:36..68, h2:26..44, body:16..19, ui:15..17, note:13..15}
size := fluid with accessible bounds; do not treat these values as clipping limits
font := approved host fonts → available local alternatives → generic family
serif := literary Latin + Song/Ming CJK; sans := humanist Latin + readable CJK
proof := compare actual rendered edges of quote marks, round letters, Han glyphs,
         digit columns and adjacent icons; correct only the element that drifts
avoid := forced tracking, orphan punctuation, one-glyph final lines, synthetic italics
```

## Page selection

```text
match dominant_task:
  track(during_play):
    keep current objective + progress visible at a glance without taking input focus
    place a contextual action clear of aim, threat cues and other HUD elements
    show the bound control label and check accept, dismiss and a late acknowledgment
  read(article | study):
    title + abstract + verified attribution → single measure → supporting figures
    wide → notes align to cited paragraph; narrow → inline notes or linked endnotes
    use pauses at topic changes; avoid duplicate narration of pull quotes
  retrieve(index | search):
    header → query + applied filters → shared row grid(date, title, kind)
    one primary link per item; narrow → metadata below title
    zero_results → preserve query; show clear_filters iff applied_filters ≠ ∅
    error → retain query + safe retry if supported; accept response iff query_id = latest_query_id
  act(tool | settings | chat):
    input + relevant data + principal action in first viewport
    section heads + aligned controls + short adjacent help; narrow → label above field
    data → keep headers + tabular digits + meaningful boundaries; local scroll if needed
    chat → identify speaker by text and space; typeset long answers as articles
    high_frequency ⇒ omit large masthead, decorative art and repeated entrance motion
  explain(product):
    specific benefit → visible use case → one primary verb → evidence or working example
    secondary actions → text links; missing evidence → omit unsupported claims
```

## Ink assets

```text
spot example := "A road opens in the pages of a book."
shared_edge(book_spine, valley) → ink outline + sparse hatch + clay sun or crescent + open path
inspect at 160px; remove marks that merge; point gaze back toward text
icons.svg := 48×48 symbol space; currentColor; 2-unit nominal stroke
id → intent:
  book:read       pencil:edit       lens:find       bookmark:save
  compass:explore layers:layers     letter:contact  seedling:growth
  bulb:idea       hourglass:wait    key:access      feather:write
size ≤ 24px → inspect counters, simplify hatching or raise stroke slightly
specimen(24px) → add 0.45 source units once; regenerate from master per resize
avoid ambiguous metaphors; pair with visible label or accessible name
inline sprite once; prefix ids + references together if symbols collide
example := <svg aria-hidden="true" width="24" height="24"><use href="#lens"/></svg>
file:// → inline symbols to avoid external sprite restrictions
master update → synchronize inline sprite in index.html and verify exported files
```

## State and motion

```text
link → visible cue; press → immediate value/line change; focus → offset outline
touch_target ≈ 44×44 or larger, independent of icon dimensions
toggle → native control or named button + programmatic state + noncolor cue
disclosure → focus remains on trigger; content follows in reading order
dialog → cancel + restore focus; consequential actions → explain effect before confirmation
pending → block duplicate submission; retain layout and input
failure → specific explanation + available recovery per §17; success → update in place after confirmation
announce only meaningful changes
motion := tonal switch 150..250ms | short underline 400..800ms once; no scroll takeover or delay
animated ink icons and explicit loops → see organic-motion.md for gesture-specific timing
if pending → use named status + optional ink gesture; stop on every exit path
long wait → settle decorative motion, retain static status, allow cancel when supported
theme change → preserve layout, scroll anchor, selections, input, open disclosures
prefer one opaque surface; use 1px low-contrast separators only for redundant grouping
critical control edge → ≥3:1; check each state on its actual background
code → legible mono, no ligatures if ambiguous; preserve indentation, wrap long tokens
stroke := pathLength=1 + dasharray=1 + dashoffset(1→0); base frame fully visible
repeat → restart from clean geometry; reduce → no tween; no animation-dependent state
```

## Acceptance

```text
for each relevant(viewport, locale, state, input):
  verify primary task + failure + return path
  stress := long token | fallback face | missing art | 200% text | mixed punctuation
  assert reachable_controls ∧ visible_labels ∧ readable_notes ∧ correct_source_order
  assert no_unintended_page_scroll_x ∧ no_overlay_hides_action
  verify contrast after compositing; hairlines decorative only
  compare requested vs computed type roles, including weight substitutes
  mark untested cases explicitly
```
