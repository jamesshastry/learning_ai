---
aliases: []
tags: [reinforcement-learning, optimization]
type: concept
first_seen: cs224r/05
sources:
  - course: cs224r
    lecture: "05"
    timestamps: ["10:07", "27:53"]
---
# Importance-Weighted Surrogate Objective

An objective constructed so that its gradient equals the desired importance-weighted policy gradient, using pi * grad log pi = grad pi. It is passed to an autodiff framework to get gradients, and is an estimate of, not equal to, the true expected-return objective. Its form makes the policy's incentive (raise probability on positive advantages) easy to see.

## Key Points from Sources

- **cs224r Lecture 05**

## Related Concepts

- [[Importance Sampling Ratio]] (uses) — Ratio times advantage
- [[Clipped Surrogate Objective]] (prerequisite for) — PPO modifies this objective
