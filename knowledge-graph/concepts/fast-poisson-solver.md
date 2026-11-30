---
aliases: ["fast poison solver", "FFT Poisson solver", "fft solver", "fourier poisson solver", "FFT Fast Poisson Solver"]
tags: [poisson-solvers, scientific-computing, fast-poisson-solver, fft, poisson-equation]
type: concept
first_seen: scientific-computing/45
sources:
  - course: scientific-computing
    lecture: "45"
    timestamps: ["05:52"]
  - course: scientific-computing
    lecture: "46"
    timestamps: ["00:14", "07:36"]
  - course: scientific-computing
    lecture: "48"
    timestamps: ["05:59", "06:13"]
---
# Fast Poisson Solver

A method that solves the Poisson equation by Fourier transforming in x and y, dividing by minus kx-squared minus ky-squared, and inverting; it fails with a divide-by-zero at the zero wave number.

## Key Points from Sources

- **scientific-computing Lecture 45**
- **scientific-computing Lecture 46**
- **scientific-computing Lecture 48**

## Related Concepts

- [[Iterative Methods]] (related to) — Iteration techniques are among the fast solver options available.
- [[Ax = b at Scale]] (related to) — Provides a practical way to solve the large-scale system.
- [[Fast Fourier Transform]] (composes) — The fast Poisson solver is built on the FFT to achieve n log n speed.
- [[Poisson Equation with Periodic Boundaries]] (related to) — It solves the Poisson equation for the stream function from the vorticity.
- [[Divide-by-Zero at Zero Wave Number]] (composes) — The zero wave number is where this solver breaks down.
- [[Singular System (Zero Determinant)]] (contrasts with) — Its divide-by-zero is the Fourier-domain equivalent of the zero determinant.
