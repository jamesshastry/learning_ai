---
aliases: ["stream function solve", "Laplacian inversion"]
tags: [poisson, spectral-methods]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["03:36", "09:45"]
---
# Poisson Solve

Solving the Poisson equation for the stream function by inverse-transforming the Fourier vorticity divided by kx^2 + ky^2, which runs at N log N speed instead of the order N^2 or N^3 cost of a matrix A*x = b solve.

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[Wave Numbers]] (prerequisite for) — Uses the precomputed kx^2 + ky^2 Laplacian multiplier.
- [[2D Shallow Water Equations]] (part of) — It is the most expensive step of the coupled model.
