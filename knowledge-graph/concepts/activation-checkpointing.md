---
aliases: ["recomputation", "gradient checkpointing", "selective activation checkpointing", "rematerialization", "Gradient Checkpointing", "Rematerialization"]
tags: [systems, training, memory, optimization, distributed-training]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["42:21", "43:06", "44:13"]
  - course: cmu-agents-f26
    lecture: "12"
    timestamps: ["21:34", "22:26"]
  - course: cs336
    lecture: "02"
    timestamps: ["01:13:23", "01:15:56"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["13:29", "14:53"]
---
# Activation Checkpointing

Discarding large intermediate results after the forward pass and recomputing them during the backward pass when gradients need them. The lecture presents it in FlashAttention's backward pass: recomputing attention scores in SRAM beats reading a huge stored matrix from slow HBM, so extra compute yields lower runtime.

## Key Points from Sources

- **cme295 Lecture 05**
- **cmu-agents-f26 Lecture 12**
- **cs336 Lecture 02**
- **mit-6s191 Lecture 09**

## Related Concepts

- [[Flash Attention]] (part of) — FlashAttention's backward pass recomputes the attention matrix
- [[Arithmetic Intensity]] (related to) — Worth it when memory movement, not compute, is the bottleneck
- [[Inference-Trainer Split]] (part of) — It addresses memory needs that inference does not have.
- [[Gradient Accumulation]] (related to) — Both are memory-saving techniques that trade compute or latency for memory
- [[Pipeline Parallelism]] (complements) — Often used together with pipeline parallelism for large model training.
