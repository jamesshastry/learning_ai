---
aliases: ["physics simulator", "rigid body simulator"]
tags: [simulation, physics, robotics]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Physics Engine

Software that computes forces, torques, contacts, and state transitions under physical laws. At its core, a contact collision solver. Runs faster with fewer contacts and simpler collision geometries. Examples: MuJoCo, Bullet, PhysX (Isaac Gym), Warp (ManiSkill).

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Contact and Collision]] (part of) — Contact/collision solving is the central computation in physics engines
- [[Rigid Body]] (prerequisite for) — Most physics engines assume rigid body dynamics
- [[Scene-to-Real Gap]] (related to) — Imperfect physics modeling causes the sim-to-real reality gap
