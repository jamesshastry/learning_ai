---
aliases: ["causality in policy gradients"]
tags: [reinforcement-learning, variance-reduction]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["58:33", "01:02:07", "01:03:06"]
---
# Temporal Structure in Policy Gradients

Future actions cannot affect past rewards, so the score function at step t only needs to be weighted by rewards from t onward (the return-to-go G_t) instead of the whole trajectory reward. The estimator stays unbiased while variance falls because fewer reward terms multiply each score function.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Reward-to-Go]] (related to) — Same idea, using G_t as the weight
- [[Policy Gradient Variance]] (enables) — Reduces variance without bias
- [[REINFORCE]] (prerequisite for) — Yields the REINFORCE update
