---
aliases: ["6-DoF pose estimation", "object pose estimation"]
tags: [pose-estimation, SE3, rigid-body, single-frame, grasping]
type: concept
first_seen: cs4756/18
sources:
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Pose Estimation

A single-frame estimation task that recovers the full rigid-body pose of an object or robot in SE(3) — the Special Euclidean group of 3D rigid motions. The pose is parameterized as [x, y, z, α, β, γ]: three translational and three rotational degrees of freedom. Two regimes: (1) instance-level pose estimation, which requires knowing the exact 3D CAD model; and (2) category-level pose estimation, which assumes only the object category is known and defines a canonical pose per category, jointly estimating class c and pose [x, y, z, α, β, γ]. Applications include robotic grasping (where estimated pose is used to transform grasps from simulation) and manipulation. Challenges: shape variation, partial occlusion, and rotational ambiguity for symmetric objects.

## Key Points from Sources

- **cs4756 Lecture 18**

## Related Concepts

- [[Object Detection]] (related to) — Detection is often a prerequisite step that identifies the region of interest for pose estimation.
- [[3D Reconstruction]] (related to) — Both recover 3D geometric information from 2D images; pose estimation focuses on the transform, reconstruction on the shape.
- [[SLAM]] (related to) — Robot pose estimation (localization) is a component of SLAM.
