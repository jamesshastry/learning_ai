---
aliases: ["second-order center difference", "finite difference scheme"]
tags: [spatial-discretization, finite-difference]
type: concept
first_seen: scientific-computing/49
sources:
  - course: scientific-computing
    lecture: "49"
    timestamps: ["04:03"]
---
# Center Difference Formula

A second-order finite-difference approximation of the second derivative that uses minus two times the current point plus one times each neighboring point (x+delta x and x-delta x), divided by delta x squared.

## Key Points from Sources

- **scientific-computing Lecture 49**

## Related Concepts

- [[Differentiation Matrix]] (composes) — Its -2, 1, 1 stencil forms the diagonal and off-diagonals of the matrix.
- [[Spatial Discretization]] (example of) — A concrete way to discretize a spatial derivative on a grid.
