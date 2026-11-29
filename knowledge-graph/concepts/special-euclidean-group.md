---
aliases: ["SE(2)", "SE(3)", "special Euclidean group"]
tags: [mathematics, group-theory, kinematics]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Special Euclidean Group

The mathematical group describing rigid-body motion. SE(2) covers 2D motion (x, y, θ) and SE(3) covers 3D motion (x, y, z plus roll, pitch, yaw). Each element of SE(n) is a combination of a rotation (from SO(n)) and a translation (from R^n). A wheeled robot on a plane lives in SE(2); a UAV in free space lives in SE(3).

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Rigid Body]] (related to) — SE groups are the natural state spaces for rigid-body motion
- [[Degrees of Freedom]] (related to) — SE(2) imposes 3 DoF; SE(3) imposes 6 DoF
