# Anthropic-inspired editorial voice

Use this when writing or reviewing an editorial page or interface in the Anthropic branch. These are observations from public English writing and local design choices. The examples are original. Follow the host's terminology and the requested locale.

## Choose the reader's question

| Surface | What the reader wants to know | Writing move |
| --- | --- | --- |
| Introduction | Why does this matter to me? | Start with a familiar constraint or a specific outcome. Show one way a person can act on it. |
| Product page | What can I make here? | Name the output. Walk through one input, what the product does with it, and where the reader can intervene. |
| Research or technical note | What did you learn? | Give a concrete case. Separate the question, observation and interpretation. Keep the limitation close enough to change how the finding is read. |
| Control or confirmation | What will this do? | Name the action. Put audience, loss or reversibility beside the choice, before the click. |
| Status or help | Where does that leave my work? | State the known result and its effect. Offer the smallest available next step. An ordinary success may need only a label. |

## Voice and rhythm

- Write as a colleague who knows the subject and respects the reader's judgment. Use “we” to own a decision or observation when the speaker is established. Use “you” for a real choice. Name the system when it acts on the reader's behalf.
- Give each sentence a job. A short claim can stand on its own. Let the next sentence run longer when it needs to connect a cause, a condition and a consequence. Keep a question heading only if the passage answers it.
- Trade an abstract promise for a detail readers can picture. A small analogy can clarify an unfamiliar idea. Keep errors and irreversible choices literal. Warmth can come from telling people exactly which part of their work is safe.
- Match certainty to evidence. State observed facts directly. Mark an interpretation with “suggests” or “可能”. Name what remains unknown. Avoid both automatic hedging and unsupported absolutes.
- In Chinese, drop repeated subjects when the actor is clear. Use familiar verbs in place of nominal phrases such as「進行檔案的匯入操作」. Keep a useful technical term and explain it on first use. Preserve the host's script, regional terms, placeholders and accessible names.

## Worked examples

**Product page.** Assume a tool pairs draft revisions and lets a reader select a paragraph to view its previous wording.

| Role | English | 繁體中文 |
| --- | --- | --- |
| Title | What changed between drafts? | 這一稿改了什麼？ |
| Lead | Select a paragraph to see the earlier wording beside it. | 選取一段文字，就能在旁邊對照上一稿的原文。 |
| Action | Compare drafts | 比較版本 |
| Caption | The new opening puts the deadline in the first sentence. | 新版把截止日期提到了第一句。 |

The title gives a reason to look. The lead teaches one interaction. The caption points to a visible difference. Drop the caption if the example does not show that change.

**Research note.** In a fictional reading test, four of six participants opened a cited passage. The test did not measure trust.

> Six people tried the new citations. Four opened the source passage while reading. We don’t yet know whether seeing the source changed how much they trusted the answer.

> 六位試用者中，有四位在閱讀時打開了引用的原文。看到原文後，他們是否更信任回答？這次測試沒有測量這一點。

Do not turn a count of clicks into a claim about trust. If the brief lacks data, omit the numbers and the finding.

**Interface.** Use only the rows supported by the host. The last column is illustrative copy for the stated facts.

| Evidence | Misleading or vague | More useful |
| --- | --- | --- |
| First visit, import supported | 開啟無限創意 | 匯入第一份草稿 |
| Search returned zero matches | 還沒有任何檔案 | 找不到符合「春季」的檔案。 |
| Local save confirmed, remote request timed out | 儲存失敗，請重試 | 草稿已儲存在這部裝置上。尚未確認是否已同步。 |
| Only the request timeout is known | Your draft is safe. | We couldn’t confirm whether your draft was saved. |
| Export failed after the draft was saved | 操作失敗 | 草稿已儲存，但 PDF 匯出失敗。 |
| Only PDF is accepted | 格式錯誤 | 請選擇 PDF 檔案。 |
| Publishing grants anyone with the link access | 確定要繼續嗎？ | 發布後，任何取得連結的人都能閱讀這份草稿。 |

Before delivery, read the heading and control without the supporting text. Then read the whole sequence. Cut anything that merely repeats the adjacent line. Change one fact at a time — remove the save acknowledgment, the active filter or permission to retry — and check that the corresponding promise or action disappears.

## One task, changing facts · 同一任务的不同回执

Suppose a reader selected one paragraph and asked for a shorter version. Let each label say what that step actually does. If the preview is all the host supports, end there.

| Moment | 简体中文 | 繁體中文 | English |
| --- | --- | --- | --- |
| Request a preview | 预览精简稿 | 預覽精簡稿 | Preview shorter version |
| Approve a local replacement | 替换所选段落 | 取代所選段落 | Replace selected paragraph |
| Text changed before the replacement could be made | 原文有改动，未替换这段文字。 | 原文有變動，未取代這段文字。 | The original changed. The paragraph wasn’t replaced. |
| Local replacement confirmed, remote save unknown | 已在本机替换这段文字。尚未确认是否同步。 | 已在此裝置上取代這段文字。尚未確認是否同步。 | Paragraph replaced on this device. Sync is unconfirmed. |
| Export confirmed, delivery unknown, duplicates possible | 已生成「{name}」。无法确认是否已送达，再次发送可能会重复。 | 已產生「{name}」。無法確認是否已送達，再次傳送可能會重複。 | Created “{name}”. Delivery is unconfirmed. Sending again may create a duplicate. |

For a copy-only edit, keep each key, variable and markup boundary in its own string. Read it with a short name and a long mixed-script filename. Keep an uncertain outcome distinct from a refusal. If only the label can change, report a missing safeguard separately. A label cannot add a confirmation step or make an unsafe retry safe.

## Source notes

- [Anthropic company page](https://www.anthropic.com/company), “Safety as a science” — a principle followed by actions the organization takes.
- [Introducing Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs), “Design with Claude” — an everyday constraint followed by a concrete sequence of creation and revision.
- [Tracing the thoughts of a large language model](https://www.anthropic.com/research/tracing-thoughts-language-model), introduction and “Does Claude plan its rhymes?” — a small example, an expectation revised by observation, and explicit limits on the method.
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents), “When (and when not) to use agents” — advice tied to tradeoffs the reader can evaluate.
- [Troubleshoot Claude error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages), sections on usage, capacity and incidents — similar symptoms need different explanations and actions.

Use the sources as writing samples. Check product behavior against the actual host. The acknowledgment, retry and localization rules are implementation guidance for this skill.
