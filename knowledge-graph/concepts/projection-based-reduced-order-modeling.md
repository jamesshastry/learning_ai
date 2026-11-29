---
aliases: ["ROM", "reduced order modeling", "proxy model", "surrogate model", "model reduction", "reduced order model", "model order reduction", "rank-r approximation", "low-rank subspace", "reduced-order modeling"]
tags: [reduced-order-modeling, model-reduction, surrogate-models, low-rank-subspace, galerkin-projection, reduced-order-models, projection, pod, surrogate-modeling, low-rank-approximation]
type: concept
first_seen: scientific-computing/101
sources:
  - course: scientific-computing
    lecture: "101"
    timestamps: ["00:38", "08:22", "16:21"]
  - course: scientific-computing
    lecture: "102"
    timestamps: ["01:18", "12:07", "12:26"]
  - course: scientific-computing
    lecture: "103"
    timestamps: ["00:44", "18:26"]
  - course: scientific-computing
    lecture: "104"
    timestamps: ["00:11", "00:49", "01:27"]
  - course: scientific-computing
    lecture: "105"
    timestamps: ["00:31", "01:20", "14:05"]
  - course: scientific-computing
    lecture: "106"
    timestamps: ["00:17", "00:33", "00:54"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["08:30", "11:46", "12:53"]
---
# Projection-Based Reduced Order Modeling

A surrogate that describes a complex, high-dimensional dynamical system in terms of a few variables and terms, making many-query tasks such as control, uncertainty quantification, parametric analysis, and design computationally tractable. Standard ROMs assume constant, known parameters and carry no feedback signal from the system.

## Key Points from Sources

- **scientific-computing Lecture 101**
- **scientific-computing Lecture 102**
- **scientific-computing Lecture 103**
- **scientific-computing Lecture 104**
- **scientific-computing Lecture 105**
- **scientific-computing Lecture 106**
- **scientific-computing Lecture 81**

## Related Concepts

- [[Galerkin Projection]] (enabled by) — ROMs are built by projecting the full PDE onto a chosen low-dimensional basis
- [[Modal Expansion]] (extends) — a ROM is a modal expansion truncated at r modes instead of n
- [[Galerkin Projection]] (component of) — Projection of the PDE onto the basis produces the ROM evolution equations.
- [[Proper Orthogonal Decomposition]] (enabled by) — POD supplies the optimal basis the ROM is built on.
- [[Monte Carlo Statistics]] (enables) — A cheap proxy model makes statistical sampling feasible where the full model cannot be sampled.
- [[Continuous Formulation of POD]] (enabled by) — POD supplies the subspace onto which the ROM projects
- [[Trapezoid Rule Equivalence]] (contrasts with) — standard ROM implementations hide a trapezoid-rule assumption
- [[Snapshot Correlation Matrix]] (composes) — Builds its low-rank subspace from correlations across solution snapshots.
- [[Invariance]] (contrasts with) — Symmetries and invariances break the low-rank assumption the method relies on.
- [[Parametric SHRED]] (extends) — SHRED is proposed as a ROM that removes the known-parameter and no-feedback limitations.
- [[Proper Orthogonal Decomposition]] (composes) — POD supplies the reduced basis used by classical ROMs and by compressive SHRED.
- [[Singular Value Decomposition]] (example of) — The SVD provides the guaranteed best low-rank approximation.
- [[Dominant Modes]] (related to) — The approximation is a projection onto the dominant modes.
