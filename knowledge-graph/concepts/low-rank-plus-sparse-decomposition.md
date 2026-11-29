---
aliases: ["M = low-rank + sparse", "matrix separation"]
tags: [low-rank, sparse-matrix]
type: concept
first_seen: scientific-computing/82
sources:
  - course: scientific-computing
    lecture: "82"
    timestamps: ["02:37", "07:54"]
---
# Low-Rank Plus Sparse Decomposition

The model that a data matrix M equals a low-rank matrix capturing the meaningful correlated structure plus a sparse matrix holding occasional corrupt entries, with small noise typically averaging out under the SVD.

## Key Points from Sources

- **scientific-computing Lecture 82**

## Related Concepts

- [[Low-Rank Structure Assumption]] (composes) — Provides the low-rank component targeted for modeling.
- [[Sparse Matrix]] (composes) — Provides the sparse component that absorbs the corruption.
