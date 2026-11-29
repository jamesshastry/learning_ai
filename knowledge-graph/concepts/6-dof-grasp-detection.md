---
aliases: ["6-DOF GraspNet", "full-pose grasp detection"]
tags: [grasping, point-cloud, robot-manipulation, 6dof]
type: concept
first_seen: cs4756/17
sources:
  - course: cs4756
    lecture: "17"
    timestamps: []
---
# 6-DoF Grasp Detection

A grasping paradigm (Mousavian et al., CVPR 2019) where a grasp is parameterized with full 6 degrees of freedom: g = [x, y, z, alpha, beta, gamma], encoding full 3D position and full 3D orientation (roll, pitch, yaw). This allows grasping from arbitrary approach angles — from the side, below, or at any tilt — unlike 4-DoF grasping which is limited to near-planar (top-down) grasps. 6-DoF grasp detection operates on point clouds: grasp candidates are proposed over the full scene, and each candidate is evaluated by cropping the point cloud within a 3D region (bounding box or sphere) aligned with that grasp pose, then scoring the cropped point cloud with a learned network.

## Key Points from Sources

- **cs4756 Lecture 17**

## Related Concepts

- [[3D Representations]] (part of) — Point clouds are the input representation for 6-DoF grasp detection, providing the 3D geometry needed for arbitrary approach-angle scoring.
- [[Dex-Net 4-DoF Grasp Detection]] (contrasts with) — 6-DoF grasping generalizes 4-DoF by removing the planar assumption and requiring full 3D orientation estimation.
