# Microsoft 365 · Content, commands and collaboration

## ribbon · When to use a ribbon
[D] Consider a ribbon only when users need quick access to many stable commands grouped by task. Prefer a single command bar for small tools. Office add-ins should use host-approved commands and task panes. Avoid adding a second host frame.
- Hierarchy ≔ document and file actions → task tabs → command groups → controls. Use the user's language for names such as “Insert” and “Review”. Keep simple frequent actions prominent and put rare properties in More or a task pane.
- Show related commands only when a chart, picture or table is selected. Keep core commands and the main editing area in place as objects change. When context expires, disable or remove affected commands and move focus to a safe location if its target disappears.
- As width shrinks, hide labels first, combine groups, replace them with group menus and finally reduce the ribbon to one row. Check frequent commands and keyboard paths after each collapse. Save expanded or collapsed preferences through the host.
- Base command availability on selection, permissions, clipboard contents and current mode. Show actual mixed states on formatting buttons. Make reasons for disabled actions discoverable. State which objects a dangerous action affects and how far it reaches.

## editor · Editor and task panes
- Keep the document area centered or lay it out according to content. Match pagination, rulers, gridlines and zoom to the actual object. Distinguish sticky table headers, frozen columns, selections and cell focus. Set document and shell density independently.
- Give persistent tools on the right a non-modal task pane. Name the current object in the heading and place usable actions below. At narrow widths, switch to a separate page or overlay. Keep the selection visible and restore the caret and scroll position on return.
- Retain text selection when opening menus, color pickers or floating tools. Return focus to that selection after applying a command. Give priority to IME composition, the undo stack, format copying and host shortcuts.
- Save by document ID and revision. localDirty → saving(r) → saved(r) | conflict | offline | failed. When acknowledgment r predates the latest edit, update only the matching revision's status. Protect uncommitted content on exit and page changes.
- Before adding AI or batch tools, identify the selection, preview changes, specify the target and explain whether users can undo the action. If the tool cannot write back, offer only a copyable result. Never claim “Written” without a real write.

## review · Comments, sharing and review
- Anchor comments to stable objects or text ranges. If source edits invalidate the location, mark it as unavailable and keep the comment. Distinguish unread threads, threads awaiting a reply and resolved threads. Let users move both ways between comments and document content.
- Base collaborator avatars, typing positions and edit locks on real events. For conflicts, show each party's range, version and permitted actions. Never automatically overwrite the user's newer version. Label offline drafts as visible only on this device.
- Include the object, recipients, permissions and scope in the sharing pane. Default to actual permissions without expanding access. Update after submission only on confirmation. Preserve input on failure. Sample UIs must never send real sharing invitations.
- Show review differences with insertion/deletion marks and location descriptions. Use color only as reinforcement. Distinguish the scope of accepting one change from accepting all. Preserve context during keyboard navigation to the next change.
