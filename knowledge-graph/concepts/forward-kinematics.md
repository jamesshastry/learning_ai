---
aliases: ["FK", "forward kinematics"]
tags: [kinematics, computation]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Forward Kinematics

The mapping from joint-space configuration to end-effector pose in Cartesian/task space. Given link lengths and joint angles, compute the resulting end-effector position and orientation. For a 2-link planar arm: x = l1*cos(t1) + l2*cos(t1+t2), y = l1*sin(t1) + l2*sin(t1+t2), t_f = t1 + t2. FK always has a unique solution.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Inverse Kinematics]] (contrasts with) — FK goes joint→task (unique); IK goes task→joint (possibly non-unique or unsolvable)
- [[Configuration Space]] (related to) — FK maps from C-Space (joint angles) to task space
- [[Task Space]] (enables) — FK produces the end-effector pose in task/Cartesian space
