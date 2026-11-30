---
aliases: ["Dyna-Q", "Dyna architecture"]
tags: [model-based-rl, q-learning, sample-efficiency, dyna]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Dyna

An online RL algorithm (Sutton 1990) that integrates model learning with model-free RL. After each real step, the learned model generates K synthetic transitions (s, a, s', r) which are used to update a model-free value function. Improves sample efficiency by extracting K virtual updates per real experience.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Model-Based Policy Optimization]] (related to) — Dyna uses short (often 1-step) model rollouts from buffer states
- [[Compounding Error]] (related to) — Short rollouts in Dyna limit compounding error
- [[Backpropagation Through Dynamics]] (contrasts with) — Dyna uses model-free RL on synthetic data; no gradient through dynamics
