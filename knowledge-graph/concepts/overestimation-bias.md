---
aliases: ["Q-value overestimation", "extrapolation error"]
tags: [q-learning, failure-mode]
type: concept
first_seen: cs4756/10
sources:
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Overestimation Bias

A systematic upward bias in Q-function approximation caused by applying the max operator to a noisy function estimator. The neural network extrapolates arbitrarily high values in unvisited state-action regions; taking the maximum actively selects these overestimated regions. The resulting overestimated targets then corrupt future training, creating a compounding feedback loop. Addressed by Double Q-learning and the clipped double-Q trick in SAC/TD3.

## Key Points from Sources

- **cs4756 Lecture 10**

## Related Concepts

- [[Double Q-Learning]] (addressed by) — Double Q-learning decouples selection and evaluation to break the feedback loop
- [[Soft Actor-Critic]] (addressed by) — SAC uses two critics and takes the minimum to mitigate overestimation
