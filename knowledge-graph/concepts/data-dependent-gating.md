---
aliases: ["input-dependent gate"]
tags: [gating, sequence-models, recurrence, expressivity]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["22:43", "23:05"]
  - course: cs312
    lecture: "13"
    timestamps: ["27:32", "28:03", "29:02"]
---
# Data-Dependent Gating

Computing the write gate from the input instead of fixing it. A fixed write gate of 0 is terrible (no new input is read), and other fixed values (tuned jointly with LR) are close to each other but all much worse than the learned gate. Learned gates differ across layers and vary a lot, and at least half are near 0 or 1, so the model needs to sometimes write and sometimes not write at all.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs312 Lecture 13**

## Related Concepts

- [[Forget Gate]] (related to) — Main example in recurrent models
- [[Gated Attention]] (related to) — The same idea applied to attention
- [[Pre-Norm]] (contrasts with) — Variance control that does not depend on the data
- [[Gated Recurrent Unit]] (part of) — The write gate in a GRU
