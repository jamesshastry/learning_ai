---
aliases: []
tags: [optimization, batch-size, scaling, training]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["24:42", "29:30", "30:30", "44:00"]
  - course: cs336
    lecture: "11"
    timestamps: ["15:00"]
---
# Critical Batch Size

The batch size beyond which increasing it stops cutting the number of steps to reach a target loss. In the NQM, the optimal LR grows about linearly with batch until it hits the $2/h$ stability limit, after which only the noise term shrinks. Momentum and preconditioning push the usable batch size further out.

## Key Points from Sources

- **cs312 Lecture 05**
- **cs336 Lecture 11**

## Related Concepts

- [[Maximum Stable Learning Rate]] (uses) — The curvature wall sets the transition
- [[Noisy Quadratic Model]] (example of) — Reproduced analytically by the NQM
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
