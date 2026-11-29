---
aliases: ["point set", "3D point set", "point cloud", "voxel", "mesh", "depth image", "PointNet++"]
tags: [3d-representation, point-cloud, sensor-data, robot-perception, perception, vision, 3d, representation]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# 3D Representations

An unordered set of 3D points in Euclidean space, where each point is represented by its (x, y, z) coordinates (and optionally additional attributes such as color or normals). Unlike voxels or meshes, a point cloud has no grid structure and no explicit connectivity between points. It directly mirrors the output of LiDAR sensors and depth cameras after back-projection, making it the most sensor-proximal true-3D representation. Key advantages include memory efficiency (stores only surface points), no discretization artifacts, and easy multi-view fusion by concatenating point sets after transforming each into a common world frame.

## Key Points from Sources

- **cs4756 Lecture 17**
- **cs4756 Lecture 20**

## Related Concepts

- [[Depth Image]] (related to) — A depth image can be back-projected to produce a point cloud using the camera intrinsic matrix K and extrinsic parameters R, T.
- [[Voxel]] (contrasts with) — Point clouds are memory-efficient and have no discretization artifacts, whereas voxels scale as O(n^3) and impose a regular grid.
- [[PointNet++]] (enables) — PointNet is designed specifically to learn from unordered point sets, directly consuming point clouds as input.
- [[Camera Matrix]] (related to) — Depth and point clouds resolve the projection ambiguity of RGB camera models
- [[Invariance and Equivariance]] (related to) — Point cloud networks must be permutation invariant and transformation robust
