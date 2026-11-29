---
aliases: ["key-value cache", "attention cache"]
tags: [inference, optimization, infrastructure, architecture]
type: concept
first_seen: cmu-agents-f26/03
sources:
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["35:01", "53:00"]
  - course: cs336
    lecture: "10"
    timestamps: ["20:00"]
---
# KV Cache

A memory structure that stores the key and value projections for all previously processed tokens, enabling efficient autoregressive generation without recomputing attention for past positions. Size grows linearly with context length and number of attention heads, making it a major memory bottleneck.

## Key Points from Sources

- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 10**

## Related Concepts

- [[Prefix Caching]] (part of) — Cross-request prefix reuse persists and shares KV state beyond one decode call.
- [[Grouped Query Attention]] (related to) — GQA reduces KV cache size by sharing KV heads across query heads
- [[PagedAttention]] (related to) — PagedAttention manages KV cache memory efficiently via virtual paging
