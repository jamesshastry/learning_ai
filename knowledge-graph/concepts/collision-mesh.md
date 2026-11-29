---
aliases: ["physics mesh", "simplified mesh"]
tags: [simulation, physics, mesh, collision]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Collision Mesh

A simplified geometric representation used for physics/contact computation. Often consists of primitive shapes (spheres, cylinders, boxes) or a low-polygon convex approximation. Fewer polygons and simpler shapes enable faster collision detection. Generated via convex decomposition for complex objects.

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Visual Mesh]] (contrasts with) — Collision mesh is simplified; visual mesh is detailed
- [[Convex Decomposition]] (related to) — Convex decomposition produces the convex hulls used as collision meshes
