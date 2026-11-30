---
aliases: ["AWR"]
tags: [offline-rl, imitation-learning]
type: concept
first_seen: cs224r/07
sources:
  - course: cs224r
    lecture: "07"
    timestamps: ["33:44", "41:30", "49:33"]
---
# Advantage-Weighted Regression

Weighted imitation that maximizes $\log\pi_\theta(a|s)\exp(A(s,a)/\alpha)$ on dataset actions, with advantages estimated for the behavior policy, for example Monte Carlo return minus a fitted V. It approximates a KL-constrained policy improvement. It is simple and avoids OOD actions, but improvement over the data is limited.

## Key Points from Sources

- **cs224r Lecture 07**

## Related Concepts

- [[Advantage Function]] (uses) — Exponentiated advantages weight each transition
- [[KL Divergence]] (related to) — Approximates a KL-constrained objective toward the behavior policy
- [[Advantage-Weighted Actor-Critic]] (prerequisite for) — AWAC adds TD-fit Q
