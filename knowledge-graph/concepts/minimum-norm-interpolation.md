---
aliases: ["min-norm interpolator", "implicit regularization"]
tags: [optimization, generalization, implicit-bias]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Minimum-Norm Interpolation

When p > n, many weight vectors fit the training data exactly. Gradient descent from zero converges to the smallest-norm one, an inductive bias of the algorithm (implicit regularization). This bias is what lets overparameterized models generalize in the linear example.

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Double Descent]] (enables) — Explains the second descent
- [[Stochastic Gradient Descent]] (component of) — Gradient-based training supplies the bias
