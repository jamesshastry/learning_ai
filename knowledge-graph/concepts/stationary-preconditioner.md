---
aliases: []
tags: [optimization, preconditioning, adaptive-optimizers]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
---
# Stationary Preconditioner

RMSProp's equilibrium preconditioner $\bar P=\sqrt{\bar\nu}/\eta$, equal to the solution of $\min\ \mathrm{trace}(P)+\eta^{-2}\|\nabla L\|^2_{P^{-1}}$ over diagonal $P\succeq0$ subject to $H\preceq2P$. Dropping the diagonal constraint recovers Hessian preconditioning $\tfrac12H$, and the second term acts to slow training.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[RMSProp]] (component of) — Describes what RMSProp is computing at equilibrium
- [[Sharpness]] (uses) — Local stability constraint on the Hessian
