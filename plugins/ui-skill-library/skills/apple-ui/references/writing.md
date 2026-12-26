# Writing and typography

**HIG** · [Writing](https://developer.apple.com/design/human-interface-guidelines/writing) and [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) connect voice, order and legibility. Keep vocabulary familiar and consistent. Adapt tone to the moment. Apple's [Writing for interfaces](https://developer.apple.com/videos/play/wwdc2022/10037/) shows how the placement and timing of a sentence affect a decision.

## Choose the voice for the moment

**Observed** · Compare the [mainland China](https://www.apple.com.cn/iphone/) and [Taiwan](https://www.apple.com/tw/iphone/) iPhone pages. The same product can have different local phrasing and rhythm. The [AirPods Pro page](https://www.apple.com.cn/airpods-pro/) places a comparison near the headline claim. These are editorial choices on changing pages.

**Apply** · Start from a verified capability. Write the plain version first. The examples below are original proposals for a sound player with a timer that starts on selection, keeps counting during pause and fades audio at expiry.

| Moment | Proposed copy | Reason |
|---|---|---|
| Product page | Fall asleep to the sound of rain. / Choose a duration and the sound will fade out when the timer ends. / Preview rain sounds | Lead with a listening moment. The second line explains the feature. Offer a sample only where playable. |
| First use | Sleep Timer / The countdown starts as soon as you choose a duration. It keeps running when you pause playback. | Explain the surprising consequence before the choice. |
| Repeated use | Sleep Timer · 15 minutes / Cancel Timer | Name the affected setting. A separate close button can dismiss the sheet without changing the timer. |
| Active countdown | 14:59 remaining / Cancel Timer | Show the live value. Give assistive technology the spoken duration and distinguish it from playback position. |
| Completion | Timer ended. Playback stopped. | Use only if playback actually stopped. If already paused, simply report “Timer ended.” |

### Product pages

- **Apply** · One section, one benefit. Let the image show the object. Use the headline to say what changes for the person, then give one concrete reason to believe it. Let the next section answer the next question. Keep the action close to the promise it fulfills.
- Try a literal line first, then a more rhythmic alternative. For the same timer, “When the timer ends, the sound fades” emphasizes function. For a more evocative line, try “The rain softens. The night grows still.” Choose according to audience and locale. If wordplay obscures the feature, keep the literal line. Cut generic praise such as “Redefining the ultimate experience.”
- Numbers need a unit, scope and evidence. Retain “up to”, comparison model, conditions and reachable notes across layouts. Never infer performance, availability or health outcomes from imagery. Recheck claims after shortening.
- Break at a natural pause where space permits. Read the heading aloud with the next sentence. Let narrow widths reflow. Keep product names, qualifiers and values with their units when possible. Avoid manual spaces to simulate Chinese tracking.

### Operational surfaces

**Apply** · Read the title and controls without the body. A person should know which object will change. Use nearby help for exceptions. Move text about loss, cost or scope before the decision. Match these examples to the actual behavior.

| Draft | Revision | Condition |
|---|---|---|
| Try Now → OK | New Playlist → Create | The second action creates the named list. |
| No data | No playlists yet / New Playlist | The list loaded successfully and is empty. A failed load needs its own message. |
| Something went wrong! | Couldn’t save the playlist. We kept the name you entered. / Retry | Failure and draft retention are known. Keep the name editable. |
| Save failed / Retry | We couldn’t confirm whether the playlist was saved. / Check Status | A response was lost. Check the result before a repeat could create a duplicate. |
| Synced | Saved on this device. Sync is unconfirmed. / Check Sync Status | Local persistence is confirmed, but the sync reply is missing. |
| Are you sure you want to delete? / Yes / No | Delete the playlist “Night Rain”? / Recordings will stay in your library. / Cancel · Delete Playlist | Confirm the actual scope. If deletion is permanent, state that too. |

- Use the same noun across title, button, progress and result. Distinguish a next step, a commit, dismissal and cancellation. Use a neutral tone for failure. Name a cause only when known. Offer only available actions.
- Write for the locale. For example, the English label “New Playlist” may use the local equivalent of “Create a playlist” in Simplified Chinese or “Add a playlist” in Traditional Chinese. Preserve established product terminology, forms of address, substitution fields, links, plural rules and bidirectional ordering. Localize complete messages. Keep English capitalization consistent by component.
- Prefer inline help beside the field. Keep labels after input. Announce meaningful changes once. Rapid countdown ticks should remain queryable without interrupting speech every second.

## Set type in context

**Apply** · First set a readable body in the host's regular text style. Build outward from it.

| Role | Treatment | Stress test |
|---|---|---|
| Editorial headline | Give the lead phrase space and weight. Keep supporting copy quieter. | At narrow width the final line still carries meaning. |
| Screen title and row | Use the host title style once, a concise row label and readable supporting text. | At large type move the value below the label before clipping it. |
| Numbers and units | Use tabular figures for changing digits where supported. Reserve the widest expected localized value. | Switch from 10:00 to 9:59. Nearby actions stay put. |
| Help, warning and action | Use emphasis on the consequence or verb. Allow multiple lines. | The distinction survives bold text, grayscale and larger type. |

Check actual Chinese, Latin and digit glyphs together for fallback, punctuation, baseline and clipped ascenders or descenders. Keep the reading order intact when stacking. See [platform metrics](hig.md#platform-and-scale) for native units and scaling.
