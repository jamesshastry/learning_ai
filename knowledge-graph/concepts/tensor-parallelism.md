---
aliases: ["TP", "Intra-Layer Parallelism"]
tags: [systems, distributed-training, parallelism, training]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["58:01", "01:00:28", "01:01:15"]
  - course: cs336
    lecture: "08"
    timestamps: ["15:00"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["24:27", "26:20"]
---
# Tensor Parallelism

A model-parallel technique that splits individual matrix multiplications across devices. Attention heads are independent and can go on separate devices before their outputs are combined. FFN weight matrices are partitioned (one along rows, the next along columns) so the chained matmuls proceed without intermediate gathers.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 08**
- **mit-6s191 Lecture 09**

## Related Concepts

- [[5D Parallelism]] (part of) — One of the five parallelism dimensions
- [[Pipeline Parallelism]] (contrasts with) — TP splits within a layer; PP splits across layers
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Pipeline Parallelism]] (complements) — TP splits within layers; PP splits across layers.
