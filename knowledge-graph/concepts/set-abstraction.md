---
aliases: ["set abstraction layer"]
tags: [point-cloud, deep-learning, local-features, architecture]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Set Abstraction

The fundamental building block of PointNet++. Given N input points in Euclidean space with optional feature vectors, a set abstraction layer produces N1 output points (N1 < N) each carrying a rich feature vector encoding local geometry. The three sub-steps are: (1) Farthest Point Sampling selects N1 centroids that maximally cover the input; (2) Grouping collects k nearest neighbors within radius r of each centroid, converting their coordinates to a local frame relative to the centroid; (3) a local PointNet (shared MLP + max-pool) processes the neighborhood and outputs a single feature vector. The output is N1 points in position+feature space (X, Y, F), where F is a high-dimensional learned descriptor of local shape.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[PointNet++]] (part of) — Set abstraction layers are stacked to form the PointNet++ architecture.
- [[Farthest Point Sampling]] (part of) — FPS is the sampling sub-step within set abstraction.
- [[PointNet]] (part of) — A local PointNet is applied within each neighborhood in the grouping+encoding sub-step.
