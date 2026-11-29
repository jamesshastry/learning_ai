---
aliases: ["V-HACD", "approximate convex decomposition", "convex hull decomposition"]
tags: [simulation, collision, geometry, algorithm]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Convex Decomposition

The process of decomposing a single concave mesh into multiple convex hulls to enable fast collision detection. Exact decomposition may require thousands of parts; approximate decomposition (e.g., V-HACD algorithm) uses ~20 parts. Convex shapes enable exact collision detection via GJK/EPA algorithms in O(log n) time.

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Collision Mesh]] (enables) — Convex decomposition produces the collision geometry used in simulation
- [[Contact and Collision]] (related to) — Convex shapes enable fast exact contact detection
