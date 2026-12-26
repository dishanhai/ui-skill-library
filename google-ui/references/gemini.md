# Gemini · Chat, attachments and generation

## shell · From empty state to conversation
[G] Use local directional gradients, rounded forms and responsive containers to signal state. Give the active event the strongest change.
[D] New chat ≔ quiet greeting + ready composer + a few working suggestions. Long chat ≔ stable, selectable text + anchored input + tool results on demand. Retire the greeting once the chat starts.
- Start with a 720–840px desktop column. Limit paragraph length separately. Wide tables and code can fill the column. Follow the product's title, navigation and account conventions.
- Lightly tint and end-align user messages. Keep long ones readable. Align replies to the reading grid without boxing each paragraph. Show author and time only when they help identification.
- When moving the composer from center to bottom, reuse the editor node or preserve draft, selection, IME, focus and attachment IDs. Avoid remounting for animation. Keep Send and the last line visible above narrow-screen keyboards.
- Preserve scroll and generation across theme changes and code position when the sidebar opens. Share one conversation state across panes. Exclude hidden areas from Tab order.

## composer · Input and uploads
- Structure ≔ removable attachments → growing multiline field → attach/tools/mode/submit. On narrow screens keep editing space and Submit. Move rare tools to a named menu.
- Size from measured line height. Scroll locally after ≈6–10 lines. Wrap long words. Put Send at the logical end. Show Record or Stop exclusively and update its name. Keep existing send shortcuts.
- Submit guard ≔ valid payload ∧ session permits ∧ required attachments ready ∧ outside IME composition ∧ unique request. Follow API whitespace rules. Route keys and clicks together. Ignore held Enter repeats while preserving newlines and IME choices.
- Track id, name, size, status and available actions per file. Highlight on first valid dragenter. Count nested entries to avoid flicker. Reset on drop/leave/cancel. Offer a button alternative.
- queued → uploading → ready | failed | removed. Late completion cannot revive removed files. Use indeterminate progress for unknown totals. Keep successful files on failure. Explain type/size limits and remedies.
- Clear drafts only when delivery guarantees allow. Keep a recoverable send snapshot. If new input exists on failure, offer the old draft for retry without overwriting the new one. Upload alone cannot confirm delivery.

## stream · Events and scrolling
Set key ≔ (conversationId, turnId, attempt), cursor ≔ acknowledged event position. Check the event contract first. Isolate missing IDs by local request instance. Never invent server fields.
- submit → pending → streaming → completed | failed | cancelled | interrupted. Require reliable completion. Distinguish disconnects from cancellation. Label unconfirmed stop requests accurately.
- Merge only into the keyed message. Append delta, replace snapshot, deduplicate replays by reliable sequence number only. Never deduplicate by text. Ignore stale attempts on retry. Keep tokens in their own chat across navigation.
- Batch renders by frame and reuse completed paragraphs. Show incomplete fences, math and links as readable text or safe placeholders. Upgrade locally on closure. Escape untrusted HTML, block scripts and copy actual source.
- follow ≔ near bottom before update ∧ user hasn't scrolled up to read. Follow at most once per frame. Upward scroll or text selection ⇒ retain reading anchor + offer a jump to new content. Resume at bottom. Recheck after image loads or keyboard resizing.
- Avoid per-token speech. Use a separate polite status for “Generating”, “Response stopped” or “Retry available”. Preserve focus while streaming and place it predictably during Stop → Send.
- Tool cards show observable events, sources and results only. Missing timing, percentage, internal reasoning or tool event data ⇒ never invent it. Keep partial output on interruption. Offer Continue, Retry or Copy only where supported.

## evidence · Citations, edits and results
- Place citations beside the claims they support, using returned source IDs. Show source name, supporting excerpt and accessible link in a popover. Esc returns to the citation. Offer explicit dismissal on touch. Omit unsourced footnotes.
- Keep code language labels and copy confirmation stable while scrolling. Scroll long lines locally. Preserve tabs and newlines. Make horizontal table scrolling focusable and headings and column headers clear. Distinguish external content from model replies.
- Keep previous generations or follow existing overwrite rules. Protect original documents before rewriting. Offer diffs and undo where supported. Never simulate version control.
- Tool calls requiring a decision ⇒ explain target, scope and impact. Offer Allow/Deny. Keep waiting distinct from success. Identify affected objects on failure and offer local retry where supported.
- Test ≔ type Chinese → attach two files, one fails → fix → send → scroll up → receive long code → stop → retry → receive stale reply → switch chats. Check drafts, versions, scroll, focus and attachment ownership separately.
