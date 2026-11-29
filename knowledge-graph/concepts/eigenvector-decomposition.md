---
aliases: ["A S = S Lambda", "eigendecomposition", "eigenvalue/eigenvector decomposition", "diagonalization", "diagonal coordinate system", "eigenvalues and eigenvectors", "coordinate transformation", "projection into eigenspace"]
tags: [diagonalization, linear-algebra, eigendecomposition, eigenvectors, coordinate-transformation]
type: concept
first_seen: scientific-computing/12
sources:
  - course: scientific-computing
    lecture: "12"
    timestamps: ["09:41"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["02:52"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["02:52", "03:55"]
  - course: scientific-computing
    lecture: "79"
    timestamps: ["35:52", "36:44"]
  - course: scientific-computing
    lecture: "80"
    timestamps: ["03:56", "04:31"]
  - course: scientific-computing
    lecture: "80"
    timestamps: ["04:33", "05:44", "06:45"]
---
# Eigenvector Decomposition

A decomposition A = S Λ S⁻¹ where S holds the eigenvectors and Λ is a diagonal matrix of eigenvalues; it requires S to be invertible and is not guaranteed to exist, typically only for square matrices.

## Key Points from Sources

- **scientific-computing Lecture 12**
- **scientific-computing Lecture 78**
- **scientific-computing Lecture 78**
- **scientific-computing Lecture 79**
- **scientific-computing Lecture 80**
- **scientific-computing Lecture 80**

## Related Concepts

- [[Eigenvector]] (composes) — The columns of S are the eigenvectors.
- [[Eigenvalue]] (composes) — The diagonal of Lambda holds the eigenvalues.
- [[Matrix Exponentiation]] (prerequisite for) — Inverting the formula to A = S Lambda S inverse enables cheap matrix powers.
- [[Singular Value Decomposition]] (contrasts with) — The SVD generalizes diagonalization to any matrix with guaranteed orthonormal bases.
- [[Diagonalization]] (example of) — It moves a matrix into a diagonal frame of reference.
- [[Eigenvalue Decomposition]] (related to) — Eigen-analysis achieves diagonalization via A = S Λ S⁻¹.
- [[Singular Value Decomposition]] (related to) — The SVD provides a natural way to diagonalize any matrix.
- [[Eigenvalue Decomposition]] (example of) — Diagonalization of a symmetric matrix is achieved by its eigenvalue decomposition.
- [[Diagonalization]] (composes) — Projecting data onto the eigenvectors performs the diagonalization.
- [[Covariance Matrix]] (related to) — Its purpose is to make the covariance diagonal.
- [[Statistical Independence]] (prerequisite for) — A diagonal covariance means the new directions are independent.
