---
aliases: ["snapshot method", "discrete POD", "SVD-based POD"]
tags: [pod, svd, snapshots, low-rank-approximation]
type: concept
first_seen: scientific-computing/104
sources:
  - course: scientific-computing
    lecture: "104"
    timestamps: ["01:35", "02:24", "12:56"]
---
# Snapshot POD

The practical method of stacking discretized states u₁ … u_M as columns of a data matrix X and taking its SVD; the modes are eigenvectors of the covariance matrix of X and give the optimal rank-r reconstruction.

## Key Points from Sources

- **scientific-computing Lecture 104**

## Related Concepts

- [[Singular Value Decomposition]] (enabled by) — the SVD solves the discrete rank-r reconstruction optimization exactly
- [[Trapezoid Rule Equivalence]] (instance of) — it is the continuous formulation evaluated with first-order quadrature
