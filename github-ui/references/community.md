# Profiles and community pages

## profile

> Identity → pinned projects → activity. Support keyboard reordering. Cancel restores the original order. Save failure preserves the draft order.

- [G] [Profile pins](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile) can mix repositories and gists, up to six items total, with drag reordering.
- Wide left column ≔ circular avatar → bold display name → muted username → bio and relationship actions. Right column ≔ profile README → pins → contributions. Use two columns of thin-bordered pins with linked project names, descriptions near the top, and a language dot + text and star count at the bottom. On narrow screens, shrink the avatar beside the name and use one column for pins. Visual order ≡ reading order.
- Show the selected count while editing and allow deselection at the limit. During drag, keep the card under the pointer and preview the insertion point. Offer keyboard actions to move earlier or later and announce the new position. Test six mixed pins, Esc restoring the original order, and a failed save retaining the pending order.

## organization

> Audience change ⇒ clear old content first, then check permissions and update pins and descriptions. Public view ¬ expose member-only data.

- [G] [Organization profiles](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/customizing-your-organizations-profile) can have separate READMEs and pinned repositories for public and member views. Signed-in members can switch between them.
- Start with a square logo + organization name + description, followed by horizontal section navigation. Main overview ≔ profile README → pinned repositories → filterable repository list. Use the sidebar for visible member avatars and a “View all” link. Label the current audience in the selector and move it above the overview content on narrow screens.
- Δ audience ⇒ immediately remove content exclusive to the previous view. During loading, ≡ selector focus. Collapse empty sections and offer retry for this view on failure. Test rapid switching and sign-out. Check that late responses, accessible names, and empty-state counts reveal no restricted projects.

## discussions

> Category + title + replies → show whether answers can be marked. Expand ancestors before jumping to an answer. Sync all states after acknowledgment.

- [G] [Discussion replies](https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/participating-in-a-discussion) can be marked as answers only in categories that accept answers. Nested replies qualify. Minimized comments are ineligible.
- Show category icons + names on the left. Under the main filters, give each row an upvote button, discussion title, and reply count. Mute the author and recent activity. On narrow screens, collapse categories but retain the current category and “Clear filters.” Answer marked ⇒ show “View answer” below the original post and give the answer a thin green border + check icon + status text.
- Jump to answer → expand ancestor replies → focus the target. Link back to the original post. Category accepts answers ∧ user has permission ∧ comment qualifies ⇒ offer “Mark as answer.” Test unmarking an answer and request failure. Keep the original post's link, list status, and reply marker consistent.

## wiki

> Page name + revision details → article + page tree + table of contents. Page change ≠ in-page navigation. Preserve drafts on conflict.

- [G] [Repository wikis](https://docs.github.com/en/communities/documenting-your-project-with-wikis/creating-a-footer-or-sidebar-for-your-wiki) support custom sidebars and footers.
- Put the page name on the main line, with Edit and New page on the right as permissions allow. Show the last editor, revision time, and history link below. Give the article the wide column. In the right column, group “All pages” for navigation separately from “On this page” for heading jumps. Preserve custom link order and place the footer after the article. Bold the current page and mark the current section with a side rule.
- Narrow screen ⇒ combine navigation groups in one collapsible region. On keyboard anchor selection, collapse it and focus the target heading. Test repeated headings, renamed pages, and wide tables. Confirm unique anchors, a way back to the page list from broken links, and horizontal scrolling confined to tables. Edit conflict ⇒ ≡ local draft and offer a diff.

## packages

> Namespace × package × version × permissions → synchronized commands and links. Withdrawn version ⇒ ¬ silently switch to latest.

- [G] [GitHub Packages permissions](https://docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages) vary by scope. Repository-scoped packages inherit repository permissions and visibility. Packages with granular permissions can be configured independently.
- Header ≔ package type icon + full namespace and package name + visibility. Lead the main column with the selected version, install command, and copy button, then usage instructions. Put linked repository, version list, and publication times in the sidebar. On narrow screens, move version selection above the command, scroll long commands locally, and keep Copy reachable.
- Version change ⇒ update command, summary, and deep link together. For denied access, show how to request it. Never embed real credentials. Announce keyboard copy results and offer manual selection on clipboard failure. Test a withdrawn version and verify that copying never silently substitutes the latest version's command.
