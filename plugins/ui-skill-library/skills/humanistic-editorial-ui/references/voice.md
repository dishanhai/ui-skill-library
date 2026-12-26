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
- Match certainty to evidence. State observed facts directly. Mark an interpretation with “suggests” or the Chinese equivalent of “may”. Name what remains unknown. Avoid both automatic hedging and unsupported absolutes.
- In Chinese, drop repeated subjects when the actor is clear. Use familiar verbs like “import the file” in place of nominal phrases such as “perform the file import operation”. Keep a useful technical term and explain it on first use. Preserve the host's script, regional terms, placeholders and accessible names.

## Worked examples

**Product page.** Assume a tool pairs draft revisions and lets a reader select a paragraph to view its previous wording.

| Role | English | Traditional Chinese (English rendering) |
| --- | --- | --- |
| Title | What changed between drafts? | What changed in this draft? |
| Lead | Select a paragraph to see the earlier wording beside it. | Select a paragraph to compare it side by side with the original text from the previous draft. |
| Action | Compare drafts | Compare versions |
| Caption | The new opening puts the deadline in the first sentence. | The new version moves the deadline up to the first sentence. |

The title gives a reason to look. The lead teaches one interaction. The caption points to a visible difference. Drop the caption if the example does not show that change.

**Research note.** In a fictional reading test, four of six participants opened a cited passage. The test did not measure trust.

> Six people tried the new citations. Four opened the source passage while reading. We don’t yet know whether seeing the source changed how much they trusted the answer.

> **Traditional Chinese version in English.** Of the six people who tried it, four opened the cited passage while reading. Did seeing the source make them trust the answer more? This test didn’t measure that.

Do not turn a count of clicks into a claim about trust. If the brief lacks data, omit the numbers and the finding.

**Interface.** Use only the rows supported by the host. The last column is illustrative copy for the stated facts.

| Evidence | Misleading or vague | More useful |
| --- | --- | --- |
| First visit, import supported | Unlock limitless creativity | Import your first draft |
| Search returned zero matches | No files yet | No files match “spring”. |
| Local save confirmed, remote request timed out | Save failed. Please try again. | Draft saved on this device. Sync is unconfirmed. |
| Only the request timeout is known | Your draft is safe. | We couldn’t confirm whether your draft was saved. |
| Export failed after the draft was saved | Operation failed | Draft saved. PDF export failed. |
| Only PDF is accepted | Invalid format | Choose a PDF file. |
| Publishing grants anyone with the link access | Are you sure you want to continue? | Once you publish, anyone with the link can read this draft. |

Before delivery, read the heading and control without the supporting text. Then read the whole sequence. Cut anything that merely repeats the adjacent line. Change one fact at a time — remove the save acknowledgment, the active filter or permission to retry — and check that the corresponding promise or action disappears.

## One task, changing facts

Suppose a reader selected one paragraph and asked for a shorter version. Let each label say what that step actually does. If the preview is all the host supports, end there.

| Moment | Simplified Chinese (English rendering) | Traditional Chinese (English rendering) | English |
| --- | --- | --- | --- |
| Request a preview | Preview the shorter draft | Preview the shorter draft | Preview shorter version |
| Approve a local replacement | Replace the selected paragraph | Replace the selected paragraph | Replace selected paragraph |
| Text changed before the replacement could be made | The original text changed. This passage wasn’t replaced. | The original text changed. This passage wasn’t replaced. | The original changed. The paragraph wasn’t replaced. |
| Local replacement confirmed, remote save unknown | This passage was replaced locally. Sync is unconfirmed. | This passage was replaced on this device. Sync is unconfirmed. | Paragraph replaced on this device. Sync is unconfirmed. |
| Export confirmed, delivery unknown, duplicates possible | Generated “{name}”. Delivery is unconfirmed. Resending may create a duplicate. | Created “{name}”. Delivery is unconfirmed. Sending it again may create a duplicate. | Created “{name}”. Delivery is unconfirmed. Sending again may create a duplicate. |

For a copy-only edit, keep each key, variable and markup boundary in its own string. Read it with a short name and a long mixed-script filename. Keep an uncertain outcome distinct from a refusal. If only the label can change, report a missing safeguard separately. A label cannot add a confirmation step or make an unsafe retry safe.

## Source notes

- [Anthropic company page](https://www.anthropic.com/company), “Safety as a science” — a principle followed by actions the organization takes.
- [Introducing Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs), “Design with Claude” — an everyday constraint followed by a concrete sequence of creation and revision.
- [Tracing the thoughts of a large language model](https://www.anthropic.com/research/tracing-thoughts-language-model), introduction and “Does Claude plan its rhymes?” — a small example, an expectation revised by observation, and explicit limits on the method.
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents), “When (and when not) to use agents” — advice tied to tradeoffs the reader can evaluate.
- [Troubleshoot Claude error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages), sections on usage, capacity and incidents — similar symptoms need different explanations and actions.

Use the sources as writing samples. Check product behavior against the actual host. The acknowledgment, retry and localization rules are implementation guidance for this skill.
