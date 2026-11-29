---
aliases: ["articulated body", "kinematic chain"]
tags: [mechanics, robot-structure, kinematics, robotics, simulation]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Articulated Rigid Body

A mechanical structure consisting of multiple rigid body links connected by joints, actuated by motors. Defined by three components: Links (individual rigid segments), Joints (connections between links that allow relative motion), and End Effectors (devices attached to the terminal link to interact with the environment).

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 14**

## Related Concepts

- [[Link]] (part of) — An articulated rigid body is composed of links
- [[Joint]] (part of) — Joints connect links and define allowed relative motion
- [[End Effector]] (part of) — The end effector is attached to the last link and acts on the environment
- [[Degrees of Freedom]] (related to) — Total robot DoF is computed from the link/joint structure via Grübler's formula
- [[URDF]] (related to) — URDF is the standard format for specifying articulated rigid bodies
- [[Physics Engine]] (related to) — Physics engines simulate the dynamics of articulated rigid bodies
