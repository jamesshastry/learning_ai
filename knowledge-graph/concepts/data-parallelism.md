---
aliases: ["DP", "Distributed Data Parallel", "DDP"]
tags: [systems, distributed-training, parallelism, training]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["54:34", "54:41", "56:52"]
  - course: cs336
    lecture: "07"
    timestamps: ["15:00"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["09:04", "10:41"]
---
# Data Parallelism

The simplest distributed training strategy: replicate the full model on each GPU, distribute different data batches to each replica, compute gradients independently, then synchronize via all-reduce mean. Scales linearly but limited by batch size degrading generalization.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 07**
- **mit-6s191 Lecture 09**

## Related Concepts

- [[FSDP/ZeRO]] (enables) — ZeRO removes DP's redundancy by sharding states
- [[Tensor Parallelism]] (composes) — DP and model parallelism are combined, not either/or
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[FSDP]] (extended by) — FSDP adds sharding on top of the data parallel baseline.
