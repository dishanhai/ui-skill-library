# Device settings and diagnostics

The [MyASUS examples](sources.md) show the visual hierarchy and diagnostic entry points. The following interaction and recovery patterns are recommendations for the target product. Confirm available features against the connected model, driver and permissions.

## Frame the task

Keep model, connection state and the last confirmed reading together. Use a pale neutral field, flat white groups and small outline icons with text. Group related preferences by purpose. A short underline can distinguish the current section. A blue outline and tint can mark a selected mode, paired with a checked control. Give keyboard focus a separate outer ring.

On a desktop, preserve window commands and use the existing navigation. In a narrow window, let mode choices stack and section titles wrap. Preserve the active section, draft and focus when the layout changes. A Windows handheld launcher can use desktop navigation with gamepad focus. Inside a game's pause menu, preserve the game's return stack and active bindings. On an embedded panel, keep physical controls reachable.

## Choose the control

| Intent | Control | Feedback |
| --- | --- | --- |
| Enable battery care immediately | Labeled switch with a short explanation of its effect | Show the requested state while pending and identify the last confirmed value. |
| Choose one fan profile | One radio group with a concise tradeoff per option | Keep selection legible without color. Arrow keys move within the group. Respect the host's save model. |
| Edit several settings together | Draft fields plus Apply and Cancel | Cancel restores confirmed values. Show unsaved changes before leaving. |
| Investigate a problem | Start a check with a named scope | Keep progress, interruption and results with the device that ran the check. |

An unavailable feature needs a reason if users expect it. Distinguish unsupported hardware from a temporary disconnect. A missing sensor has no numeric reading. Preserve the last sample with its time if it still helps.

## Diagnose at the user's level

- **Unclear cause.** Offer a one-click scan with a brief scope and any prerequisites.
- **Known component.** Let the user choose several checks, then start once.
- **Known symptom.** Start from “系统运行缓慢” and explain which checks it includes. A symptom alone cannot establish a failed component.

Show the current step and an honest progress indicator. Offer cancellation when supported. On completion, distinguish passed, failed, skipped and interrupted items. A clean result covers only the completed checks. Pair each finding with the affected component, evidence and next action. Keep previous runs timestamped. A proposed remedy requires its own user action.

## Review case

**Reported issue.** A user enables battery care for device A, switches to B and sees a green success banner there. A screenshot can establish which device and banner are visible. Check the request and reply sequence before attributing the cause.

**Repair and retest.** Scope pending work to device, setting and request. Update the confirmed value only on matching completion or authoritative refresh. Keep B unchanged when A replies late. On rejection, show the reason and allow correction. On timeout, reconcile with the device before resubmitting. Repeat across a disconnect and after cancellation. Verify keyboard focus, spoken result and high-contrast selection.

In an offline study, try canceling a diagnostic run and starting another. An earlier run must never overwrite the new result. Treat simulated outcomes as evidence about the interface only.
