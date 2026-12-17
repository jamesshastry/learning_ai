---
aliases: ["GAE"]
tags: [reinforcement-learning, credit-assignment, optimization, advantage-estimation, policy-gradients, bias-variance, variance-reduction]
type: concept
first_seen: cmu-agents-f26/11
sources:
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["18:26", "19:48", "21:14"]
  - course: cs224r
    lecture: "05"
    timestamps: ["37:55", "40:14", "41:14"]
  - course: cs234
    lecture: "07"
    timestamps: ["14:17", "18:00", "26:32", "28:25"]
  - course: cs312
    lecture: "19"
    timestamps: []
---
# Generalized Advantage Estimation

An advantage estimator that takes an exponentially weighted average of all k-step advantage estimators, which collapses to the sum of (gamma*lambda)^l times one-step TD errors. Lambda equal to 0 gives the one-step TD advantage (high bias, low variance) and lambda equal to 1 the Monte Carlo advantage (low bias, high variance). PPO uses a truncated version of the sum so it can update every T steps.

## Key Points from Sources

- **cmu-agents-f26 Lecture 11**
- **cs224r Lecture 05**
- **cs234 Lecture 07**
- **cs312 Lecture 19**

## Related Concepts

- [[Value Function]] (related to) — PPO uses GAE from a learned critic as its reward weight.
- [[Advantage Function]] (related to) — Estimator for A
- [[PPO]] (component of) — Trick 3 of PPO
- [[TD Error]] (uses) — The estimator is a discounted sum of one-step TD errors
- [[N-Step Return]] (composes) — Weighted average of all k-step advantage estimators
- [[Bias-Variance Tradeoff]] (related to) — Lambda trades bias against variance
- [[Bootstrapping in RL]] (uses) — Applies it at any horizon
- [[Discount Factor]] (related to) — Both down-weight far rewards, but discounting changes the objective
