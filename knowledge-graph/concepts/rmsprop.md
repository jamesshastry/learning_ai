---
aliases: ["Root Mean Square Propagation"]
tags: [optimization, adaptive-optimizers]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["49:27", "50:58", "51:54"]
---
# RMSProp

An adaptive optimizer that divides each coordinate of the gradient by the square root of an EMA of its squared values. It is Adam without momentum and acts as diagonal preconditioning $P=\mathrm{diag}(\sqrt{\nu})/\eta$. It keeps the effective step near $2/S$ and also lowers sharpness, though it is purely first-order. In it, a larger learning rate helps mainly by adding sharpness reduction.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Stationary Preconditioner]] (related to) — Its long-run preconditioner solves a convex problem
- [[Effective Sharpness]] (related to) — Stability measured in effective sharpness
- [[Learning Rate]] (related to) — Learning rate changes step size only indirectly
