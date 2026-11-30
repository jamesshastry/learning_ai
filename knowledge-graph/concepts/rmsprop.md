---
aliases: ["Root Mean Square Propagation"]
tags: [optimization, adaptive-optimizers]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# RMSProp

An adaptive optimizer that divides the gradient by the square root of an EMA of squared gradients. Equivalent to Adam without momentum, it acts as diagonal preconditioning that keeps the effective step near $2/S$ and also reduces sharpness, though it is purely first-order.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Stationary Preconditioner]] (uses) — Its equilibrium preconditioner solves a convex program
- [[Effective Sharpness]] (uses) — Stability measured in effective sharpness
- [[Learning Rate]] (related to) — LR changes step size only indirectly
