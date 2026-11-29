---
aliases: ["reachable workspace", "dexterous workspace"]
tags: [kinematics, robot-structure]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Workspace

The set of all end-effector poses (positions and orientations) that a robot can physically reach, determined entirely by the robot's mechanical structure (link lengths, joint types, joint limits). It is independent of the task. Often visualized as a volume in 3D space.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Configuration Space]] (contrasts with) — Workspace is in Cartesian/task space; C-Space is in joint parameter space
- [[Task Space]] (contrasts with) — Workspace is robot-determined; task space is task-determined
- [[End Effector]] (related to) — The workspace is defined as the reachable set of end-effector poses
