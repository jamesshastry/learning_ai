---
aliases: ["center difference", "central difference scheme", "central difference", "second-order center difference", "finite difference scheme", "centered difference", "Center-Difference Formula", "Center Difference Formula"]
tags: [central-difference, finite-differences, center-difference, spatial-discretization, finite-difference, discretization]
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
    lecture: "49"
    timestamps: ["04:03"]
  - course: scientific-computing
    lecture: "50"
    timestamps: ["01:24"]
---
# Center Difference Discretization

A second-order finite-difference approximation of the second derivative that uses minus two times the current point plus one times each neighboring point (x+delta x and x-delta x), divided by delta x squared.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 17**
- **scientific-computing Lecture 49**
- **scientific-computing Lecture 50**

## Related Concepts

- [[Finite Difference Approximation]] (part of) — A symmetric special case of the finite difference family.
- [[Forward and Backward Difference]] (contrasts with) — Central uses both sides while forward/backward use only one side.
- [[Taylor Series Error Analysis]] (related to) — Second- and fourth-order variants differ in how error scales with DX.
- [[Chebyshev Differentiation Matrix]] (composes) — Its -2, 1, 1 stencil forms the diagonal and off-diagonals of the matrix.
- [[Spatial Discretization]] (example of) — A concrete way to discretize a spatial derivative on a grid.
- [[Leapfrog Scheme]] (composes) — Leapfrog 22 uses center differences in both time and space.
