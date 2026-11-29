---
aliases: ["slope formula", "finite difference", "finite difference approximation"]
tags: [derivative, discretization, finite-difference, numerical-methods]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["04:41", "05:05", "05:22"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["09:22", "09:44"]
---
# Finite Difference Method

A numerical technique that approximates derivatives at a grid point using values at neighboring points; the second-order second derivative uses (point in front minus twice the current point plus point behind) divided by the step size squared.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 44**

## Related Concepts

- [[Euler Method]] (prerequisite for) — The Euler formula replaces the derivative in dy/dt = f with this slope estimate.
- [[Time-Stepping Scheme]] (part of) — Every time-stepping scheme is built on how it approximates the derivative.
- [[Spatial Grid]] (related to) — Neighboring grid points supply the values used in the difference formula.
- [[Discretized Laplacian]] (prerequisite for) — Applying finite differences in x and y builds the discretized Laplacian.
