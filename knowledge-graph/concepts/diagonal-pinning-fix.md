---
aliases: ["pinning the constant", "changing a diagonal entry"]
tags: [numerical-methods, well-posedness]
type: concept
first_seen: scientific-computing/48
sources:
  - course: scientific-computing
    lecture: "48"
    timestamps: ["04:05", "04:33"]
---
# Diagonal Pinning Fix

A one-line remedy for a singular Poisson system that changes a single corner diagonal entry (e.g. -4 to 0, 3, or 10), pinning the arbitrary constant and making the determinant nonzero and the matrix better conditioned.

## Key Points from Sources

- **scientific-computing Lecture 48**

## Related Concepts

- [[Singular System (Zero Determinant)]] (related to) — Directly resolves the zero-determinant problem.
- [[FFT Fast Poisson Solver]] (related to) — Analogous to the small-perturbation fix used in the FFT solver.
