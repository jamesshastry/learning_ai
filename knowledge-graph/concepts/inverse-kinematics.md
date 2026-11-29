---
aliases: ["IK", "inverse kinematics"]
tags: [kinematics, computation, optimization]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Inverse Kinematics

The mapping from a desired end-effector pose in task/Cartesian space back to joint-space configurations. Given desired (x, y, t_f) and link lengths, find joint angles (t1, t2). IK may have zero, one, or multiple solutions (e.g., elbow-up vs. elbow-down). For high-DoF robots, closed- form solutions may not exist and numerical/optimization methods are used.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Forward Kinematics]] (contrasts with) — IK is the inverse of FK; it is generally harder and may be non-unique
- [[Task Space]] (related to) — IK takes desired task-space pose as input
- [[Configuration Space]] (enables) — IK outputs a joint-space configuration that achieves the desired task pose
