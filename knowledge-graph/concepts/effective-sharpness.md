---
aliases: []
tags: [optimization, adaptive-optimizers, sharpness]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Effective Sharpness

For Scalar RMSProp, the quantity $\eta S/\sqrt{\nu_t}$ that governs stability, since the real step size is $\eta/\sqrt{\nu_t}$. It stabilizes around 2 in the adaptive-optimizer version of the edge of stability.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[RMSProp]] (component of) — Defined through the second-moment normalization
- [[Edge of Stability]] (related to) — Adaptive analogue of the 2/eta threshold
