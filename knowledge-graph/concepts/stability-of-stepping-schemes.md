---
aliases: ["stability of a scheme", "numerical stability", "stable schemes", "stability", "stability properties", "stable scheme"]
tags: [stability-region, time-stepping, stability, scheme-selection, numerical-methods]
type: concept
first_seen: scientific-computing/36
sources:
  - course: scientific-computing
    lecture: "36"
    timestamps: ["15:46", "16:39"]
  - course: scientific-computing
    lecture: "49"
    timestamps: ["00:50", "15:24"]
  - course: scientific-computing
    lecture: "50"
    timestamps: ["00:43"]
  - course: scientific-computing
    lecture: "51"
    timestamps: ["00:06", "09:24"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["00:37", "00:59"]
---
# Stability of Stepping Schemes

The property of a numerical scheme whereby the computed solution does not blow up to infinity as it is marched forward in time; it is the primary consideration when choosing a scheme, since an unstable scheme cannot be used at all.

## Key Points from Sources

- **scientific-computing Lecture 36**
- **scientific-computing Lecture 49**
- **scientific-computing Lecture 50**
- **scientific-computing Lecture 51**
- **scientific-computing Lecture 52**

## Related Concepts

- [[Stability Region]] (composes) — Stability conditions map out the region of parameters where the scheme is stable.
- [[Euler Scheme]] (related to) — Forward Euler is stable only when |1 + lambda*delta t| is less than one.
- [[Accuracy]] (related to) — Both stability and accuracy are the primary considerations for a scheme.
- [[Spatial Discretization]] (related to) — The grid spacing delta x constrains the time step needed for stability.
- [[CFL Number]] (related to) — The CFL number is a key determinant of stability.
- [[One-Way Wave Equation]] (related to) — Different PDE classes require different schemes for stability.
- [[von Neumann Analysis]] (related to) — von Neumann analysis is the standard method for quantifying stability.
- [[CFL Condition]] (related to) — Stability is often guaranteed only when the CFL number stays below a threshold.
- [[Numerical Artifact]] (related to) — The most dangerous instabilities appear as plausible but false physics.
