---
aliases: ["POD", "POD expansion", "POD method", "POD modes", "SVD compression", "SVD", "singular value decomposition", "PCA", "proper orthogonal decomposition", "Karhunen-Loeve expansion", "Hotelling transform", "empirical orthogonal functions", "principal component analysis", "proper orthogonal modes", "principal components", "SVD modes", "U sub-r"]
tags: [proper-orthogonal-decomposition, reduced-order-modeling, low-rank-subspace, svd, pod, dimensionality-reduction, model-reduction, pca, principal-components, statistics, principal-component-analysis, pod-modes, linear-algebra, pca-contrast, data-analysis]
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
    lecture: "80"
    timestamps: ["00:12", "00:30"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["00:26", "00:57", "13:38"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["00:33", "13:10"]
  - course: scientific-computing
    lecture: "88"
    timestamps: ["02:22", "02:34"]
  - course: scientific-computing
    lecture: "89"
    timestamps: ["00:15", "05:40"]
---
# Proper Orthogonal Decomposition

A data-driven compression in which state snapshots are collected in a matrix X, the singular value decomposition is taken, and the space-time state is written as a linear combination of POD modes with time-dependent coefficients, shifting focus from the high-dimensional state to a few coefficients.

## Key Points from Sources

- **scientific-computing Lecture 102**
- **scientific-computing Lecture 103**
- **scientific-computing Lecture 106**
- **scientific-computing Lecture 107**
- **scientific-computing Lecture 79**
- **scientific-computing Lecture 80**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 88**
- **scientific-computing Lecture 89**

## Related Concepts

- [[Singular Value Decomposition]] (enabled by) — The SVD of the snapshot matrix produces the optimal low-rank subspace.
- [[Reduced Order Model]] (enables) — The POD basis is the subspace a reduced order model projects the dynamics into.
- [[Snapshot Correlation Matrix]] (enabled by) — The modes are computed from the SVD of the snapshot matrix.
- [[Spherical Harmonics Basis]] (contrasts with) — POD is computed from data whereas spherical harmonics are physics-driven.
- [[Singular Value Decomposition]] (related to) — PCA is essentially the SVD applied to a data matrix.
- [[Covariance Matrix]] (composes) — PCA works by diagonalizing the covariance matrix of the data.
- [[Covariance Matrix]] (prerequisite for) — Principal components arise from diagonalizing the covariance matrix.
- [[Modal Expansion]] (example of) — POD is a modal expansion whose basis comes from the data.
- [[Linear Data-Driven Reconstruction]] (part of) — Forms the reconstruction basis for the linear method.
- [[Independent Component Analysis]] (contrasts with) — PCA finds dominant correlated directions while ICA finds independent components.
