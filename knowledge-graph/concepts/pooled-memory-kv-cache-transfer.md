---
aliases: ["store-load KV transfer", "shared memory KV cache"]
tags: [kv-cache, llm-serving, data-movement, rdma]
type: concept
first_seen: agentic-ai-summit-2026/143
sources:
  - course: agentic-ai-summit-2026
    lecture: "143"
    timestamps: ["01:35", "01:47"]
---
# Pooled-Memory KV Cache Transfer

Handing the KV cache from a prefill node to a decode node with two memory copies — a store into shared pooled memory and a load out of it — instead of an RDMA or TCP/IP network transfer.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 143**

## Related Concepts

- [[Prefill-Decode Disaggregation]] (enabled by) — the transfer only exists because prefill and decode run on different nodes
- [[KV Cache Reuse]] (enables) — cache left in the pool after transfer is immediately reusable
