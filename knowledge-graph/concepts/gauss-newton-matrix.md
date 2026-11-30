---
aliases: []
tags: [hessian, second-order]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Gauss-Newton Matrix

The first term of the Hessian decomposition, $\nabla_\theta f^\top \nabla_z^2 L\, \nabla_\theta f$, which keeps curvature with respect to model outputs rather than parameters. It is positive semidefinite, differs from the Hessian in eigenvalues, and agrees with it at minima. Full Gauss-Newton training accelerates convergence per step at extra compute per step.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Second-Order Optimization]] (enables) — Safe preconditioner
- [[Hessian Spectrum]] (related to) — Dominant part mostly agrees empirically
