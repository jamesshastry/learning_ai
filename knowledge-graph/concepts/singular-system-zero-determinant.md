---
aliases: ["determinant zero", "singular matrix", "infinite solutions"]
tags: [linear-algebra, well-posedness]
type: concept
first_seen: scientific-computing/48
sources:
  - course: scientific-computing
    lecture: "48"
    timestamps: ["02:38", "02:56"]
---
# Singular System (Zero Determinant)

A linear system Ax = b whose matrix has determinant zero, meaning it has either no solution or an infinite number of solutions and cannot be reliably solved computationally.

## Key Points from Sources

- **scientific-computing Lecture 48**

## Related Concepts

- [[Poisson Equation with Periodic Boundaries]] (example of) — Discretizing this equation yields a matrix A with determinant zero.
- [[Diagonal Pinning Fix]] (prerequisite for) — The zero determinant is the problem the pinning fix resolves.
