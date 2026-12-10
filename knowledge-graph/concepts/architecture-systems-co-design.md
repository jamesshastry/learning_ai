---
aliases: []
tags: [systems, architecture]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["32:03", "32:27"]
---
# Architecture-Systems Co-Design

The idea that an architecture must be good and also fit the hardware. LSTMs and GRUs are serial in both forward and backward passes, which leaves GPUs idle, and this is one of two reasons they fell out of use. Attention's quadratic cost and the parallel form of linear attention are judged by the same standard.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Linear Attention]] (enables) — The motivation for linear-time, parallel-trainable mixers
- [[Hybrid Attention Models]] (related to) — Hybrids trade capacity for serving cost
