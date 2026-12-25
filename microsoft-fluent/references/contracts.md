# Contracts · 可抽取的条件断言

## scope · 设计边界
公开伪代码。≔ 定义，≡ 可观察行为保持，⇒ 成立则要求，⇏ 不能推出，⇔ 双向，∧ 与，∨ 或，¬ 非，∀ 任意，∃ 存在，∈ 属于，∖ 差集，∩ 交集，∪ 并集，⊆ 子集，∅ 空，|S| 数量，≻ 优先于，Δ 允许修改，K 锁定，@ 作用层。只选择与当前任务有关的断言。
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
例如仅允许改变菜单动效时可读事件绑定与弹层逻辑，不能改业务函数。用户要求的层级与现有物理空间不可同时满足时给出可复核的尺寸差额。

## material · 材质与布局断言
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
第 23 条检查坐标映射一致，视觉图标允许小于命中区。颜色阈值只对适用的文本和控件对判断。临时面的材质选择需服从平台能力。

## events · 真值与竞态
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
键由现有产品提供。同一字段不存在时优先局部请求实例和生命周期，不能为界面改造凭空要求新协议。批量目标变化时重新验证，避免旧确认对新对象生效。

## motion · 运动与非视觉路径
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
结构化评审示例 {"rule":36,"given":"r1 pending, r2 dirty","event":"ack(r1)","expect":"r2 stays dirty","observed":null,"status":"untested"}。面向用户时还原自然语言，不将条件编号印在界面上。
