---
aliases: ["key-value cache", "attention cache"]
tags: [inference, memory, attention, caching, llm-systems, optimization, infrastructure, context-engineering, architecture]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:22:51", "01:23:35", "01:24:04", "01:24:52"]
  - course: cme295
    lecture: "08"
    timestamps: ["01:35:36", "01:37:11", "01:37:19"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["35:01", "53:00"]
  - course: cs312
    lecture: "12"
    timestamps: ["44:03", "01:08:28"]
  - course: cs329z
    lecture: "02"
    timestamps: ["56:31", "56:38", "01:14:04", "01:14:37"]
  - course: cs336
    lecture: "10"
    timestamps: ["20:00"]
---
# KV Cache

During decode, the K and V activations of all previous tokens are kept so each new token only computes its own row of attention. This cache is what grows in memory with context length (O(n)) and must be managed. Changing earlier content, such as prepending a document, shifts positions and invalidates the whole cache, so contexts should be built append-only.

## Key Points from Sources

- **cme295 Lecture 05**
- **cme295 Lecture 08**
- **cmu-agents-f26 Lecture 03**
- **cs312 Lecture 12**
- **cs329z Lecture 02**
- **cs336 Lecture 10**

## Related Concepts

- [[PagedAttention]] (related to) — PagedAttention manages KV cache memory allocation
- [[Grouped-Query Attention]] (related to) — GQA shrinks the number of cached K/V heads
- [[Prefill vs Decode]] (part of) — Prefill builds the cache that decode reuses
- [[dLLM-Cache]] (related to) — Exact here, approximate under bidirectional attention
- [[Prefix Caching]] (part of) — Cross-request prefix reuse persists and shares KV state beyond one decode call.
- [[Associative Memory Capacity]] (related to) — Largest capacity among the state types
- [[Attention Sink]] (related to) — Eviction of the sink token raises perplexity
- [[Prefill vs Decode]] (component of) — The cache is built during prefill and read at every decode step
- [[Context Engineering]] (prerequisite for) — Cache validity motivates adding to the context sequentially
