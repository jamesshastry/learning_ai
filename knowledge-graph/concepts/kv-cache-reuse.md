---
aliases: ["KV cache reuse", "cache hit reuse"]
tags: [kv-cache, agentic-ai, caching, llm-serving]
type: concept
first_seen: agentic-ai-summit-2026/143
sources:
  - course: agentic-ai-summit-2026
    lecture: "143"
    timestamps: ["02:02", "03:36"]
---
# KV Cache Reuse

Serving a later request from KV blocks computed for an earlier one. Since the pooled design leaves the old KV cache resident in shared memory, reuse needs no additional store operation — important for agentic workloads that replay large amounts of context.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 143**

## Related Concepts

- [[PCIe Contention]] (contrasts with) — conventional reuse paths pay GPU- and network-side PCIe contention that the pool avoids
