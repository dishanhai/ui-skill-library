# Writing and typography

**HIG** · [Writing](https://developer.apple.com/design/human-interface-guidelines/writing) and [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) connect voice, order and legibility. Keep vocabulary familiar and consistent. Adapt tone to the moment. Apple's [Writing for interfaces](https://developer.apple.com/videos/play/wwdc2022/10037/) shows how the placement and timing of a sentence affect a decision.

## Choose the voice for the moment

**Observed** · Compare the [mainland China](https://www.apple.com.cn/iphone/) and [Taiwan](https://www.apple.com/tw/iphone/) iPhone pages. The same product can have different local phrasing and rhythm. The [AirPods Pro page](https://www.apple.com.cn/airpods-pro/) places a comparison near the headline claim. These are editorial choices on changing pages.

**Apply** · Start from a verified capability. Write the plain version first. The examples below are original proposals for a sound player with a timer that starts on selection, keeps counting during pause and fades audio at expiry.

| Moment | Proposed copy | Reason |
|---|---|---|
| Product page | 雨声，陪你入睡。 / 选好时长，到点声音就会慢慢淡出。 / 试听雨声 | Lead with a listening moment. The second line explains the feature. Offer a sample only where playable. |
| First use | 定时停止 / 选择时长后立即开始倒计时。暂停播放时，计时仍会继续。 | Explain the surprising consequence before the choice. |
| Repeated use | 定时停止 · 15 分钟 / 取消定时 | Name the affected setting. A separate close button can dismiss the sheet without changing the timer. |
| Active countdown | 剩余 14:59 / 取消定时 | Show the live value. Give assistive technology the spoken duration and distinguish it from playback position. |
| Completion | 定时结束，播放已停止。 | Use only if playback actually stopped. If already paused, simply report 定时结束。 |

### Product pages

- **Apply** · One section, one benefit. Let the image show the object. Use the headline to say what changes for the person, then give one concrete reason to believe it. Let the next section answer the next question. Keep the action close to the promise it fulfills.
- Try a literal line first, then a more rhythmic alternative. For the same timer, 「到点，声音渐弱。」 emphasizes function. 「雨聲漸輕，夜慢慢靜下來。」 evokes a scene. Choose according to audience and locale. If wordplay obscures the feature, keep the literal line. Cut generic praise such as 「重新定义极致体验」.
- Numbers need a unit, scope and evidence. Retain “up to”, comparison model, conditions and reachable notes across layouts. Never infer performance, availability or health outcomes from imagery. Recheck claims after shortening.
- Break at a natural pause where space permits. Read the heading aloud with the next sentence. Let narrow widths reflow. Keep product names, qualifiers and values with their units when possible. Avoid manual spaces to simulate Chinese tracking.

### Operational surfaces

**Apply** · Read the title and controls without the body. A person should know which object will change. Use nearby help for exceptions. Move text about loss, cost or scope before the decision. Match these examples to the actual behavior.

| Draft | Revision | Condition |
|---|---|---|
| 立即体验 → 确定 | 新建播放列表 → 创建 | The second action creates the named list. |
| 暂无数据 | 还没有播放列表 / 新建播放列表 | The list loaded successfully and is empty. A failed load needs its own message. |
| 出错了！ | 未能保存播放列表。名称已保留。 / 重试 | Failure and draft retention are known. Keep the name editable. |
| 保存失败 / 重试 | 尚未确认是否已保存。 / 查看状态 | A response was lost. Check the result before a repeat could create a duplicate. |
| 已同步 | 已保存到此设备。尚未确认是否已同步。 / 查看同步状态 | Local persistence is confirmed, but the sync reply is missing. |
| 确定删除吗？ / 是 / 否 | 删除播放列表“夜雨”？ / 资料库中的录音会保留。 / 取消 · 删除播放列表 | Confirm the actual scope. If deletion is permanent, state that too. |

- Use the same noun across title, button, progress and result. Distinguish a next step, a commit, dismissal and cancellation. Use a neutral tone for failure. Name a cause only when known. Offer only available actions.
- Write for the locale. For example, 新建播放列表 / 新增播放清單 / New Playlist. Preserve established product terminology, forms of address, substitution fields, links, plural rules and bidirectional ordering. Localize complete messages. Keep English capitalization consistent by component.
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
