---
name: ore-ui
description: >
  Use when designing, implementing, refactoring or reviewing Minecraft Ore UI,
  Bedrock-style menus, or pixel game interfaces explicitly seeking tactile,
  block-based controls and game-native navigation. Includes world selection,
  settings, inventories and machine terminals in that visual language.
  Also use for MC Pixel Art checks on inventory items and slot icons, including
  icon families and short frame sequences. 用于背包槽位的像素物品、系列变体与动画检查。
  Exclude generic websites, glass UI,
  unrelated Minecraft logic and standalone block, entity or world textures.
---

# Ore UI

Start from a player action. Make it possible to tell what will move, what is selected, and what the game has actually accepted, even without color or sound.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the Ore checklist. Preserve tactile cues that distinguish actionable faces from readouts.

## Target surface

Identify the final screen, its inputs and the smallest supported GUI scale. Use Classic Ore for an unspecified Ore theme. Pressing a raised button lowers its face while the hit area and focus ring stay fixed. Releasing outside cancels the action. On a HUD, keep the reticle and movement controls clear. In a menu, restore focus to the control that opened a dialog.

For MC Pixel Art in a slot, use the [item icon checks](references/pixel-art.md) and the offline [pixel study](assets/pixel-art.html). Keep the host theme and palette for icon-only work. For a navigation symbol, start with [iconography](references/iconography.md).

For an inventory or machine terminal, keep native slot bounds, stack counts and transfer rules. Preview a drop, allow cancellation and wait for the matching server reply before changing confirmed quantities. Test edge hits and Back at each GUI scale. An HTML study can demonstrate these states. Verify input routing in the target client separately.

## Scope

Follow the user's brief, host conventions and authorization. Keep review and planning read-only. For design-only work, specify behaviors and tests without claiming to have run them. For implementation, preserve the renderer, input bindings, data model, localization, persistence, existing features, game rules, permissions and server authority. Other skills can own platform integration, accessibility or art production. Apply one visual system per surface. Resolve a genuine conflict in the brief before reskinning unrelated areas.

Use [sources](references/sources.md) to separate published facts, screen observations and proposed parameters. A screenshot alone establishes neither timing nor hit areas. Do not infer official constants or copy proprietary game art, logos or fonts.

## Execute in order

Read the linked sections needed for the current surface. Adapt an existing component before creating one.

1. Identify the player, task, environment, input modes and observable success condition.
2. Trace the entry point, UI owner, state consumers and scale transforms. Choose the matching [implementation path](references/implementation.md).
3. Inventory actions, failures, shortcuts, saved state and return paths. For slots, network actions or machines, preserve [game contracts](references/game-ui.md).
4. Organize a primary task, its evidence and secondary actions with [design principles](references/design-philosophy.md) and [page patterns](references/layout-system.md).
5. Choose [components](references/components.md) by behavior. Separate immediate toggles from staged choices and dangerous confirmations.
6. Budget [responsive layouts](references/responsive-design.md) at the smallest usable scale. Reflow before shrinking. Keep focus, clipping and input bounds aligned.
7. Default to Classic Ore. Apply [geometry and depth](references/visual-language.md), [color pairs](references/color-system.md), [type](references/typography.md), and [icons](references/iconography.md). Extend [themes](references/themes.md) only when requested.
8. Build the matching [state matrix](references/interaction-states.md) on a [snapped grid](references/pixel-rendering.md). Lower the face, keep the hit box fixed, and preserve the focus ring. Never substitute a green rectangle and pixel font for depth.
9. Bind [motion](references/motion-system.md), [input paths](references/input-navigation.md) and [accessibility](references/accessibility.md). Make actions interruptible and reversible where supported.
10. Compare every original action against the result. Exercise cancellation, invalid input, repeated activation and stale replies. Show pending immediately and success only on confirmation.
11. Inspect real captures and exercise controls. Check [failure patterns](references/anti-patterns.md) and score the [review checklist](references/review-checklist.md).
12. Repair authorized defects and retest the original triggers. Report changes, remaining risks, evidence and unrun checks. In a review, rank findings by impact and provide reproductions and proposed fixes.

## Reuse

Use [tokens](assets/tokens.json) as data, [CSS](assets/ore-ui.css) as an optional adapter, and [audit.py](scripts/audit.py) for palette verification. Open the offline [gallery](examples/component-gallery.html), [settings](examples/settings.html), [machine](examples/machine-terminal.html), [motion](examples/motion-playground.html) or [themes](examples/theme-preview.html) to inspect a behavior. Example values are simulations. Keep them out of production.
