---
aliases: ["center difference", "central difference scheme", "central difference", "centered difference"]
tags: [central-difference, finite-differences, center-difference, discretization]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["07:43", "13:07"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["02:29", "03:47"]
  - course: scientific-computing
    lecture: "50"
    timestamps: ["01:24"]
---
# Center Difference Discretization

A finite difference formula using neighbors symmetrically on both sides of a point; the second-order first-derivative form is (f(t+Δt) - f(t-Δt))/(2Δt), and using more neighbors raises the order of accuracy.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 17**
- **scientific-computing Lecture 50**

## Related Concepts

- [[Finite Difference Approximation]] (part of) — A symmetric special case of the finite difference family.
- [[Forward and Backward Difference]] (contrasts with) — Central uses both sides while forward/backward use only one side.
- [[Order of Accuracy]] (related to) — Second- and fourth-order variants differ in how error scales with DX.
- [[Forward Difference Discretization]] (contrasts with) — Uses both neighbors symmetrically rather than only the point in front.
- [[Leapfrog 22]] (composes) — Leapfrog 22 uses center differences in both time and space.
