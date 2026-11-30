---
aliases: ["microbatching", "micro-batching"]
tags: [training, memory, optimization]
type: concept
first_seen: cs312/02
sources:
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs336
    lecture: "02"
    timestamps: ["01:12:31"]
---
# Gradient Accumulation

Split a logical batch into M microbatches, sum (average) their gradients and apply clipping and the optimizer step once. Each microbatch loss is divided by M before backward. It lowers peak activation memory but need not be faster or bitwise equal to one large batch.

## Key Points from Sources

- **cs312 Lecture 02**
- **cs336 Lecture 02**

## Related Concepts

- [[Gradient Clipping]] (prerequisite for) — Clipping happens after all microbatches accumulate
- [[Activation Checkpointing]] (related to) — Both reduce memory pressure during training
