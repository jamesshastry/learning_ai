---
aliases: []
tags: [lr-schedule, effective-learning-rate]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["05:35", "05:49", "06:00"]
---
# Implicit Cooldown

When a run with a too-high LR is set back to the right LR, its weight norm is still large, so its effective LR is smaller than the nominal one. The model sees this as a cooldown and gains for a while (ahead at update 5,000), until the correct run's real cooldown overtakes it.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Effective Learning Rate]] (related to) — Caused by the gap between nominal and effective LR
- [[Weight Norm Equilibrium]] (related to) — The norm has not yet shrunk to its new level
