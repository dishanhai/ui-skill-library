# Product and brand pages

## home

> Account's available version → frequent repositories + activity or tasks. Count new events first. Keep reading position stable.

- [G] The [personal dashboard](https://docs.github.com/en/account-and-profile/reference/personal-dashboard) derives top repositories from interactions. The new feed and new home page are in public preview. The new home page includes a Copilot input, agent sessions, pull requests and issues.
- Feed ≔ top repositories and quick find on the left + filters and activity in the main column. Start each event with an avatar and who did what. Mute time, link repository and title separately and limit summaries to two lines. New home page ⇒ prioritize the prompt and outstanding work based on available account features.
- On narrow screens, give repositories a separate entry point. New events ⇒ show the count at the top and insert only on explicit expansion. Test refresh and pagination failure midway through keyboard navigation. ≡ Reading position, focus and loaded items.

## command

> Current scope + input → candidate actions. Back out one level at a time by keyboard. IME confirmation ⇒ ¬ run command.

- [G] The [GitHub command palette](https://docs.github.com/en/get-started/accessibility/github-command-palette) starts in the current context. Select a user, organization or repository and press Tab to narrow scope. Backspace at the start steps out one level. Type `>` for command mode.
- Center an overlay ≈ 640px wide near the viewport top. First row ≔ scope marker + input. Group results by resource below a thin rule. Row ≔ type icon on the left, primary name and muted path in the middle, key hints on the right. On narrow screens, hide hints first. ≡ Current scope and full query.
- Keep focus in the input. Up/Down highlight and announce candidates, Enter confirms and Esc closes and restores focus. No results ⇒ show scope and a way to broaden it. Simulate Chinese IME selection and out-of-order responses. Enter during composition must never run a command, and stale results cannot replace current candidates.

## assistant

> Reference scope + input → interruptible generation → code preview and explicit acceptance. Recompute stale suggestions. Mark applied after acknowledgment.

- [G] [Copilot Chat in Visual Studio](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide) can offer buttons to copy, insert or preview code. The References section below an answer lists the files used.
- Use a single column with prompts on a tinted background and answers directly on the canvas. Show removable files and selections along the top of the bottom composer. Generating ⇒ replace Send with Stop. Pause auto-follow when readers scroll up and offer Jump to bottom. On narrow screens, restrict horizontal scrolling to monospaced code blocks.
- Code suggestion ≔ file path + additions and deletions + Accept and Reject. Enter preview by keyboard → verify target and Δ → accept explicitly. Mark applied only after a successful write. Simulate interrupted output and source changes. Keep readable fragments and recompute stale diffs before applying. Never overwrite blindly.

## marketing

> Brand hero ≔ title + short description + primary action + product evidence. Lead with copy. Preserve product density in demos.

- [G] [Primer Brand](https://primer.style/brand/) serves marketing sites and digital experiences. A [Hero](https://primer.style/brand/components/Hero/) spans the viewport at the top, with a recommended two lines at most for the title and three to four for the description. Use [Section](https://primer.style/brand/components/Section/) to group topics under appropriately leveled headings.
- First viewport ≔ large compact title → short description → primary action + secondary link. Demo on the right ⇒ left-align copy. Below, cover one capability per section. Build hierarchy with generous space, localized glows and real interface details. Demo toolbars, tables and buttons ≡ original type sizes, spacing and state colors.
- On narrow screens, show text before visuals and let long translations wrap. Reduced motion ⇒ freeze the demo on an informative frame. Check primary-action order by keyboard. At double zoom, verify headings stay visible and decoration leaves focus clear.

## desktop

> Repository + branch + sync → change list and diff. Viewing ≠ including in a commit. Local commit ≠ push.

- [G] GitHub Desktop [Changes](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop) supports file or line selection for commits. Press Space on a selected file to toggle inclusion. In [History](https://docs.github.com/en/desktop/making-changes-in-a-branch/viewing-the-branch-history-in-github-desktop), select consecutive commits and inspect one file's diff.
- Top bar ≔ current repository + branch + sync action. In Changes, highlight the viewed file in blue on the left. Use separate inclusion checkboxes. Pin the commit summary and button naming the target branch at the bottom. On the right, show a monospaced diff with line numbers, plus/minus signs and red/green fills. History uses commit list → file list → read-only diff.
- In narrow windows, switch split diffs to unified first. Test partial selections, identically named files and binaries. Check paths and selections after switching away and back. Explain unavailable previews. Report commit and push success separately.
