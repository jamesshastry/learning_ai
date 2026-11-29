---
aliases: ["shape reconstruction", "multi-view reconstruction", "single-view reconstruction"]
tags: [3d-reconstruction, multi-view, computer-vision, geometry]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# 3D Reconstruction

A state estimation task that recovers the 3D geometric structure of objects or environments from 2D images. Multi-view reconstruction takes N images {o_i} and camera matrices {M_i} as input and outputs a 3D structure (voxels, mesh, point cloud). Single-view reconstruction takes a single image o and infers 3D shape using learned category-level priors. Key challenge is the fundamental ill-posedness of the 2D→3D mapping — infinitely many 3D shapes project to the same 2D image. Additional challenges: occlusion, viewpoint and scale ambiguity, noise and calibration errors. Output representations include voxel grids, triangle meshes, and implicit functions (e.g., NeRF, signed distance functions).

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[SLAM]] (related to) — Mapping in SLAM produces a 3D reconstruction of the environment as the robot moves.
- [[Pose Estimation]] (related to) — Both tasks recover 3D geometric information; reconstruction focuses on shape, pose estimation on rigid-body transform.
- [[State Estimation]] (part of) — 3D reconstruction estimates the geometric state of the environment from sensor observations.
