---
aliases: ["sharing mode"]
tags: [shared-memory, address-space, memory-pooling]
type: concept
first_seen: agentic-ai-summit-2026/143
sources:
  - course: agentic-ai-summit-2026
    lecture: "143"
    timestamps: ["00:38", "00:48"]
---
# Memory Sharing Mode

The pool operating mode in which multiple nodes map the same memory address space and can therefore read the same data, as opposed to pooling mode where each node's dynamically allocated region is isolated.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 143**

## Related Concepts

- [[Disaggregated Memory Pool]] (component of) — one of the two modes the pool exposes to attached servers
- [[Pooled-Memory KV Cache Transfer]] (enables) — shared address space is what lets prefill and decode nodes see the same KV blocks
