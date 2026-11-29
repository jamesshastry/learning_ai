---
aliases: ["DoF", "DOF", "degrees of freedom", "dimensionality of the dynamics"]
tags: [mechanics, kinematics, configuration-space, fundamentals, geometry, robotics, dimensionality, dynamics]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: scientific-computing
    lecture: "79"
    timestamps: ["14:31", "46:00"]
---
# Degrees of Freedom

The number of independent parameters that define a mechanical system's configuration or state. A 2D point has 2 DoFs, a 2D line segment has 3 DoFs, and a 3D rigid body has 6 DoFs (translation plus roll, pitch, yaw). DoF is counted from joint types and kinematic structure of a robot, and also appears in other settings such as the 11-DoF camera matrix and 4-DoF grasp representation.

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 79**

## Related Concepts

- [[Grübler's Formula]] (related to) — Grübler's formula computes total system DoF from rigid body count and joint constraints
- [[Configuration Space]] (enables) — The dimension of C-Space equals the system's DoF
- [[Joint]] (related to) — Each joint type contributes a fixed number of DoFs
- [[Camera Matrix]] (related to) — The 11-DoF camera matrix is a DoF-counting example
- [[Markov Decision Process]] (related to) — State and action dimensions of an MDP are determined by the robot's degrees of freedom
- [[Redundancy]] (contrasts with) — Extra measured degrees of freedom beyond the true ones are redundant.
- [[Proper Orthogonal Decomposition]] (related to) — PCA reduces measured degrees of freedom to the true underlying number.
