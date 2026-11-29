---
aliases: ["Unified Robot Description Format", "robot description"]
tags: [simulation, robotics, robot-model, urdf]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# URDF

An XML format widely used for specifying robot models for control and simulation. Defines links (rigid bodies with visual, collision, and inertial properties), joints (connections between links with type and axis), and parent-child kinematic tree structure. Standard in ROS. Available from manufacturer websites for most robots.

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Articulated Rigid Body]] (related to) — URDF specifies the articulated rigid body structure of a robot
- [[Visual Mesh]] (part of) — URDF links include visual geometry/mesh for rendering
- [[Collision Mesh]] (part of) — URDF links include collision geometry for physics
