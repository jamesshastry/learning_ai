---
aliases: ["score function gradient"]
tags: [reinforcement-learning, policy-gradients]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["48:15", "48:32", "52:54"]
---
# Score Function

The derivative of the log of a parameterized probability, here grad_theta log pi_theta(a|s). For many policy classes it is easy to compute in closed form, and for deep networks autodiff computes it. The policy gradient is a sum of score functions weighted by return.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Softmax Policy]] (related to) — Score is phi minus the expected feature
- [[Gaussian Policy]] (related to) — Score is (a - mu) phi / sigma squared
- [[Likelihood Ratio Policy Gradient]] (component of) — The building block of the estimator
