---
aliases: ["eigenvalue equation", "A X = Lambda X", "eigenvalue", "eigenfunction", "igen value", "eigenvalue problem", "eigenfunction problem", "eig", "eigen value problem", "L v = lambda v", "eigenvalue decomposition", "eigenvectors", "eigenfunction expansion", "eigenvalues and eigenfunctions", "igen value problem", "eigenvector problem", "Eigenvalue Problem (Ax = lambda x)"]
tags: [eigenvalues, linear-algebra, eigenvalue-problem, schrodinger-equation, spectra, pdes, separation-of-variables]
type: concept
first_seen: scientific-computing/12
sources:
  - course: scientific-computing
    lecture: "12"
    timestamps: ["00:41", "03:41"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["03:08", "17:24"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["01:00", "07:07", "08:42"]
  - course: scientific-computing
    lecture: "42"
    timestamps: ["00:59"]
  - course: scientific-computing
    lecture: "77"
    timestamps: ["18:34", "38:21", "41:20"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["05:14", "05:56", "07:56"]
  - course: scientific-computing
    lecture: "95"
    timestamps: ["09:56", "10:04"]
---
# Eigenvalue Problem

A problem of the form L v = lambda v, where a differential operator acting on an eigenfunction v simply scales it by the eigenvalue lambda; its solutions often dominate the structure of a physical problem.

## Key Points from Sources

- **scientific-computing Lecture 12**
- **scientific-computing Lecture 39**
- **scientific-computing Lecture 40**
- **scientific-computing Lecture 42**
- **scientific-computing Lecture 77**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 95**

## Related Concepts

- [[Eigenvalue]] (composes) — The scalar Lambda in the eigenvalue problem is the eigenvalue.
- [[Eigenvectors of the Correlation Matrix]] (composes) — The special direction-preserving vector X is the eigenvector.
- [[Characteristic Equation]] (prerequisite for) — Rewriting the problem as (A - Lambda I) X = 0 leads to the characteristic equation.
- [[Schrodinger Equation]] (example of) — The Schrodinger equation supplies the eigenvalue problem being solved.
- [[Eigenvalue Parameter Fitting]] (related to) — Beta is the eigenvalue that is searched for.
- [[Solving Ax = b]] (contrasts with) — Produces eigenvalues/eigenfunctions rather than a single right-hand-side solution.
- [[Spectrum of an Operator]] (composes) — The set of eigenvalues and eigenfunctions is the spectrum.
- [[Stability Analysis]] (related to) — Perturbing a steady-state solution yields an eigenvalue problem for the perturbation.
- [[Singular Value Decomposition]] (prerequisite for) — Solving these eigenvalue problems yields U, V, and Sigma.
- [[Singular Values]] (related to) — The eigenvalues of AtA and AAt are the squares of the singular values.
- [[Modal Expansion]] (related to) — Arises directly from assuming a separated product solution.
- [[Sensory Boundary Value Problem]] (prerequisite for) — The b_n coefficients it defines are what the sensory formulation solves for.
- [[Linear Discriminant Analysis]] (part of) — Solving it yields the optimal discriminant projection for LDA.
