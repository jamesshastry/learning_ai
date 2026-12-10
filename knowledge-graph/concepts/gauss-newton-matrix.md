---
aliases: []
tags: [hessian, second-order]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["30:49", "31:11", "33:01", "34:08"]
---
# Gauss-Newton Matrix

One term of the Hessian, $\nabla_\theta f^\top \nabla_z^2 L\, \nabla_\theta f$, where z is the pre-softmax output. It keeps only curvature with respect to the outputs, so all its eigenvalues are non-negative and the local quadratic never predicts unlimited loss decrease. A layer-wise version computes one block per layer and is much cheaper.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Second-Order Optimization]] (enables) — Safe preconditioner
- [[Hessian Spectrum]] (related to) — Dominant parts of the two spectra mostly agree
