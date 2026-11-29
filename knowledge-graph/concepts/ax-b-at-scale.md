---
aliases: ["large linear system", "large-scale linear solve"]
tags: [linear-systems, scientific-computing]
type: concept
first_seen: scientific-computing/45
sources:
  - course: scientific-computing
    lecture: "45"
    timestamps: ["00:04", "01:10"]
---
# Ax = b at Scale

The problem of solving a linear system Ax = b whose matrix A is extremely large, arising when a PDE is discretized over a fine spatial grid; it is the most expensive part of advancing a simulation forward in time.

## Key Points from Sources

- **scientific-computing Lecture 45**

## Related Concepts

- [[Finite-Difference Discretization]] (related to) — The large system is produced by discretizing the governing PDE on a grid.
- [[Iterative Solver]] (related to) — Iterative solvers are used to solve this system efficiently at scale.
