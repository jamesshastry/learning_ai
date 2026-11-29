---
aliases: ["hi-sparse", "sparse attention with hot buffer"]
tags: [sparse-attention, long-context, throughput, memory-optimization]
type: concept
first_seen: agentic-ai-summit-2026/86
sources:
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["07:01", "07:26"]
---
# HiSparse

Sparse attention optimization that processes the full KV through a hot buffer so sparse attention occupies less memory, yielding much higher throughput on long-context workloads.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[Chunked Pipeline Parallelism]] (contrasts with) — an attention-level rather than sequence-partitioning approach to long context
