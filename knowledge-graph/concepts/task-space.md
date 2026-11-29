---
aliases: ["operational space", "Cartesian space"]
tags: [kinematics, planning, task-description]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Task Space

The space in which the robot's task is most naturally expressed. Defined by the task requirements, independent of the robot structure. For whiteboard writing, task space is the 2D whiteboard surface (R^2). For floor cleaning, task space is the (x, y) position of the robot base.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Workspace]] (contrasts with) — Task space is task-determined; workspace is robot-determined
- [[Inverse Kinematics]] (related to) — IK converts a desired task-space pose into joint-space configuration
- [[Configuration Space]] (contrasts with) — Task space is expressed in Cartesian terms; C-Space is in joint parameters
