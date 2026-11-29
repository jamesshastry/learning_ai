---
aliases: ["ZeRO", "Zero Redundancy Optimizer", "ZeRO-3"]
tags: [systems, distributed-training, memory, training]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["55:36", "55:47", "56:14", "58:15", "01:09:10"]
  - course: cs336
    lecture: "08"
    timestamps: ["15:00"]
---
# FSDP/ZeRO

A data-parallel scheme that shards optimizer states, then gradients, then parameters across GPUs instead of duplicating them. Each device stores only the gradients and optimizer states for its parameter shard and fetches missing parameters from peers when needed, trading communication cost for lower per-device memory. It remains data parallelism because all computation for a sub-batch runs on one device.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 08**

## Related Concepts

- [[Data Parallelism]] (example of) — Sharded variant of data parallelism
- [[Tensor Parallelism]] (contrasts with) — ZeRO moves parameters to the compute; model parallelism splits the compute itself
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
