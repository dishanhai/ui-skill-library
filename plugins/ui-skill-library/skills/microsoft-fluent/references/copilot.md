# Copilot · Embedded assistants and agents

## composer · Input and scope
[M] Generative experiences should explain their capabilities, limitations and user controls clearly. Adapt the following strategies to the actual host.
- In editors, prefer in-place actions or a task pane. Consider a separate conversation for tasks spanning objects. Follow a brief greeting with actionable suggestions. When content exists, prioritize task context.
- Show the objects in use, such as the current selection, current file, selected attachments or search scope. Let users inspect and remove each item. Make any expansion of scope explicit. Never claim to have read inaccessible or unread content.
- Composer ≔ scope and attachments → multiline editor → tools and modes → submit/stop. Guard submission on payload validity, IME state, request identity, attachment readiness and permissions. Use one entry point for keyboard and pointer submission. Follow product shortcuts.
- Show acceptance or rejection during drag-and-drop. Track uploading, success, removal and failure per file. Invalidate responses for removed files. Preserve successful items and new drafts. Retry failed items only.
- Signal AI features with a local color strip, small icon or brief entrance while retaining a neutral reading surface and sufficient text contrast. Proprietary icons and brand colors require project assets. Original products must never impersonate Microsoft services.

## stream · Responses and sources
- key ≔ workspaceId × conversationId × turnId × attempt. Use actual fields only. If fields are missing, bind to the local request instance. Phases follow pending → receiving → completed | failed | interrupted | cancelRequested → cancelled or the actual terminal state. Adapt state names to the protocol.
- Append a delta and replace with a snapshot. Deduplicate by sequence number only when reliable. Identical plain text does not establish a replay. Without a completion acknowledgment, say only “Connection interrupted. Couldn’t confirm completion.” A stop request alone cannot confirm that the server stopped.
- Batch incremental rendering by frame. Reuse complete paragraphs and code blocks. Display partial Markdown, formulas and links as safe text until complete, then upgrade only those parts. Never run arbitrary scripts from content. Keep copied source text free of display decoration.
- At the bottom before the update, with no upward scrolling or text selection ⇒ follow the latest content. Otherwise preserve the reading anchor and show a way to jump to the latest. Recheck the anchor when the composer grows, images arrive late or the sidebar collapses. Announce phases to screen readers without interrupting for each word.
- Anchor citations to the source and the claims it supports. Show title, supporting excerpt and location in details. Explain expired sources or denied access accurately. Never invent sources, page numbers or retrieval progress. Match citations to the correct version when switching.

## action · Preview, approval and acknowledgment
- Distinguish suggestions, drafts, awaiting confirmation, executing, confirmed and unknown outcomes. Show only verified tool actions, targets and result summaries. Avoid fabricating internal reasoning, tool calls or execution progress that look real.
- Place the target, scope, consequences and undo options beside consequential actions. Show a diff for file edits, recipients and a summary for email, and counts and failure scope for batches. Visual restyling leaves permissions and approval requirements intact.
- If the object, version, audience or content changes after confirmation, revalidate according to the product contract so stale approval cannot apply to a new target. After a write timeout, check the actual state before resubmitting.
- Keep the current task, actual events, pending count, failures and retry actions in stable locations in a multitask pane. Never invent percentages without a total. Allow long logs to collapse and avoid taking focus while the user types.
- Test ≔ select a Chinese IME candidate → recover from an attachment failure → receive a long code block → scroll up → cancel → retry → receive an old message → check traceable sources. Verify that submissions are unique, conversations stay isolated, success is genuine and drafts remain intact.
