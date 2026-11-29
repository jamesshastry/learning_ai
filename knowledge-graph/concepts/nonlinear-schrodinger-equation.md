---
aliases: ["NLS", "nonlinear Schrodinger", "nonlinear shredding error"]
tags: [nonlinear-schrodinger, pde, spectral-method, nonlinear-pde, dispersion]
type: concept
first_seen: scientific-computing/103
sources:
  - course: scientific-computing
    lecture: "103"
    timestamps: ["02:16", "07:03"]
  - course: scientific-computing
    lecture: "54"
    timestamps: ["10:14", "10:55"]
---
# Nonlinear Schrodinger Equation

A dispersive nonlinear PDE (with a mod-u-squared times u nonlinearity) that has no explicit CFL formula but can still be marched forward using a leapfrog scheme because of its wave-like behavior.

## Key Points from Sources

- **scientific-computing Lecture 103**
- **scientific-computing Lecture 54**

## Related Concepts

- [[Soliton]] (enables) — Its balance of dispersion and nonlinearity supports self-sustaining soliton solutions.
- [[Fourier Spectral Method]] (enabled by) — The high-fidelity solve is done in the Fourier domain with rescaled wave numbers.
- [[Leapfrog Scheme]] (example of) — Solved with leapfrog because it exhibits wave-like dispersion.
- [[Convergence Study]] (related to) — Stability is verified by halving dt rather than by an explicit CFL.
