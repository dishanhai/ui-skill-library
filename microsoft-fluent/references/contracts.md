# Contracts · Standalone conditional assertions

## scope · Design boundaries
Public pseudocode. ≔ defines, ≡ preserves observable behavior, ⇒ requires when true, ⇏ does not imply, ⇔ holds in both directions, ∧ AND, ∨ OR, ¬ NOT, ∀ for all, ∃ there exists, ∈ belongs to, ∖ set difference, ∩ intersection, ∪ union, ⊆ subset, ∅ empty set, |S| cardinality, ≻ takes precedence over, Δ permitted changes, K locked items, @ target layer. Select only assertions relevant to the task.
```text
01  write ⊆ Δ ∖ K
02  dependencies(write) ⊆ read
03  ∀ x ∈ K ⇒ observeAfter(x) ≡ observeBefore(x)
04  auditOnly ⇒ write = ∅
05  ∀ layer ∈ Δ ⇒ |owner(layer)| = 1
06  explicitConstraint ≻ productPattern ≻ prototypeDefault
07  unsupported(capability) ⇒ documentedFallback ∧ discloseGap
08  unknown(source) ⇒ ¬assertOfficial(value)
09  visualOnly ⇒ preserve(routes, handler, protocol, permission, persistence)
10  claim(verified) ⇒ ∃ evidence(surface, input, observation)
11  screenshotOnly ⇒ unknown(frameTime, systemMaterial, keyboard, network)
12  conflict(Δ,K) ⇒ isolate(conflict) ∧ continue(independentWork)
```
For example, if only menu motion may change, inspect event bindings and overlay logic but leave business functions untouched. When the requested hierarchy cannot fit the physical space, report a measurable shortfall that others can verify.

## material · Materials and layout
```text
13  nativeMica ⇒ supportedHost ∧ supportedOS ∧ backdropLayer
14  webBlur ⇏ nativeMica
15  persistentText ⇒ stableReadableSurface
16  lightDismiss ∧ transparencyAllowed ⇒ acrylicCandidate
17  forcedColors ⇒ systemRoles ∧ visibleOutline
18  ¬transparencyAllowed ⇒ opaqueFallback
19  modal ⇒ backgroundInert ∧ focusContained ∧ exitAvailable
20  smoke ⇏ modalSemantics
21  dragRegion ∩ interactiveRegion = ∅
22  reservedCaptionArea ∩ appControls = ∅
23  drawnBounds ≡ hitBoundsMappedToSameSpace   [for the intended target, excluding padding]
24  sum(panes) + gaps + margins ≤ availableWidth
25  ¬fits ⇒ reflow ∨ switchProjection
26  compact → wide → compact ⇒ same(object, selection, draft, anchor)
27  required(action) ⇒ ∃ path(inputMode, action)
28  stateMeaning ⇒ cues ∖ {hue, motion} ≠ ∅
29  contrastMin(allActualAdjacentPairs) ≥ applicableThreshold
30  textScaleChanged ∨ dpiChanged ⇒ remeasure → reflow → verifyHit
```
Rule 23 checks coordinate mapping consistency. A visible icon can be smaller than its hit target. Apply color thresholds only to eligible text and control pairs. Choose materials for transient surfaces within platform capabilities.

## events · Authoritative state and race conditions
```text
31  operation ≔ entity × action × revision × attempt
32  apply(e) ⇒ belongs(e,operation) ∧ live(operation) ∧ expected(e,state)
33  confirmed ⇒ authoritativeSuccess(operation)
34  timeout ∧ ¬terminal ⇒ unknown ∨ interrupted
35  cancelRequested ⇏ cancelled
36  ack(r) ∧ r < latestRevision ⇒ ¬markSaved(latestRevision)
37  retry ⇒ newAttempt ∧ preserve(userDraft)
38  removed(entity) ∧ latePayload ⇒ ¬resurrect
39  snapshot ⇒ replace     delta ∧ fresh ⇒ append
40  noReliableSequence ⇒ ¬deduplicateByText
41  progressShownAsRatio ⇒ known(done,total,unit,stage) ∧ total > 0
42  queued ∧ onlyHeadKnown ⇒ display(head, countIfKnown)
43  filterChanged ⇒ hiddenSelected = ∅ ∨ explicitScope
44  batchTarget ≡ confirmedSelectionSnapshot
45  partialFailure ⇒ retrySet ⊆ failedSet
46  visibleUndo ⇒ supported ∧ timeValid ∧ correctTarget
47  composing ∨ repeatSubmit ∨ duplicateAttempt ⇒ ¬send
48  modelSuggestion ⇏ externalActionCompleted
```
Use keys from the existing product. When a matching field is absent, prefer the local request instance and its lifecycle. Avoid requiring a new protocol solely for a UI redesign. Revalidate changes to batch targets so old confirmations never apply to new objects.

## motion · Motion and nonvisual paths
```text
49  duration = 0 ∨ reduced ⇒ settle(target) ∧ preserve(meaning)
50  animationDisabled ⇒ businessResult ≡ animationEnabledResult
51  reverse(midFlight) ⇒ startAt(currentVisualState)
52  stateEvent ⇒ semanticUpdateIndependentOf(animationEnd)
53  unmount ⇒ invalidate(staleCallbacks) ∧ release(resources)
54  hidden ⇒ pause(nonessentialLoops)
55  follow ≔ nearEndBeforeUpdate ∧ ¬readingHistory ∧ ¬selectingText
56  ¬follow ∧ incomingDelta ⇒ preserve(readingAnchor)
57  focusRemoved ⇒ focus(logicalSurvivor)
58  dismiss(topLayer) ⇒ restore(validOwner) ∧ preserve(remainingLayers)
59  dragRequired ⇒ provideNonDragPathUnlessEssential
60  output ≔ requestedArtifact + actualChecks + materialLimitations
```
A structured review record can look like {"rule":36,"given":"r1 pending, r2 dirty","event":"ack(r1)","expect":"r2 stays dirty","observed":null,"status":"untested"}. Use natural language for users and keep assertion numbers out of the interface.
