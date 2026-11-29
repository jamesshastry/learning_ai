---
aliases: ["interpolation vs extrapolation", "subspace breakdown", "generalization error", "generalization"]
tags: [reduced-order-modeling, extrapolation, low-rank-subspace, generalization]
type: concept
first_seen: scientific-computing/102
sources:
  - course: scientific-computing
    lecture: "102"
    timestamps: ["08:13", "08:26", "26:56", "27:17"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["00:40", "15:08"]
---
# Data-Dependence of the POD Basis

The POD basis is optimal only for the data used to construct it. Symmetric training data yields exclusively symmetric modes, and simulating outside the training regime is extrapolation, so the subspace eventually breaks down and must be regenerated.

## Key Points from Sources

- **scientific-computing Lecture 102**
- **scientific-computing Lecture 30**

## Related Concepts

- [[Proper Orthogonal Decomposition]] (contrasts with) — It is the principal limitation of POD's optimality guarantee.
- [[Neural Network as Curve Fitting]] (part of) — Describes the generalization behavior of a fitted neural network.
- [[Train-Test Split]] (related to) — Training and test regions are separated to probe interpolation vs. extrapolation.
