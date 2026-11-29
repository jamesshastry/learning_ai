---
aliases: ["paged attention", "vLLM paging", "virtual memory KV cache"]
tags: [inference, memory, serving, infrastructure, optimization]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:25:29", "01:26:21", "01:26:58", "01:27:23"]
  - course: cs336
    lecture: "10"
    timestamps: ["01:00:00"]
---
# PagedAttention

A KV-cache memory manager that allocates keys and values in fixed-size blocks of B tokens and tracks them through a logical-to-physical lookup table. Naive contiguous reservation of the maximum output length leaves memory both unused and unusable. Paging limits fragmentation to within one block. Small B inflates metadata and large B reintroduces fragmentation; B = 16 is typical.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 10**

## Related Concepts

- [[KV Cache]] (uses) — Manages the storage of cached keys and values
- [[Speculative Decoding]] (composes) — Both are standard levers in modern serving stacks
- [[KV Cache]] (related to) — PagedAttention is a memory management strategy for KV caches
