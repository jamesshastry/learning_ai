---
aliases: ["robust principal component analysis", "robust statistics"]
tags: [robust-pca, outliers]
type: concept
first_seen: scientific-computing/82
sources:
  - course: scientific-computing
    lecture: "82"
    timestamps: ["00:19", "04:59"]
---
# Robust PCA

A data-analysis technique that makes PCA/SVD resilient to bad measurements and outliers by separating a data matrix into an interpretable low-rank structure plus a sparse matrix holding the corruption.

## Key Points from Sources

- **scientific-computing Lecture 82**

## Related Concepts

- [[Low-Rank Plus Sparse Decomposition]] (composes) — Robust PCA is implemented by decomposing M into low-rank plus sparse parts.
- [[Outliers and Data Corruption]] (related to) — Its purpose is to automatically handle outliers and corrupt entries.
