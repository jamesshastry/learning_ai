---
aliases: ["POD", "POD expansion", "POD method", "POD modes", "SVD compression", "SVD", "singular value decomposition", "PCA", "proper orthogonal decomposition", "Karhunen-Loeve expansion", "Hotelling transform", "empirical orthogonal functions", "proper orthogonal modes", "SVD modes", "U sub-r"]
tags: [proper-orthogonal-decomposition, reduced-order-modeling, low-rank-subspace, svd, pod, dimensionality-reduction, model-reduction, pca, pod-modes, linear-algebra]
type: concept
first_seen: scientific-computing/102
sources:
  - course: scientific-computing
    lecture: "102"
    timestamps: ["03:46", "05:10", "07:45"]
  - course: scientific-computing
    lecture: "103"
    timestamps: ["00:11", "10:53"]
  - course: scientific-computing
    lecture: "106"
    timestamps: ["06:02", "06:33"]
  - course: scientific-computing
    lecture: "107"
    timestamps: ["14:07", "23:37", "32:03"]
  - course: scientific-computing
    lecture: "79"
    timestamps: ["01:20", "01:39"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["00:26", "00:57", "13:38"]
  - course: scientific-computing
    lecture: "88"
    timestamps: ["02:22", "02:34"]
---
# Proper Orthogonal Decomposition

A data-driven compression in which state snapshots are collected in a matrix X, the singular value decomposition is taken, and the space-time state is written as a linear combination of POD modes with time-dependent coefficients, shifting focus from the high-dimensional state to a few coefficients.

## Key Points from Sources

- **scientific-computing Lecture 102**
- **scientific-computing Lecture 103**
- **scientific-computing Lecture 106**
- **scientific-computing Lecture 107**
- **scientific-computing Lecture 79**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 88**

## Related Concepts

- [[Singular Value Decomposition]] (enabled by) — The SVD of the snapshot matrix produces the optimal low-rank subspace.
- [[Reduced Order Model]] (enables) — The POD basis is the subspace a reduced order model projects the dynamics into.
- [[Reduced-Order Model]] (enables) — POD supplies the low-dimensional subspace that the ROM is built in.
- [[Snapshot Matrix]] (enabled by) — The modes are computed from the SVD of the snapshot matrix.
- [[Spherical Harmonics Basis]] (contrasts with) — POD is computed from data whereas spherical harmonics are physics-driven.
- [[Singular Value Decomposition]] (related to) — PCA is essentially the SVD applied to a data matrix.
- [[Covariance Matrix]] (composes) — PCA works by diagonalizing the covariance matrix of the data.
- [[Principal Component Analysis]] (related to) — Both are the same method under names used by different communities.
- [[Modal Expansion]] (example of) — POD is a modal expansion whose basis comes from the data.
- [[Linear Data-Driven Reconstruction]] (part of) — Forms the reconstruction basis for the linear method.
