---
aliases: ["key-value cache", "prompt caching", "cached input", "prompt cache", "prompt-state reuse", "attention cache"]
tags: [inference, memory, attention, cost, prompting, optimization, infrastructure, architecture]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:22:51", "01:23:35", "01:24:04", "01:24:52"]
  - course: cme295
    lecture: "06"
    timestamps: ["27:14", "28:02", "01:17:06", "01:17:46", "01:21:28"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["35:01", "53:00"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["53:00", "01:00:00", "01:05:00"]
  - course: cs336
    lecture: "10"
    timestamps: ["20:00"]
---
# Prompt Caching

Reusing the stored keys and values of a fixed prompt prefix across requests, billed at roughly 10x less than regular input. Providers now offer cache lifetimes such as 5 minutes or 1 hour. You pay to write the cache once and reuse it cheaply within the TTL. Fixed content (instructions, tool definitions, whole documents) must come before variable content (user context, user prompt) to get cache hits.

## Key Points from Sources

- **cme295 Lecture 05**
- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 03**
- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 10**

## Related Concepts

- [[PagedAttention]] (related to) — PagedAttention manages KV cache memory allocation
- [[Grouped-Query Attention]] (related to) — GQA shrinks the number of cached K/V heads
- [[KV Cache]] (uses) — Caches the KV of the shared prefix
- [[RAG]] (related to) — Makes chunk contextualization cheap by putting the whole document first
- [[Prefix Caching]] (part of) — Cross-request prefix reuse persists and shares KV state beyond one decode call.
- [[KV Cache]] (related to) — Prefix caches store or reconstruct reusable attention state.
- [[Grouped Query Attention]] (related to) — GQA reduces KV cache size by sharing KV heads across query heads
