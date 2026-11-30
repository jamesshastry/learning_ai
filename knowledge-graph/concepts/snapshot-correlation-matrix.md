---
aliases: ["snapshots", "data matrix", "correlation matrix", "B", "image matrix", "Snapshot Matrix"]
tags: [snapshots, data-matrix, svd, pod, image-as-vector]
type: concept
first_seen: scientific-computing/103
sources:
  - course: scientific-computing
    lecture: "103"
    timestamps: ["05:53", "06:06"]
  - course: scientific-computing
    lecture: "105"
    timestamps: ["02:49", "03:11"]
  - course: scientific-computing
    lecture: "13"
    timestamps: ["04:13", "04:27"]
---
# Snapshot Correlation Matrix

The matrix of solution snapshots whose correlations the SVD analyzes to find dominant patterns of activity; it has no notion that a structure at one location is the same object shifted from another location.

## Key Points from Sources

- **scientific-computing Lecture 103**
- **scientific-computing Lecture 105**
- **scientific-computing Lecture 13**

## Related Concepts

- [[Singular Value Decomposition]] (composes) — Its SVD produces the singular value decay used to choose the truncation rank.
- [[Singular Value Decomposition]] (component of) — The SVD is applied to this matrix to extract the POD modes.
- [[Covariance Matrix]] (composes) — The correlation matrix is formed from B and its transpose.
