---
aliases: ["Variance-Bias Tradeoff"]
tags: [theory, variance-reduction]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Bias-Variance Tradeoff

The fundamental tension in gradient estimation between bias (systematic error from approximations) and variance (noise from randomness). REINFORCE with Monte Carlo returns is unbiased but high variance; actor-critic with bootstrapped TD targets is biased (due to critic approximation error) but low variance (only one step of reward randomness). Both affect convergence: high variance causes unstable updates; high bias causes convergence to a suboptimal solution.

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[REINFORCE]] (related to) — REINFORCE is unbiased (no critic) but high variance (MC returns)
- [[Actor-Critic]] (related to) — Actor-critic reduces variance via the critic but introduces bias
- [[Bootstrapped Estimation]] (related to) — Bootstrapping is the source of bias in the actor-critic gradient estimate
