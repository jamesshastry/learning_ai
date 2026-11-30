---
aliases: ["GAE"]
tags: [reinforcement-learning, advantage-estimation, policy-gradients, bias-variance]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["37:55", "40:14", "41:14"]
  - course: cs234
    lecture: "07"
    timestamps: ["14:17", "18:00", "26:32", "28:25"]
---
# Generalized Advantage Estimation

An advantage estimator that takes an exponentially weighted average of all k-step advantage estimators, which collapses to the sum of (gamma*lambda)^l times one-step TD errors. Lambda equal to 0 gives the one-step TD advantage (high bias, low variance) and lambda equal to 1 the Monte Carlo advantage (low bias, high variance). PPO uses a truncated version of the sum so it can update every T steps.

## Key Points from Sources

- **cs224r Lecture 05**
- **cs234 Lecture 07**

## Related Concepts

- [[Advantage Function]] (related to) — Estimator for A
- [[PPO]] (component of) — Trick 3 of PPO
- [[TD Error]] (uses) — The estimator is a discounted sum of one-step TD errors
- [[N-Step Return]] (composes) — Weighted average of all k-step advantage estimators
- [[Bias-Variance Tradeoff]] (related to) — Lambda trades bias against variance
