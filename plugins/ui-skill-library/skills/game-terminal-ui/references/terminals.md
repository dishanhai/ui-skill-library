# Machine terminals

## Choose a drawing that answers the question

| Player's question | Centre of the screen | Keep beside it | Move to detail first |
| --- | --- | --- | --- |
| What can I make? | Actual input pattern and output slots | Available vs required, substitutions, cost per batch | Recipe history |
| Why did it stop? | The affected branch of the process | First confirmed blocker, relevant quantity, next valid check | Unaffected subsystem logs |
| Where is the missing block? | Cutaway or layer of the structure | Oriented axes, selected position, expected vs found | Materials list |
| What will this setting change? | Live process with the proposed change marked | Current target, draft, unit, limits and Apply if supported | Trend history |
| Which machine needs me? | A compact list ordered by a useful property | Stable identity, state and reason in each row | One machine's detailed diagram |

A small furnace may need two slots and a progress mark. A continuous separator may have branches, recirculation and several tanks. A telescope may need an unobstructed image and an inspection reticle. Remove any empty frame that survives solely because another machine used it.

## Draw the cause before the decoration

1. Trace one real connection from the source through the affected stage to its destination. Draw the branch where it splits. Keep arrows directional. Use a bridge or a gap where unrelated pipes cross. A joint means the paths connect. Label the unit once per unambiguous group.
2. Give vessels a silhouette and controls a touchable face. Use quiet seams between different functions. Reserve brighter contrast for the selected part and the current decision. Leave a recess for the largest expected number and its unit. Never put dynamic digits on moving scenery without a backing.
3. At a fault, repeat a shape or port ID between the diagram and the explanation. Show the host's reason and a reachable next step. A full destination can justify “Inspect outlet B”. It cannot create a remote drain command. If several faults coincide, keep the selected fault stable as new events arrive.
4. For a rotating model, separate orbit from selection using the host's drag threshold. Pick only on a valid release. Anchor leaders to visible parts. Provide a list or layer control for hidden parts. Preserve pose, zoom and selection when returning from detail.
5. Measure the minimum view after subtracting host controls, bound slots, insets and prompt space. Fold ornament, history and secondary labels first. A simplified line diagram can replace the model while retaining port order. If a detail replaces the view, keep the selected part, fault and Back route. Recompute focus, clipping and hit bounds together.

## Example · continuous separation

This fictional machine has two outlets. Its simulated controller explicitly stops the whole tower if either destination fills. A setting can still be edited while blocked. Other machines can isolate one branch or keep running. Read the actual rule before assigning a global state.

```text
‹   Column 01   ›                 ! Stopped at B       Close
                        ┌─── A   Light fraction    0 mB/t
 Feed   0 mB/t ──── [ tower ]
                        └─── B   Residue      8000/8000 mB
                             ! Destination full     Inspect B
 Reflux    Confirmed 2.0        Draft [− 2.2 +]        Apply
```

When the measured destination has space again, clear its full marker. Wait for a running sample before drawing flow. Tuning the ratio alone cannot clear this fault. In a narrow view, retain the two outlets in the same order and offer inspection in place. The [offline study](../examples/column.html) simulates the controls. The example files are in the skill folder on GitHub and outside the MCP document catalog.

## Keep three facts independent

| Fact | May change it | Misleading shortcut |
| --- | --- | --- |
| Measured process and freshness | A sample for this machine and batch, with the host's freshness policy | Treat a stalled command or a looping animation as evidence about the process |
| Confirmed target and local draft | Authoritative setting and player edits, tracked separately | Overwrite a newer edit with an older acknowledgment |
| Outcome of a command | A matching decision or an update that the protocol defines as conclusive | Treat a similar reading, successful send or client timer as confirmation |

**While editing.** Keep the old value visible, preview the draft and show limits from the host. A fresh external edit can invalidate the draft. Show the changed value and require review before overwriting it. Esc cancels an unsent draft. Closing a view does not undo submitted work.

**On submission.** Use one guard for pointer, keyboard, controller and repeat input. Lock conflicting operations on that target immediately. Preserve access to inspection and exit. Use existing target, session, operation and revision identifiers where supported. If replies cannot be correlated, serialize conflicting work and use the host's reconciliation path. Avoid introducing new protocol fields during visual work.

**On return.** Apply a decision to its owning operation. Keep the newest authoritative data. On rejection, retain the attempted value for correction when valid. On timeout, mark the outcome unknown and check status before offering a potentially duplicate action. Keep reporting fresh measurements independently. A successful start permits “start accepted”. Actual production and completion each need evidence.

**Readouts.** Keep stock, capacity, rate and recipe amount separate. A batch progress bar needs a known denominator and matching batch. Use a flow or rate for continuous processing. Reserve zero for a measured zero. Keep exact quantities, sign and units accessible even if abbreviated. Show unknown, stale, paused and blocked with distinct text. Announce meaningful transitions without narrating every tick.

## Replay before delivery

- Block the second outlet. Find the cause with color and animation disabled. Clear it while looking at the other outlet. Verify the selection stays put and the displayed state follows the machine.
- Submit A, switch to B and submit B. Deliver A's decision while B is pending. B's lock, draft and status must survive. Close and reopen A and compare with its source.
- Keep samples flowing while the setting command times out. Then stop samples after a confirmed command. The two conditions should be distinguishable.
- Resize while editing a long translated setting. Operate the smallest layout without a pointer. Check the first and last port, every exit and the focus on return.
