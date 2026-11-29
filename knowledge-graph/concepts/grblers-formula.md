---
aliases: ["Grubler's formula", "mobility formula"]
tags: [mechanics, kinematics, degrees-of-freedom]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Grübler's Formula

A formula for computing the total degrees of freedom of a mechanism: dof = m(N-1) - sum_{i=1}^{J} c_i, where m is the dimension of the ambient space (3 for planar, 6 for spatial), N is the total number of rigid bodies (including the ground/base), J is the number of joints, and c_i is the number of constraints imposed by joint i. The formula counts rigid-body freedoms then subtracts joint constraints.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[Degrees of Freedom]] (enables) — Grübler's formula is the standard method to compute system DoF
- [[Joint]] (prerequisite for) — Joint constraint values c_i are inputs to the formula
