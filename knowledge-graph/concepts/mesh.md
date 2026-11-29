---
aliases: ["3D mesh", "polygon mesh", ".obj file"]
tags: [simulation, 3d-representation, geometry]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# Mesh

A 3D surface representation as a collection of vertices (x,y,z coordinates), edges, and faces (triangular or quad polygons). Standard format: .obj file. Serves two roles in simulation: visual mesh (detailed, for rendering) and collision mesh (simplified, for physics).

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Visual Mesh]] (part of) — Visual mesh is the detailed version used for rendering
- [[Collision Mesh]] (part of) — Collision mesh is the simplified version used for physics
- [[Convex Decomposition]] (related to) — Convex decomposition converts a mesh into collision-friendly convex hulls
