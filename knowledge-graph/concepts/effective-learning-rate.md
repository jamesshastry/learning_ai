---
aliases: ["effective step size"]
tags: [optimization, learning-rate, norms]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["01:00:03", "01:01:09", "01:08:03"]
---
# Effective Learning Rate

For scale-invariant weights the angular step size is about $\eta/\|\theta\|_2^2$, so a growing norm silently shrinks the step. With a learning-rate schedule the norm lags its moving equilibrium and the effective LR falls below the nominal schedule. This costs the control over LR that assignment 1 showed is important.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Learning Rate]] (related to) — The nominal LR is modulated by the norm
- [[Hyperball Optimizer]] (prerequisite for) — Motivates pinning the norm
