# Blog post guide

This guide helps turn a short idea into a first draft. The author edits every draft before publishing.

Reader: a software engineer who hasn't worked with this topic before.
- Don't explain: general concepts such as ports, HTTP, databases or the terminal.
- Do explain: anything specific to the topic, the first time it appears.

## 1. Input
The author gives an idea, often one line. Before drafting, work out:
- Question: what does the reader want answered?
- Scope: what is in, and what is left out?
- Type: see section 2.
- Evidence: what the author really ran, saw or measured.

Ask only if the question or scope is unclear. Mark missing evidence as [TODO: ...]. Never invent results or experiences.

## 2. Post type
| Type | Use when | Map | Each item covers |
|---|---|---|---|
| Survey | a topic has many parts | diagram of the parts | one part and its solution |
| Problem | one thing broke | the failing flow | a cause and its solution |
| Comparison | choosing between options | table of options | one option and when to choose it |
| How-to | building something | the end result | one step and why it's needed |

## 3. Structure
- Frontmatter: title (the question or problem), description (the answer in one sentence), pubDate, tags.
- Foreword: 3–5 sentences, no header.
- Map: directly after the foreword. Number the items, and name problems or parts, not tools. Add the order to do things in if it differs.
- Main section: one ## with a title specific to the topic.
- Items: one ### per map item, same numbers and order.
- Ending: stop after the last item, unless the reader still has a decision to make.

### Inside each item
First, the explanation and issue:
- What it is, in 1–2 sentences.
- How it works, where it's strong or weak, and why.
- Name the root cause, not the nearest symptom. "Passwords" is a symptom; "a login that is easy to guess" is the cause.

Then a bold line that states the solution:
- Start with a verb. No label and no tool name.
- Name the goal, so it covers every change under it.
- Explain how it removes the cause, then the tool, the command or config, and how to check it.
- Say what stays the same and what could go wrong, such as getting locked out.

Use bold lines only for solutions. Don't go deeper than ###. If one solution covers several items, explain it once and refer back.

## 4. Depth
- Every claim needs a reason. Never just "it's strong" or "it's safe".
- If a mechanism needs more than 5 sentences, give the core idea and link to official docs or a spec.
- 800–1,200 words. Survey posts can run longer.

## 5. Tone
- Plain, connected sentences, first person for things the author did.
- No metaphors, punch lines, hype or "what this doesn't solve".

## 6. Check before handing over
- [ ] The map alone gives the overall answer and matches the items
- [ ] Each item names a root cause, and its solution removes it
- [ ] Each tool appears after the idea it implements
- [ ] No claim without a reason or a link
- [ ] No personal names in the post

## 7. Notes for the author
Send these with the draft, in the message or PR. Never put them in the post.
- Fill in: each [TODO: ...] and what it needs, such as a log or a number.
- Double-check: facts, commands or links the writer isn't sure about, and why.
- Your call: choices the author may want to change, such as the title or scope.

Keep it to the few things that matter. Skip a line if it's empty.
