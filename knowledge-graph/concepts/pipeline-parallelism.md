---
aliases: ["PP", "Model Parallelism by Depth"]
tags: [systems, distributed-training, parallelism, training]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:02:05", "01:02:44", "01:03:15"]
  - course: cs336
    lecture: "08"
    timestamps: ["15:00"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["22:00", "23:57"]
---
# Pipeline Parallelism

Splitting the model by layers so consecutive stages run on different devices, with activations passed forward and kept locally for the backward pass. Its main inefficiency is the pipeline bubble: devices sit idle while waiting for their turn in the forward or backward pass, and many scheduling strategies aim to reduce it.

## Key Points from Sources

- **cme295 Lecture 05**
- **cs336 Lecture 08**
- **mit-6s191 Lecture 09**

## Related Concepts

- [[Pipeline Bubble]] (related to) — Idle time inherent to stage-by-stage execution
- [[5D Parallelism]] (part of) — One of the five parallelism dimensions
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Tensor Parallelism]] (complements) — Pipeline parallel splits by depth; tensor parallel splits within layers.
