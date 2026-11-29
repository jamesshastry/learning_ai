---
aliases: ["covariance operator", "two-point correlation", "R"]
tags: [correlation-matrix, covariance, eigenvalue-problem, pod]
type: concept
first_seen: scientific-computing/104
sources:
  - course: scientific-computing
    lecture: "104"
    timestamps: ["08:28", "08:52", "09:15"]
---
# Correlation Operator R

The kernel R = (1/T)∫₀ᵀ u u* dt appearing in the integral eigenvalue problem ⟨R, ψ⟩ = λψ. It is the correlation of the field with its conjugate — the covariance of u at every spatial point — whose eigenvectors are the POD modes and whose eigenvalues measure modal energy.

## Key Points from Sources

- **scientific-computing Lecture 104**

## Related Concepts

- [[Snapshot POD]] (instance of) — under trapezoidal quadrature R is exactly the snapshot covariance matrix X X*
- [[Singular Value Decomposition]] (contrasts with) — it behaves like an SVD but posed as a continuous integral equation
