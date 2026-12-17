---
aliases: ["RLOO"]
tags: [variance-reduction, policy-gradients]
type: concept
first_seen: cs312/19
sources:
  - course: cs312
    lecture: "19"
    timestamps: []
---
# REINFORCE Leave-One-Out

The simplest advantage estimator in the lecture. Roll out the same input K times, then use the average return of the other K-1 trajectories as the baseline for each one. It needs no value function, but Monte Carlo baselines may still vary too much.

## Key Points from Sources

- **cs312 Lecture 19**

## Related Concepts

- [[REINFORCE]] (example of) — Leave-one-out baseline variant
- [[Value Function]] (contrasts with) — Sampled baseline instead of a learned one
