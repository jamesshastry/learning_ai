---
aliases: ["score function policy gradient", "likelihood ratio gradient estimator"]
tags: [reinforcement-learning, derivation]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["37:35", "40:10", "45:31", "55:05"]
---
# Likelihood Ratio Policy Gradient

The gradient of V(theta) = sum_tau P(tau; theta) R(tau) is rewritten by multiplying and dividing by P to give sum_tau P R grad log P. This can be estimated from m sampled trajectories as (1/m) sum R(tau_i) grad log P(tau_i; theta). Expanding log P makes the initial-state and dynamics terms vanish, leaving only the sum of score functions, so no dynamics model is needed and the reward need not be differentiable.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Log-Derivative Trick]] (uses) — grad log f = grad f / f is the key step
- [[Score Function]] (uses) — Only score function terms remain after the dynamics drop out
- [[REINFORCE]] (prerequisite for) — Adding temporal structure to this estimator gives REINFORCE
