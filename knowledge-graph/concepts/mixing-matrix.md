---
aliases: ["mixing coefficients", "Aij", "matrix A", "2x2 mixing matrix", "mixing matrix approximation"]
tags: [mixing-matrix, linear-algebra, signal-separation]
type: concept
first_seen: scientific-computing/89
sources:
  - course: scientific-computing
    lecture: "89"
    timestamps: ["01:14", "03:15", "09:45"]
  - course: scientific-computing
    lecture: "90"
    timestamps: ["02:24", "03:20", "11:03"]
  - course: scientific-computing
    lecture: "91"
    timestamps: ["01:11"]
  - course: scientific-computing
    lecture: "92"
    timestamps: ["03:10", "03:55"]
---
# Mixing Matrix

The unknown matrix A whose coefficients Aij describe how independent source signals are linearly combined to produce the observed recordings; recovering it lets you estimate the original signals.

## Key Points from Sources

- **scientific-computing Lecture 89**
- **scientific-computing Lecture 90**
- **scientific-computing Lecture 91**
- **scientific-computing Lecture 92**

## Related Concepts

- [[Independent Component Analysis]] (part of) — Estimating the mixing matrix is the central step of ICA.
- [[Singular Value Decomposition]] (related to) — Estimation of the mixing matrix is motivated by the SVD.
- [[Singular Value Decomposition]] (composes) — Any mixing matrix A can be decomposed by the SVD into rotation, stretch, rotation.
- [[Blind Source Separation]] (related to) — Its reconstruction is the objective of the separation problem.
- [[Blind Source Separation]] (prerequisite for) — Estimating and undoing this matrix is the core of the separation.
- [[Statistical Independence]] (related to) — Mixing assumes the underlying source signals are statistically independent.
- [[Independent Component Analysis]] (related to) — Estimating the mixing matrix is the goal of ICA.
- [[FastICA]] (related to) — FastICA's converged iteration produces an approximation to the mixing matrix.
