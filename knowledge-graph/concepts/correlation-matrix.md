---
aliases: ["B B transpose", "correlation matrix", "C_X", "XX transpose"]
tags: [correlation-matrix, inner-product, covariance-matrix, linear-algebra, statistics]
type: concept
first_seen: scientific-computing/13
sources:
  - course: scientific-computing
    lecture: "13"
    timestamps: ["04:45", "05:29", "05:40"]
  - course: scientific-computing
    lecture: "79"
    timestamps: ["26:03", "30:38"]
  - course: scientific-computing
    lecture: "80"
    timestamps: ["00:48", "01:58", "02:47"]
---
# Correlation Matrix

A square m-by-m matrix formed as X X transpose divided by (n-1) whose diagonal elements give the variance of each measurement and whose off-diagonal elements give the correlation between different sensors.

## Key Points from Sources

- **scientific-computing Lecture 13**
- **scientific-computing Lecture 79**
- **scientific-computing Lecture 80**

## Related Concepts

- [[Eigenvectors of the Correlation Matrix]] (prerequisite for) — Its eigenvectors and eigenvalues are computed to produce the eigenfaces.
- [[Inner Product Correlation]] (related to) — Its entries are pairwise inner products between images.
- [[Diagonalization]] (prerequisite for) — The central PCA goal is to diagonalize the covariance matrix.
- [[Eigenvalue Decomposition]] (related to) — Being symmetric, it always admits an eigenvalue decomposition with orthogonal eigenvectors.
- [[Hermitian Matrix]] (example of) — XX transpose is self-adjoint, so the covariance matrix is Hermitian.
