---
aliases: ["derivative matrix", "discretized derivative operator", "A matrix", "B matrix", "C matrix", "ABC matrices", "matrix A", "differentiation matrix A", "first derivative matrix", "second derivative matrix", "D of N", "D matrix", "CHB", "cheb", "differentiation matrix D", "chebyshev transform", "differentiation matrix", "wavenumber multiplication", "Derivative Matrices", "Differentiation in Fourier Space"]
tags: [differentiation-matrix, finite-differences, finite-difference, matrices, spatial-discretization, discretization, chebyshev, differentiation-matrices, spectral-methods]
type: concept
first_seen: scientific-computing/42
sources:
  - course: scientific-computing
    lecture: "42"
    timestamps: ["05:43", "11:24"]
  - course: scientific-computing
    lecture: "48"
    timestamps: ["08:40", "08:58", "09:43"]
  - course: scientific-computing
    lecture: "49"
    timestamps: ["05:45", "08:43"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["01:19", "01:53", "06:54"]
  - course: scientific-computing
    lecture: "59"
    timestamps: ["05:18", "06:17"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["00:15", "01:59"]
  - course: scientific-computing
    lecture: "61"
    timestamps: ["05:22", "05:36"]
---
# Chebyshev Differentiation Matrix

A precomputed banded matrix approximating a spatial derivative on a grid: the first-derivative matrix has +1/-1 off-diagonals, and the second-derivative matrix has -2 on the diagonal with +1 off-diagonals, plus corner terms for periodic boundary conditions.

## Key Points from Sources

- **scientific-computing Lecture 42**
- **scientific-computing Lecture 48**
- **scientific-computing Lecture 49**
- **scientific-computing Lecture 54**
- **scientific-computing Lecture 59**
- **scientific-computing Lecture 60**
- **scientific-computing Lecture 61**

## Related Concepts

- [[Finite Difference Method]] (composes) — Built from rise-over-run finite-difference formulas.
- [[Boundary Conditions]] (related to) — The first and last rows are modified to encode the boundary conditions.
- [[Poisson Equation with Periodic Boundaries]] (related to) — The A matrix is the discretized Laplacian at the heart of the Poisson solve.
- [[Poisson Bracket]] (prerequisite for) — Accurate B and C matrices are needed to compute the Poisson bracket.
- [[Center Difference Discretization]] (composes) — Built directly from the center-difference stencil coefficients.
- [[Time Stepping Stencil]] (part of) — Provides the spatial operator in the resulting ODE system.
- [[Periodic Boundary Conditions]] (related to) — Corner entries encode periodic boundary conditions.
- [[Sparse Matrix]] (related to) — Stored as sparse diagonals since most entries are zero.
- [[Chebyshev Points]] (related to) — Operates on data placed on the unevenly spaced Chebyshev grid.
- [[Boundary Condition Imposition]] (related to) — Boundary conditions are enforced by editing rows or columns of this matrix.
- [[Collocation Grid]] (composes) — The cheb function returns both the differentiation matrix and the collocation grid.
- [[Spectral Method]] (example of) — It is the operator that realizes Chebyshev spectral differentiation.
- [[Matrix Eigenvalue Problem]] (prerequisite for) — It defines the derivative terms populating the operator matrix.
