---
aliases: ["Lagrange polynomials", "Lagrange coefficient function", "lagrange polynomials", "N_i coefficients", "shape functions", "Lagrange Polynomial"]
tags: [lagrange-polynomials, interpolation]
type: concept
first_seen: scientific-computing/20
sources:
  - course: scientific-computing
    lecture: "20"
    timestamps: ["03:32", "05:23", "06:34"]
  - course: scientific-computing
    lecture: "62"
    timestamps: ["19:57", "20:34", "23:24"]
---
# Lagrange Polynomial Coefficients

A compact, indicator-function-style representation (N_i, N_j, ...) that equals one at its own node and zero at others, allowing an element's interpolant to be written directly without solving; in 2D it involves the area S of the projected triangle.

## Key Points from Sources

- **scientific-computing Lecture 20**
- **scientific-computing Lecture 62**

## Related Concepts

- [[Indicator Function]] (composes) — Its coefficients are indicator functions equal to one at their own point and zero elsewhere.
- [[Polynomial Interpolation]] (example of) — Provides an efficient alternative to solving an N-by-N system for the coefficients.
- [[Finite Element Method]] (related to) — Provides a direct way to represent simplex elements without re-solving.
- [[Solving Ax = b]] (related to) — Equivalent to explicitly inverting the small linear system for the coefficients.
