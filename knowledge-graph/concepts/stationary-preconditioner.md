---
aliases: []
tags: [optimization, preconditioning, adaptive-optimizers]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["52:12", "53:54", "54:15"]
---
# Stationary Preconditioner

The preconditioner RMSProp settles to, $\bar P=\sqrt{\bar\nu}/\eta$. It solves $\min\ \mathrm{trace}(P)+\eta^{-2}\|\nabla L\|^2_{P^{-1}}$ over diagonal $P\succeq0$ subject to $H\preceq2P$. The constraint keeps every direction stable, and the trace term makes step sizes as large as possible. Without the second term and the diagonal limit the answer is the Hessian itself. The second term slows training.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[RMSProp]] (part of) — Describes what RMSProp computes in the long run
- [[Sharpness]] (related to) — Stability constraint on the Hessian
