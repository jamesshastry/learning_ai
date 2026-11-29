---
aliases: ["LU factorization", "LU", "Gaussian elimination", "direct solve", "N squared baseline"]
tags: [lu-decomposition, factorization, linear-algebra, elimination, computational-cost]
type: concept
first_seen: scientific-computing/09
sources:
  - course: scientific-computing
    lecture: "09"
    timestamps: ["01:02"]
  - course: scientific-computing
    lecture: "26"
    timestamps: ["03:14", "09:32"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["15:23"]
---
# LU Decomposition

A method that factors a matrix a into a product of a lower-triangular matrix L and an upper-triangular matrix U, so that solving ax = b reduces to two cheap triangular solves and repeated solves become much faster.

## Key Points from Sources

- **scientific-computing Lecture 09**
- **scientific-computing Lecture 26**
- **scientific-computing Lecture 47**

## Related Concepts

- [[Factorization]] (example of) — LU is a specific factorization of a matrix into triangular factors.
- [[Gaussian Elimination]] (related to) — LU is built using the same elimination structure as Gaussian elimination.
- [[Pivoting]] (related to) — Simplex pivoting reuses LU-style elimination and factor storage.
- [[Iterative Solvers]] (contrasts with) — Iterative solvers aim to be faster than LU's N squared cost.
