# Section design by product

## Pick the right boundary

**HIG** · [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) connects controls to content as space changes. [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) group closely related choices. [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) navigate among app areas. Product-page storytelling below is an editorial application.

| What changes? | Apply | Example |
|---|---|---|
| The reader's question | Start a section in reading order. Add a heading and, on long pages, a stable anchor. | How does it sound? → Where can I use it? |
| A property of the same subject | Keep the subject in place. Offer a compact local choice. Keep the selected value, label and result together. | Same recording, different listening modes |
| Two values must be judged together | Show them side by side or stack by attribute with repeated labels. | Battery results under the same test conditions |
| Destination or independent history | Use the host's navigation. Preserve each place on return. | Library, Search |
| A command or commitment | Use a button or command group. Keep it separate from selection. | Export, Subscribe |
| A dense operational surface | Group by what someone reads or changes together. Keep faults, corrective actions and live values nearby. | Current state → inputs → controls → history |

**HIG** · For segments, keep actions and persistent choices in separate groups. Prefer short parallel nouns, similar widths and consistent text or icon treatment. On iOS and iPadOS use closely related subviews. In a Mac main window prefer a tab view for switching views, with segmented controls useful in toolbars or inspectors. watchOS doesn't support this control. On tvOS focus can select a segment, so consider a split view for filtering.

**Apply** · Long labels or many choices ⇒ use a labeled list or menu before shrinking type. On the web, use native radios for a single value, links for destinations and buttons for actions. Keep focus visible and expose the current selection and result. A product named Watch on a web page doesn't make the page a watchOS app.

## Compose each product independently

**Apply** · Start with the product's real audience and decision. Preserve established terminology and capabilities. Build only as many sections as the decision needs.

1. Write the question a visitor brings. Choose a concrete opening subject and a useful early action. A family overview helps choose among siblings. An individual page explains why one fits. A working tool opens on its current task.
2. For each question specify the heading, evidence, one principal interaction if useful, and what remains visible on a narrow screen. A new paragraph can often stay beside its proof. Split when the reader must change subject or task. Merge consecutive sections that repeat a promise.
3. Choose the connection. Same object in a new state ⇒ keep its frame stable. New scale ⇒ show a detail and its location in the whole. New topic ⇒ use a heading, space or a change of field. Reserve strong color changes for meaningful breaks. Avoid a series of interchangeable feature tiles.
4. End at the decision the evidence supports. Preserve price conditions, compatibility, limitations and an exit. Reuse the same action wording on return. Never make a scroll transition trigger a purchase, submission or success.
5. Carry the design into [writing](writing.md), [motion](motion.md) and [color](color.md). For each product deliver an ordered outline with actual headings, a key section at wide and narrow sizes, its state changes and a static fallback. State what remains shared and why the products diverge.

## Product references

**Observed** · The middle column condenses selected passages from the linked Apple pages. It omits sections and may change by region or generation. Recheck the intended page before quoting features. **Apply** · The last column links to original, local demonstrations. The drawings, labels, transitions and layouts are illustrative. They make no product performance claims.

| Source | Observed emphasis | Apply to a new product |
|---|---|---|
| [iPhone Pro](https://www.apple.com.cn/iphone-18-pro/) | Upgrade comparison, design, performance, camera examples with aperture choices, battery | [Compare an outcome](../assets/sections/index.html#iphone) · Keep the scene fixed while one variable changes. Supply equally framed stills. |
| [MacBook Pro](https://www.apple.com.cn/macbook-pro/) | Parallel model descriptions repeat display, weight, chip and endurance attributes. | [Choose a configuration](../assets/sections/index.html#mac) · Put like units on common baselines. Reflow by attribute. |
| [iPad Pro](https://www.apple.com.cn/ipad-pro/) | App workflows, display, Pencil gestures and keyboard each get room. | [Follow one creation](../assets/sections/index.html#ipad) · Show work in progress, the tool and its effect, then the result. Keep a labeled sequence without animation. |
| [Apple Watch Ultra](https://www.apple.com.cn/apple-watch-ultra-4/) | Running, endurance, other activities, exploration and connection organize the detail. | [Follow an activity](../assets/sections/index.html#watch) · Alternate context and a readable glance. Keep units and the active interval visible. |
| [AirPods Pro](https://www.apple.com.cn/airpods-pro/) | Noise control, audio, personalization, use and endurance address different listening questions. | [Explain an invisible change](../assets/sections/index.html#airpods) · Pair a mode with a labeled schematic. Provide a silent explanation. |
| [Apple Vision Pro](https://www.apple.com.cn/apple-vision-pro/) | Fit, work, memories, communication and the operating environment connect the wearer and the room. | [Establish scale](../assets/sections/index.html#vision) · Keep a fixed horizon and a familiar reference object. Offer still views and a clear way back. |
| [HomePod](https://www.apple.com.cn/homepod-2nd-generation/) | Acoustic construction, room tuning, pairing, multiple rooms and home functions widen the context. | [Expand the scope](../assets/sections/index.html#homepod) · Move from one object to a room to a home. Explicitly name affected rooms. |
| [Apple TV 4K](https://www.apple.com/apple-tv-4k/) | Picture and sound lead to control, theater setup, entertainment and companion devices. | [Design for viewing distance](../assets/sections/index.html#tv) · Lead with the viewed content. Demonstrate navigation separately with readable focus. |
| [Apple Music](https://www.apple.com.cn/apple-music/) | Offer, listening and discovery, devices and plan choices serve different decisions. | [Start from content](../assets/sections/index.html#music) · Give a sample a clear identity. Follow with access, eligibility and plan terms. |

## Transfer check

**Apply** · Imagine three products that all manage recordings. Share the same type roles, play icon, time format and keyboard conventions.

- A recorder opens on source and level, then capture and review. The meter needs a numeric equivalent. Recording starts only on an explicit action.
- An editor opens on a selected take, then trim range, audition and export. Keep the playhead and range stable when the inspector moves below the timeline.
- A listening service opens on a recommendation, then a labeled preview and availability. Keep playback controls accessible while browsing. Explain billing before subscription.

Hide the names and artwork. The meter, selected range and playable collection should still identify three different tasks. Try long text, keyboard-only use, reduced motion, and a direct link into a middle section. In the [atlas](../assets/sections/index.html), check product links, browser Back and Forward, local choices and the caption that explains the change. The atlas demonstrates one section per product and outlines its neighbors. Test the real host separately.
