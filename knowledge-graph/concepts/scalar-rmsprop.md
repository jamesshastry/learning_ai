---
aliases: []
tags: [optimization, adaptive-optimizers]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["36:41", "40:35", "45:05"]
---
# Scalar RMSProp

The simplest adaptive optimizer: keep one EMA $\nu$ of the squared gradient norm (decay $\beta_2$) and divide every step by $\sqrt{\nu}$, with one number for all parameters. It has two stabilizing forces: oscillation lowers sharpness, and oscillation grows $\nu$, which shrinks the step. Larger $\beta_2$ weakens the second force and leads to lower final sharpness.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[RMSProp]] (prerequisite for) — Analyzed first, then extended per coordinate
- [[Effective Sharpness]] (related to) — Its effective sharpness settles at 2
