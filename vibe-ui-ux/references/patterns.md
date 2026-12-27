# When a generated screen feels generic

Start with the **first costly decision**. Name the user, object, actual input, frequency and the failure that would waste work or cause harm. Pick the [task](tasks.md) for that decision. Keep working controls, explicit styling constraints and the user's own language. For a local fix, use just the relevant row below.

## Give each element a reason to stay

Try covering a suspect element. Which decision, action, orientation cue, recovery step, accessibility need or intended brand experience becomes worse? Compare against the current user role and state. Choose **keep, combine, move, defer or remove**. Verify the effect at the smallest supported size.

| Symptom | Test and alternative | Protect |
| --- | --- | --- |
| A tool opens with a slogan, tiles and three feature cards | Trace the first real action. Move its object, blocker and remedy together. Let spacing and aligned edges group related facts before adding a panel. | A campaign's promise and a reader's deliberate pauses |
| Every item repeats its category, icon and instructions | Move shared context to a persistent heading. Keep differences adjacent to identifiers. Try two items with the same name. | Independent row actions, units, persistent labels, risk text and a useful error summary |
| A chart fills a gap | Identify the source, units, period and decision that would change. Show an exception list for intervention, a trend for investigating recurrence. | Unknown, missing and zero are different. Keep one-point series visible. |
| Everything shouts, or the whole surface is faint | Squint, then remove hue. Compare what stands out with the task. Set emphasis by position, grouping, size and contrast. Add a word or shape to a color cue. | Focus, selection, warning semantics and readable secondary text |
| Large margins displace a common action | Measure what the person must scroll past. Trim ornamental space, keep related gaps smaller than section gaps. Try sustained reading and repeated operation separately. | Touch targets, reading width, alignment, breathing room and focus rings |
| Many equal buttons or nested dialogs | Place frequent commands beside targets. Defer rare options in a named menu. Use an inline disclosure or inspector when people need the context. | Consequences, confirmation for significant effects, cancel, return and undo where supported |
| The same request produces a new palette each time | Pick a concrete reference. Name one feature to transfer and one to leave behind. Reuse existing components and tokens. Change the composition only where the task differs. | Brand cues, meaningful ornament, host navigation and input conventions |
| Sibling screens drift apart | Compare equivalent controls and states in the same theme. Trace the shared component and its consumers before adding a variant. | Different workflows can require different arrangements. Keep one implementation per behavior. |

Do not diagnose authorship from a font, gradient, palette or component. For Chinese copy, try full names with punctuation, long Latin identifiers, mixed units and enlarged text. Avoid stranded closing punctuation and make clipped identifiers available without hover.

## Change the structure before judging the skin

For a substantial undecided redesign, sketch alternatives with **identical records, actions, labels, viewport and visual treatment**. Change what stays visible together, how people navigate or where the command lives. Name the tradeoff, error risk and how to retest each. Recoloring or changing corner radii leaves the structure unchanged. Keep the chosen structure for a style-only request.

**Example · imports.** A daily operator needs to resolve 30 results. Of these, 27 completed, two have invalid formats and one lost its reply. A 90% ring and “Manage your imports” leave the user searching. A useful heading is “2 files need corrections · 1 result unconfirmed”. Keep “27 imported” available and show the affected names and specific next steps. Repeated access to each file can be essential. An icon without a file-specific accessible name loses information.

| Structure | Cost and risk | Retest |
| --- | --- | --- |
| Exception rows with inline remedies | Read and correct in place. More columns compete at large type. | Keep the identifier with its remedy when rows wrap. Check keyboard order and access to all 30. |
| List with selected preview and inspector | Good for source inspection. Switching creates a wrong-target risk. | Change selection during a slow response. Narrow screens need a route back to the same file. |
| Queues by remedy | Good for many identical fixes. Bulk actions can overreach. | Keep unknown outcomes outside retry. Count affected files by permission and verify the original successes remain untouched. |

Choose rows when spotting exceptions dominates. If identification depends on the artwork, test previews. If people correct hundreds of independent errors by rule, test grouped work. Never offer a new upload based solely on timeout. Reconcile first or use a documented safe retry. The [offline example](../assets/imports.html) uses simulated outcomes.

**Transfer to a machine.** Keep the selected machine, real slots, live readings, unit and blocker together. Compare actual rates against each machine's target. A player operating one machine may need its diagram more than a fleet table. A history graph earns space when a recurring intake drop changes the next decision. Preserve controller focus, tooltips and the return path at maximum GUI scale.

## Evidence behind these checks

The examples and tests above are design recommendations. Samples do not establish the quality of an individual product.

- [Design Theater, §§ Methodology and Results](https://arxiv.org/pdf/2607.22928) scores discrepancies between stated decisions and implementations. Verify the promised action against a running interface.
- [Enabling Creative Exploration, §4](https://arxiv.org/pdf/2609.15078) reports visual variation alongside similar document structures. Inspect the user's route separately.
- [USWDS cards](https://designsystem.digital.gov/components/card/) and [GOV.UK tables](https://design-system.service.gov.uk/components/table/) distinguish independent summaries from comparisons. [GOV.UK errors](https://design-system.service.gov.uk/components/error-message/) shows why repeating a useful error can help navigation.
- [Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) covers scale, grouping and contrast. [Chinese layout requirements](https://www.w3.org/TR/clreq/) covers line breaks and punctuation.
