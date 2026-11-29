---
aliases: ["robot joint"]
tags: [robot-structure, mechanics, degrees-of-freedom]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Joint

The connection between two links in a robot. A joint simultaneously provides freedoms (the motions it allows) and constraints (the motions it forbids). Common joint types: Revolute (R, 1 DoF, pure rotation), Prismatic (P, 1 DoF, linear sliding), Helical (H, 1 DoF, screw), Cylindrical (C, 2 DoF), Universal (U, 2 DoF), Spherical (S, 3 DoF).

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Degrees of Freedom]] (enables) — Each joint type contributes a specific number of DoFs and constraints
- [[Grübler's Formula]] (related to) — Joint constraints c_i appear directly in Grübler's formula
- [[Link]] (related to) — Joints connect adjacent links
