---
aliases: ["sparse representation", "sparse-diagonal matrix", "sparse diagonal matrix", "spdiags", "sparse component", "sparse piece"]
tags: [sparse-matrices, memory-footprint, performance, sparse-matrix, outliers]
type: concept
first_seen: scientific-computing/47
sources:
  - course: scientific-computing
    lecture: "47"
    timestamps: ["09:23", "09:48"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["04:09"]
  - course: scientific-computing
    lecture: "82"
    timestamps: ["02:30", "08:15"]
---
# Sparse Matrix

A matrix that is mostly zeros and is stored by keeping only its nonzero diagonals; a nine-diagonal n-by-n differentiation matrix needs only 9*n storage instead of order n squared.

## Key Points from Sources

- **scientific-computing Lecture 47**
- **scientific-computing Lecture 54**
- **scientific-computing Lecture 82**

## Related Concepts

- [[Solving Ax = b]] (part of) — Differentiation matrices from discretization are massively sparse.
- [[spdiags]] (related to) — Built with scipy.sparse spdiags by specifying diagonals and positions.
- [[Chebyshev Differentiation Matrix]] (composes) — Used to hold derivative matrices efficiently.
- [[Computational Performance]] (related to) — Reduces storage and improves performance at large scale.
- [[Outliers and Data Corruption]] (related to) — Isolates outliers and corrupt entries away from the clean data.
