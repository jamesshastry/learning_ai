---
aliases: ["PCA", "principal component analysis", "principal components"]
tags: [principal-components, statistics, principal-component-analysis, svd, pca-contrast, data-analysis]
type: concept
first_seen: scientific-computing/80
sources:
  - course: scientific-computing
    lecture: "80"
    timestamps: ["00:12", "00:30"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["00:33", "13:10"]
  - course: scientific-computing
    lecture: "89"
    timestamps: ["00:15", "05:40"]
---
# Principal Component Analysis

The data-science name for using the SVD to project very high-dimensional data into low-dimensional subspaces for interpretability and easier computation; the same method as POD and empirical orthogonal functions.

## Key Points from Sources

- **scientific-computing Lecture 80**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 89**

## Related Concepts

- [[Covariance Matrix]] (prerequisite for) — Principal components arise from diagonalizing the covariance matrix.
- [[Singular Value Decomposition]] (related to) — The SVD provides principal components with everything sorted automatically.
- [[Proper Orthogonal Decomposition]] (related to) — PCA and POD are the same method named differently across communities.
- [[Low-Rank Approximation]] (related to) — PCA projects high-dimensional data into low-dimensional subspaces.
- [[Independent Component Analysis]] (contrasts with) — PCA finds dominant correlated directions while ICA finds independent components.
