---
aliases: ["rigid-body motion", "rigid body dynamics"]
tags: [mechanics, kinematics, SE2, SE3, simulation, physics]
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
# Rigid Body

A physical body that does not deform during motion. Robot links and most robot structures are modeled as rigid bodies. The motion of a rigid body in 2D is described by the Special Euclidean group SE(2) (position x, y and angle θ); in 3D by SE(3) (position x, y, z and orientation described by roll, pitch, yaw).

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 14**

## Related Concepts

- [[Articulated Rigid Body]] (part of) — Multiple rigid bodies connected by joints form an articulated rigid body
- [[Special Euclidean Group]] (related to) — SE(2) and SE(3) are the mathematical groups describing rigid-body motion
- [[Physics Engine]] (part of) — Physics engines primarily simulate rigid body dynamics
- [[Deformable Object Simulation]] (contrasts with) — Rigid body assumption fails for soft/deformable objects
