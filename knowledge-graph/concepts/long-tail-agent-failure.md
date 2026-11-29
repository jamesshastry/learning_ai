---
aliases: ["long-tail events", "long-tail bug", "tail behaviors"]
tags: [long-tail-errors, reliability, production-agents]
type: concept
first_seen: agentic-ai-summit-2026/11
sources:
  - course: agentic-ai-summit-2026
    lecture: "11"
    timestamps: ["02:32", "05:57", "06:45"]
---
# Long-Tail Agent Failure

Rare, unpredictable production failures that neither fixed evals nor standard dashboards surface. They are the most valuable signal because they show users pushing the product's boundaries and breaking intended behavior.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 11**

## Related Concepts

- [[Semantic Trace Clustering]] (enabled by) — The VM boot race only became visible once traces were clustered.
- [[Fixed-Size Evaluation Sets]] (contrasts with) — Evals are fixed and narrow; long-tail failures are unbounded and unpredictable.
