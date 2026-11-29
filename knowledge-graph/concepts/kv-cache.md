---
aliases: ["key-value cache", "attention cache"]
tags: [inference, memory, attention, optimization, infrastructure, architecture]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:22:51", "01:23:35", "01:24:04", "01:24:52"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["35:01", "53:00"]
  - course: cs336
    lecture: "10"
    timestamps: ["20:00"]
---
# KV Cache

Storing the keys and values of already-processed tokens so later tokens can attend to them without recomputation. Within a generation it underpins decode and is priced into output tokens. Across turns, providers bill cached input at roughly 1/10 the price of fresh input. Its memory footprint is the main target of PagedAttention, GQA and MLA.

## Key Points from Sources

- **cme295 Lecture 05**
- **cmu-agents-f26 Lecture 03**
- **cs336 Lecture 10**

## Related Concepts

- [[PagedAttention]] (related to) — PagedAttention manages KV cache memory allocation
- [[Grouped-Query Attention]] (related to) — GQA shrinks the number of cached K/V heads
- [[Prompt Caching]] (part of) — Cross-request prefix reuse persists and shares KV state beyond one decode call.
