---
aliases: ["continuous POD", "continuous-variable POD"]
tags: [pod, reduced-order-models, continuous-formulation, optimization]
type: concept
first_seen: scientific-computing/104
sources:
  - course: scientific-computing
    lecture: "104"
    timestamps: ["00:05", "03:57", "10:03"]
---
# Continuous Formulation of POD

Posing proper orthogonal decomposition directly on the PDE field u(x,t) by minimizing the time-averaged L2 projection error (1/T)∫₀ᵀ ‖u − ⟨u, ψ⟩ψ‖ dt subject to ‖ψ‖ = 1, rather than on discrete snapshots. It is the formulation used by Lumley, Holmes and others.

## Key Points from Sources

- **scientific-computing Lecture 104**

## Related Concepts

- [[Snapshot POD]] (contrasts with) — same optimization posed over continuous integrals instead of discrete snapshots
- [[Inner Product Correlation]] (enabled by) — projections in the continuous setting are computed with the L2 inner product
- [[Trapezoid Rule Equivalence]] (enables) — discretizing its time integral is what recovers the snapshot method
