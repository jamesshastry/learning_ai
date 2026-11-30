---
aliases: ["smooth L1 loss"]
tags: [optimization, reinforcement-learning]
type: concept
first_seen: cs224r/T1
sources:
  - course: cs224r
    lecture: "T1"
    timestamps: ["39:10", "39:18"]
---
# Huber Loss

An interpolation between L1 and L2 loss. Large errors are penalized linearly so outliers do not dominate, while near the target the loss is quadratic for precise convergence. Used as an alternative to MSE for TD regression, together with gradient clipping.

## Key Points from Sources

- **cs224r Lecture T1**

## Related Concepts

- [[Gradient Clipping]] (related to) — Both tame large TD gradients
