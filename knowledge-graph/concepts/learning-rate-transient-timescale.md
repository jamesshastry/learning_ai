---
aliases: []
tags: [lr-schedule, weight-decay]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Learning Rate Transient Timescale

After an LR change, the loss effect decays over about $1/(\eta\lambda_{wd})$ updates, roughly 3,333 for $\eta=.003$ and weight decay .1. It explains why fixing a wrong peak LR late is costly and why a too-high start is first ahead and then behind.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Norm Equilibrium]] (related to) — The transient is the time the norm needs to re-equilibrate
- [[Learning Rate]] (related to) — Applies after any LR change
