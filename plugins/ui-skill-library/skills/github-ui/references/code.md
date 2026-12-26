# Browsing repositories and code

## repo

> Repository + visibility → revision selector → latest commit → file table → README. Branch change ⇒ show the same revision throughout.

Help users identify the project, confirm the revision, and open a file from the repository home page. Start with owner / repository name + visibility. Align Watch, Star, and Fork to the right. Show files as soon as the Code tab is selected. For archived repositories, explain the read-only state before users attempt an action.

Keep the branch selector near the file list. On the right, “Code” opens clone URLs and download options. Show the latest commit for this revision and a history link at the top of the list. On wide screens, put the description, project links, and releases in a sidebar. On narrow screens, compress the description to one line and move the rest below the list. Copy URL fails ⇒ keep selectable text and keyboard focus.

[G] When multiple README files exist, display priority is `.github` ≻ repository root ≻ `docs`. [README selection](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

Offer setup guidance for an empty repository and retry for a failed read. Switch rapidly between two branches with different READMEs. Verify that files, commit, and README all match the final selection.

## tree

> Repository × revision × path ≔ file identity. Expand ≠ open. On narrow screens, collapse the tree and keep the path and return anchor.

Path ≔ repository + branch, tag, or commit + relative path. Let users return to each level via breadcrumbs and mark the last segment as current. Place names on the left, latest commit summaries in the middle, and times on the right of the directory table. Disclosure arrows only expand or collapse the side tree. File name links open files. Keep these click targets separate.

[G] On a repository page, `t` opens the file finder. [Repository shortcuts](https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts)

Keep a visible way to open the finder. Editing text or single-key shortcuts disabled ⇒ leave keystrokes alone. Show parent paths to distinguish identically named results. Use arrow keys to move, Enter to open, and restore focus to the trigger on exit. On narrow screens, move the tree into a drawer, hide commit summaries first, and retain extensions on long names.

File missing after a branch change ⇒ identify the missing path and offer the previous revision and parent directory. Choose the second of two `index.ts` files and go back. Check the highlighted path, expanded nodes, and list position.

## blob

> Pinned commit + path + line range → permalink. Omit line numbers on copy. Leave wrapped continuations unnumbered and explain out-of-range links.

Show revision, path, size, and history together in the file header. Offer source or preview according to format. Label “Copy contents,” “Copy link,” and “View raw” separately. Binary or over the display limit ⇒ explain why and provide an available download action. An empty code box must never imply a successful load.

[G] On a file page, `y` replaces a branch URL with a permalink to a fixed commit. Links can also target a line or range. [Permanent file links](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files)

Make the line-number gutter focusable. After users choose start and end lines, highlight the selection and announce the range. Pin shared links to the displayed commit. Exclude line numbers when copying code. On narrow screens, scroll only the code horizontally and leave wrapped continuations unnumbered. Line out of range ⇒ keep the file visible and flag the invalid range.

Select lines 8 to 12 → copy the permalink → simulate a later commit inserting ten lines at the top → reopen the original link. Verify it still points to the original commit and five lines. Check that the fixed toolbar leaves the first selected line visible.

## history

> Revision × path → relevant commits. Switch to repository history ≡ revision. Display short SHAs, copy full values, and return to the original commit.

Show the branch and path in the heading, then group entries by date. Prioritize commit summary and short SHA in each row, with author and time secondary. Open the change via its summary and offer “Browse files at this point” for the snapshot. Include the short SHA in the copy button's name, copy the full value, and give inline feedback after keyboard activation.

[G] File history focuses on commits affecting that file. Branch history covers more. If a commit is missing from file history, look for it on the repository commits page. [Comparing history views](https://docs.github.com/en/pull-requests/how-tos/commit-changes/comparing-commits)

File → repository ≡ selected revision. Remove the path filter and update the heading. On narrow screens, move author and time down and keep summary and short SHA visible. Next page fails ⇒ preserve the previous page and offer retry. For merge commits, identify the parent used for comparison.

Test both scopes with a commit affecting only another path. Open an older commit and return. Verify the path, date grouping, loaded pages, and focus are restored.
