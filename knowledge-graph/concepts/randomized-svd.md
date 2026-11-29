---
aliases: ["scalable SVD", "rSVD", "randomized_svd"]
tags: [scalable-svd, low-rank-approximation]
type: concept
first_seen: scientific-computing/85
sources:
  - course: scientific-computing
    lecture: "85"
    timestamps: ["02:52", "06:53", "08:54"]
---
# Randomized SVD

A two-stage algorithm that approximates the SVD of a large matrix by first estimating its column space via random projections and QR, then computing the SVD in that small subspace and projecting the modes back out.

## Key Points from Sources

- **scientific-computing Lecture 85**

## Related Concepts

- [[Random Projection]] (composes) — Uses random projections to sample the column space of the data matrix.
- [[QR Decomposition]] (composes) — Uses a QR decomposition of the random samples to build the orthonormal basis Q.
- [[Scalable DMD]] (prerequisite for) — A scalable SVD is the building block that lets DMD run at large scale.
