---
aliases: ["boundary values", "zero boundary conditions", "no-flux", "periodic boundary conditions", "BCs", "boundary conditions", "no flux", "complex boundary conditions", "No-Flux Boundary Conditions", "Mixed Boundary Conditions"]
tags: [boundary-value-problems, discretization, boundary-conditions, differentiation-matrix, spectral-methods, chebyshev, pde]
type: concept
first_seen: scientific-computing/40
sources:
  - course: scientific-computing
    lecture: "40"
    timestamps: ["06:19", "08:09"]
  - course: scientific-computing
    lecture: "42"
    timestamps: ["06:41", "10:07"]
  - course: scientific-computing
    lecture: "56"
    timestamps: ["04:51", "05:09"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["04:28"]
  - course: scientific-computing
    lecture: "63"
    timestamps: ["02:36", "03:30"]
---
# Boundary Conditions

Constraints at the edges of the domain that are baked into the derivative matrix, so interior points determine the boundary points; common cases are zero, no-flux (derivative zero at the boundary), and periodic (wrap-around) conditions.

## Key Points from Sources

- **scientific-computing Lecture 40**
- **scientific-computing Lecture 42**
- **scientific-computing Lecture 56**
- **scientific-computing Lecture 60**
- **scientific-computing Lecture 63**

## Related Concepts

- [[Solving Ax = b]] (part of) — They populate entries of the right-hand side b rather than the unknowns.
- [[Chebyshev Differentiation Matrix]] (part of) — They modify the first and last rows (or add wrap-around entries) of the matrix.
- [[Chebyshev Spectral Method]] (related to) — The main advantage of Chebyshev is its flexible representation of boundary conditions.
- [[Fourier Transform]] (contrasts with) — Fourier can only represent periodic, pinned, or no-flux boundary conditions.
- [[Chebyshev Differentiation Matrix]] (related to) — Conditions are enforced by zeroing the first and last rows of D.
- [[Laplacian Operator]] (part of) — The zeroed rows become embedded in the Laplacian operator L.
- [[Finite Element Method]] (related to) — FEM naturally handles complex mixed boundary conditions on irregular domains.
- [[Modal Expansion]] (related to) — Boundary elements must satisfy these conditions while interior elements do not.
