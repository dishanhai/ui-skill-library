# Verification and tools

For a UI/UX review, use this evidence matrix with [the eight-step audit](audit.md). Record what ran separately from what a proposed fix still needs.

## Risk → action → evidence

Reproduce with the same version, target, data and window. Change only the candidate build for retest. Simulate faults in isolation to avoid real charges, messages or data damage. Distinguish static inference, simulation and on-device results.

| Risk | Minimum check |
|---|---|
| Controls and Back | Select → execute → inspect → open and close overlay → return. Check exclusivity, commit point, focus path and scroll restoration |
| Duplicate execution | With slow replies, double-click, mix keyboard and touch, then hold a key across a reply. Count inputs, commands and actual writes separately. Check final state. Multiple requests alone do not prove multiple writes |
| Failure or race | Inject rejection, timeout, late reply after switching objects and edits during save. Check recovery, current object and newer draft |
| Obstruction | Test minimum, typical and wide windows, both sides of breakpoints, short height, long text and enlarged type. Compare same-state screenshots, geometry and real hits |
| Motion jump | Reverse midway → close → reopen quickly. Repeat with reduced motion. Inspect consecutive frames and test focus and scrim behavior |
| Performance | Repeat on the same device with equivalent load and sampling windows. Compare frame times. Without traces, report observable symptoms only |

Lead with confirmed blockers, wrong results and data risks, then errors, reachability and timing. List suspected risks separately with missing evidence. Claim a time to task completion only after observing users.

## Compare the same task

Write the end condition first. Give the person a realistic goal without naming the control to use. Keep data, access, state, device, theme, input and window matched between alternatives. Counterbalance order or rotate equivalent records to reduce practice effects. Log the number of attempts, correct completions, wrong targets, repeat writes, backtracks and time to a correct result. Keep failures and timeouts in the denominator and report them separately from successful times. Ask what remained unclear. Fewer presses can hide extra search or a missing safety check.

Use three distinct kinds of evidence. A render shows placement and legibility. Replaying a route shows what that build did, including focus and side effects. Observing representative users establishes what they found and how long they took. Record missing evidence explicitly. See [task scenarios](https://www.nngroup.com/articles/task-scenarios-usability-testing/) and [usability metrics](https://www.nngroup.com/articles/usability-metrics/).

In the [offline import comparison](../assets/imports.html), try “Finish the batch without resending a file that was already accepted.” Open each layout on a reset batch. Start with 27 completed, two rejected and one unconfirmed. Resolve the missing reply without writing, replace the two rejected samples once each, then inspect all 30. Try switching layout mid-task and check the focused control after an item leaves the queue. Use the local counts to check simulated writes, never as evidence of backend behavior or user speed.

## Web checks

Check ordinary text at 4.5 to 1 and large text at 3 to 1, including secondary labels. Check visible keyboard focus and 200% text resizing. Try vertical content at 320 CSS px without losing information or requiring two-dimensional scrolling. Assess essential two-dimensional areas such as a data table separately. Inspect small targets against the 24 × 24 CSS px rule and its spacing, inline, equivalent, user-agent and essential exceptions. These are selected [WCAG 2.2](https://www.w3.org/TR/WCAG22/) checks. A script alone cannot establish compliance.

[inspect-ui.js](../scripts/inspect-ui.js) is a read-only browser expression with no Node CLI. Evaluate it on an authorized local page after layout settles, with an overlay open and after an error. Use DevTools or an existing Playwright `page` and absolute `skillRoot`.

```js
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
const src = await readFile(join(skillRoot, 'scripts', 'inspect-ui.js'), 'utf8')
const { counts, hints, omitted } = await page.evaluate(src)
console.log(counts, hints, omitted)
```

- `check-name` / `hidden-focus` ⇒ inspect the accessibility tree and keyboard order.
- `document-overflow-x` / `check-clipping` / `check-clipping-y` ⇒ distinguish page overflow, local scrolling and intentional truncation. Check both the label and the last line of an error.
- `check-small-target` ⇒ inspect the real hit area, adjacent targets and exceptions. `inViewport` counts control boxes fully inside, partly inside or outside the current viewport. Check the actual task and scroll owner before treating a below-fold control as a problem.
- `check-occlusion` ⇒ only in-viewport centers are sampled. Dismiss the overlay and click again.
- `duplicate-id` / `nested-control` ⇒ check label associations, event bubbling and keyboard behavior.

Scope is the current light DOM, excluding iframe contents, shadow trees and canvas internals. `xywh` uses CSS pixels. Details stop at 100, with the rest counted in `omitted`. Verify hints manually even when counts are empty. Redact before sharing.

## Offline lab

Open [Orbital Collector](../assets/interaction-lab.html). Keep the simulation out of production.

- Improved ⇒ choose Boost → 0 requests. Start → rejection, 1 request, still Idle. Choose Standard and start → 2 requests, Running after confirmation.
- Counterexample ⇒ keep Standard checked, add Boost → start → premature success → rejection. Even here `counts` may be empty. Compare selected values, command count and reply order.
