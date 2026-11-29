---
aliases: ["FPS", "farthest-first traversal"]
tags: [point-cloud, sampling, downsampling, algorithm]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Farthest Point Sampling

A greedy algorithm for selecting a representative subset of N1 points from a larger point cloud of N points such that the selected points are as spread out as possible. Starting from a random seed point, FPS iteratively selects the point in the remaining set that is farthest (in Euclidean distance) from all already-selected points. This ensures good spatial coverage and prevents clustering of centroids in dense regions. FPS is the standard downsampling method in PointNet++ and serves the analogous role to stride-based downsampling in CNNs.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[Set Abstraction]] (part of) — FPS is the first sub-step of each set abstraction layer in PointNet++.
- [[PointNet++]] (enables) — FPS allows PointNet++ to progressively reduce point count while maintaining spatial coverage, enabling hierarchical feature learning.
