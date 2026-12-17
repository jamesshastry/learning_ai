---
aliases: ["long-context degradation"]
tags: [context-window, long-context, evaluation, context-engineering]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:38:43", "01:39:45"]
  - course: cme295
    lecture: "09"
    timestamps: ["01:09:01", "01:09:09", "01:09:15"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:11:36", "01:12:15", "01:12:39"]
---
# Context Rot

The degradation of an LLM's ability to retrieve and use information as the context window grows, measured with needle-in-a-haystack tests. Part of it is model quality, but part is conceptual, because the signal is drowned in noise. It motivates context compaction, starting fresh chats, and bounded context lengths.

## Key Points from Sources

- **cme295 Lecture 02**
- **cme295 Lecture 09**
- **cs329z Lecture 02**

## Related Concepts

- [[Needle in a Haystack Test]] (uses) — the retrieval test that exposes context rot
- [[Recursive Language Model]] (related to) — Cited as one attempt at a fix, without details
- [[Context Engineering]] (prerequisite for) — Motivates trimming and structuring context
- [[Linear Attention]] (related to) — Both involve long-context retrieval limits
