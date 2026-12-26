# Teams · Conversations, spaces and real-time collaboration

## messages · Navigation and reading order
- Establish the actual hierarchy of organizations, teams/spaces, channels, conversations and threads. Direct chats may omit the team layer. Expand app navigation, lists, the main conversation and threads according to available width. Apps embedded in Teams must never duplicate host navigation.
- Show the current group and scope in the title. Organize list items by name, latest valid summary, time and unread status. Keep drafts, muted chats, pinned items and mentions distinct. Respect privacy settings for sensitive summaries.
- Organize messages by stable ID. Visually group adjacent messages from the same author while preserving time and author semantics. Let quote previews lead back to the original. If deleted, mark the original unavailable. Provide keyboard and touch access to reactions and more actions.
- While users read older messages, show a new-message count or “Jump to latest” action. Save the main conversation anchor when entering a thread. On channel changes, save drafts, attachments, reply targets and reading position separately for each conversation.
- Bind the outgoing snapshot to a local ID. pending → sent | failed | unknown. Deduplicate server echoes before confirming. Identical text alone cannot establish message identity. Offer edit, retry or recall only when the original product supports it.

## presence · Presence and unread state
- Online ≠ available ≠ typing ≠ read. Bind each to its own available data. Return stale states to unknown. Give presence dots beside avatars readable names. Avoid relying solely on red and green.
- Derive counts from verifiable sets of objects. Visually abbreviate large numbers if needed while providing an accurate accessible description. Use a nonnumeric indicator if only the presence of new content is known. Opening a page alone must never mark content as read.
- Prioritize direct mentions, replies, ordinary messages and system events in that order. Respect Do Not Disturb. Summarize repeated events in batches and prevent system and in-app notifications from duplicating alerts.
- Explain the effects of channel removal, conversation renaming, message deletion and disconnection. Retain drafts the user is entitled to keep and stop displaying private content they can no longer access.

## calls · Meetings and sharing
- Show the actual state of device selection, microphone, camera, sharing and leaving separately. Distinguish a muted microphone from missing permission in both icon and wording. Start sensitive actions only when authorized and genuinely supported.
- Identify whether sharing covers a screen, window or single tab before starting. Keep a visible Stop action throughout sharing. Separate leaving a meeting from ending it for everyone.
- Preserve the speaker, captions and core controls as the video area shrinks. Restore hidden controls immediately on keyboard input or focus entry. Offer captions, hand raising, meeting chat and similar features only when the host supports them.
- Report poor connections only from real quality data. Never invent latency, packet loss, recording duration or participant counts.
