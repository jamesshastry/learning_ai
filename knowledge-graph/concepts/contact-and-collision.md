---
aliases: ["contact detection", "collision detection", "contact forces"]
tags: [simulation, physics, contact]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Contact and Collision

The detection and resolution of physical contact between objects in simulation. Physics engines detect contact points (where surfaces intersect) and compute contact forces: normal force (perpendicular to surface) and friction force (tangential, opposing velocity). Fewer contacts and simpler shapes make simulation faster.

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Physics Engine]] (part of) — Contact/collision resolution is the core computation in physics engines
- [[Convex Decomposition]] (related to) — Convex shapes enable fast exact collision detection algorithms
