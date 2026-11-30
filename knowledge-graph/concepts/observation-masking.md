---
aliases: ["Observation Truncation"]
tags: [context, compaction, cost]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["01:04:39", "01:05:36", "01:06:43"]
---
# Observation Masking

A context-management pattern that truncates or deletes old tool observations instead of having an LLM summarize the history. Observations, not reasoning or actions, dominate the context budget in coding agents. In the cited study it performed comparably to LLM summarization, with no summarization latency, but it invalidates the KV cache, so apply it in batches.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[Context Compaction]] (contrasts with) — Programmatic truncation versus LLM summary
- [[KV Cache]] (related to) — Each change invalidates cached prefix
