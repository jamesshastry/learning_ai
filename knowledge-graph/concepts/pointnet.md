---
aliases: ["PointNet plus plus", "PointNet"]
tags: [deep-learning, point-cloud, permutation-invariance, architecture, hierarchical-features]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# PointNet++

A hierarchical extension of PointNet (Qi et al., NeurIPS 2017) that builds spatially local features at multiple scales, analogous to how CNNs build hierarchical spatial features via convolution and pooling. The core building block is the Set Abstraction layer, which consists of: (1) Farthest Point Sampling (FPS) to select N1 < N representative centroids that spread maximally over the point cloud; (2) ball-radius grouping to collect the k nearest neighbors in local coordinates (u, v) around each centroid; (3) a local PointNet applied to each neighborhood to produce a single feature vector per centroid. Stacking set abstraction layers produces a hierarchy of increasingly abstract, spatially-aware features over progressively sparser point sets, ending in a global descriptor for classification or dense per- point features for segmentation.

## Key Points from Sources

- **cs4756 Lecture 17**
- **cs4756 Lecture 17**

## Related Concepts

- [[3D Representations]] (part of) — PointNet is the canonical deep learning backbone for point cloud understanding tasks.
- [[Symmetric Function]] (prerequisite for) — The max-pool aggregation step is a symmetric function that enforces permutation invariance over the point set.
- [[Set Abstraction]] (part of) — Set abstraction (FPS + grouping + PointNet) is the defining building block of PointNet++.
- [[Farthest Point Sampling]] (part of) — FPS is used within each set abstraction layer to select centroids that provide good spatial coverage of the remaining points.
