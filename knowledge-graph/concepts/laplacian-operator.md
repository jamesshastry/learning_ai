---
aliases: ["L", "laplacian", "del squared", "∇²"]
tags: [laplacian, kron, pde]
type: concept
first_seen: scientific-computing/60
sources:
  - course: scientific-computing
    lecture: "60"
    timestamps: ["05:11", "05:29"]
  - course: scientific-computing
    lecture: "75"
    timestamps: ["00:43"]
---
# Laplacian Operator

The 2D Laplacian operator L constructed from second-derivative matrices using the Kronecker product as kron(I, D2) + kron(D2, I), with boundary conditions embedded in it.

## Key Points from Sources

- **scientific-computing Lecture 60**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Kronecker Product]] (composes) — L is assembled from two Kronecker products summed together.
- [[Heat Equation]] (prerequisite for) — The Laplacian is the right-hand side operator that drives the heat equation.
- [[Heat Equation]] (part of) — The Laplacian is the spatial operator inside the heat equation.
- [[Finite Difference Approximation]] (related to) — Its two derivatives in each direction are approximated by finite differences.
