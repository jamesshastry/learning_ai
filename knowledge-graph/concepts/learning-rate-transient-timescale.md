---
aliases: []
tags: [lr-schedule, weight-decay]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["04:09", "04:29", "07:19"]
---
# Learning Rate Transient Timescale

After an LR change, the effect on the loss lasts about $1/(\eta\lambda_{wd})$ updates, the LR-times-weight-decay timescale of the optimizer (about 3,000 updates here). An intervention helps at first, then a penalty persists. It explains why a too-high start fixed at 3,750 is first ahead then behind, and why raising a too-low LR at 60% is worse than never.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Norm Equilibrium]] (related to) — The transient is the time the norm needs to re-equilibrate
- [[Learning Rate]] (related to) — Applies after any LR change
