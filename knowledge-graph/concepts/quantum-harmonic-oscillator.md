---
aliases: ["harmonic oscillator", "Schrodinger operator with x-squared potential", "quantum harmonic oscillator", "parabolic potential"]
tags: [harmonic-oscillator, spectral-methods, quantum-mechanics, eigenvalue-problem]
type: concept
first_seen: scientific-computing/102
sources:
  - course: scientific-computing
    lecture: "102"
    timestamps: ["13:26", "15:20", "16:47"]
  - course: scientific-computing
    lecture: "42"
    timestamps: ["11:57", "13:19"]
---
# Quantum Harmonic Oscillator

A worked example in which a second-derivative operator plus an x^2 (parabolic) potential diagonal term is discretized and solved with an eigenvalue solver to recover the quantum-mechanical harmonic-oscillator eigenvalues.

## Key Points from Sources

- **scientific-computing Lecture 102**
- **scientific-computing Lecture 42**

## Related Concepts

- [[Gauss-Hermite Polynomials]] (enabled by) — Its analytic eigenfunctions from Sturm-Liouville theory.
- [[Proper Orthogonal Decomposition]] (instance of) — Used as the test case for extracting a POD basis from simulation data.
- [[Eigenvalue Problem]] (example of) — A concrete operator whose spectrum is computed numerically.
- [[Chebyshev Differentiation Matrix]] (composes) — Assembled from the second-derivative matrix plus the x^2 diagonal term.
