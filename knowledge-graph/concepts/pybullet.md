---
aliases: ["Bullet physics", "pybullet"]
tags: [simulation, physics, robotics, pybullet]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# PyBullet

Python bindings for the Bullet physics engine. Normal speed, good physics, basic rendering, easy Python API. Good for prototyping. Load robots via loadURDF(); control via joint motors; step with stepSimulation(); query state with getBasePositionAndOrientation().

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[MuJoCo]] (contrasts with) — PyBullet normal speed; MuJoCo faster; both have good physics
- [[URDF]] (related to) — PyBullet loads robots via URDF files with loadURDF()
