---
aliases: ["L2-regularized regression"]
tags: [statistics, regularization]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Ridge Regression

Under a Gaussian prior w ~ N(0, tau^2 I), the Bayes-optimal estimator is w* = (X^T X + (sigma^2/tau^2) I)^{-1} X^T y. It is uniquely defined for all parameter counts. With the strength tuned, bias-variance and double descent go away and test loss improves monotonically with p.

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Regularization]] (example of) — Canonical explicit regularizer
- [[Weight Decay]] (related to) — Weight decay is the neural-network analogue of an L2 penalty
