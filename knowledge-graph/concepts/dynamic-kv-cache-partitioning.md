---
aliases: ["shared memory pool", "dynamic partitioning"]
tags: [kv-cache, memory-management, gpu]
type: concept
first_seen: agentic-ai-summit-2026/85
sources:
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["09:20", "09:45"]
---
# Dynamic KV Cache Partitioning

vLLM's replacement for statically reserving fixed percentages of GPU memory per attention type: a single shared memory pool with a per-attention-type allocator, so linearly growing full-attention KV and fixed-size linear-attention state rebalance automatically as batch size and context length change.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 85**

## Related Concepts

- [[vLLM]] (component of) — implemented inside the engine so users never tune the split themselves
- [[Hybrid Attention Models]] (enables) — makes serving mixed-attention architectures practical without wasted memory
