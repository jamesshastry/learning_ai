---
aliases: ["voxel grid", "volumetric representation"]
tags: [3d-representation, volumetric, convolution, memory]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# Voxel

A 3D grid representation where space is discretized into small cubic cells (voxels — the 3D analogue of pixels). Each voxel stores a binary occupancy value (occupied/free), a signed distance function value, or other attributes. Voxels are compatible with 3D convolutional neural networks (3D-CNNs), which convolve a 3D kernel across the volume. The principal limitation is memory cost: representing a volume at resolution n requires O(n^3) cells. For example, a 256^3 grid contains ~16.7 million voxels. Sparse voxel representations (e.g., Octrees, Sparse Convolution) mitigate this for mostly- empty scenes.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[3D Representations]] (contrasts with) — Voxels impose a regular grid at O(n^3) memory cost; point clouds are unstructured and store only surface points.
- [[Neural Radiance Field (NeRF)]] (contrasts with) — Voxels discretize space explicitly; NeRF represents density continuously in network weights.
