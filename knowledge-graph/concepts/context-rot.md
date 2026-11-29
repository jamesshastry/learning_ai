---
aliases: ["long-context degradation"]
tags: [context-window, long-context, evaluation]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:38:43", "01:39:45"]
---
# Context Rot

The degradation of an LLM's ability to retrieve and use information as the context window grows, measured with needle-in-a-haystack tests. Part of it is model quality, but part is conceptual, because the signal is drowned in noise. It motivates context compaction, starting fresh chats, and bounded context lengths.

## Key Points from Sources

- **cme295 Lecture 02**

## Related Concepts

- [[Needle in a Haystack Test]] (uses) — the retrieval test that exposes context rot
