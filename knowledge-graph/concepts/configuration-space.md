---
aliases: ["C-Space", "configuration space", "joint space"]
tags: [kinematics, planning, topology]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Configuration Space

The space of all possible configurations of a robot or mechanical system. Each point in C-Space represents one complete configuration. Its dimensionality equals the system's DoF and its topology depends on the joint types (e.g., a revolute joint contributes S^1; a prismatic joint contributes R^1). A 2R planar arm has C-Space T^2 = S^1 x S^1.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Degrees of Freedom]] (related to) — The dimension of C-Space equals the number of DoF
- [[Workspace]] (contrasts with) — C-Space is defined over joint parameters; workspace is defined over end-effector Cartesian positions
- [[Task Space]] (contrasts with) — C-Space is robot-centric; task space is task-centric
- [[Forward Kinematics]] (related to) — FK maps a point in C-Space to a point in task/Cartesian space
