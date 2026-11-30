---
aliases: ["meshgrid", "discretization", "XY domain", "domain discretization", "spatial discretization", "grid discretization", "Mesh Grid"]
tags: [matplotlib, 3d-plotting, numpy, data, discretization, boundary-value-problems, numerical-methods]
type: concept
first_seen: scientific-computing/31
sources:
  - course: scientific-computing
    lecture: "31"
    timestamps: ["10:22"]
  - course: scientific-computing
    lecture: "33"
    timestamps: ["02:18"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["04:49", "06:19"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["03:29", "17:47"]
---
# Discretization

The process of replacing a continuous differential equation and its domain with values at discrete grid points and finite-difference derivative formulas, turning the BVP into a solvable algebraic system.

## Key Points from Sources

- **scientific-computing Lecture 31**
- **scientific-computing Lecture 33**
- **scientific-computing Lecture 40**
- **scientific-computing Lecture 44**

## Related Concepts

- [[Surface Plot]] (prerequisite for) — Supplies the coordinate arrays that surface and contour plots require.
- [[Frame]] (prerequisite for) — The spatial grid is set up before evaluating and plotting each frame.
- [[Solving Ax = b]] (prerequisite for) — Discretizing and collecting like terms produces the Ax = b system.
- [[Boundary Conditions]] (related to) — Discretization fixes the first and last grid points to the known boundary values.
- [[Collocation Grid]] (composes) — Discretization chops the domain into a finite grid of collocation points.
- [[Matrix Multiplication as Differentiation]] (prerequisite for) — Once data is discretized, taking derivatives becomes matrix multiplication.
