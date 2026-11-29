---
aliases: ["system of ODEs", "ODE formulation"]
tags: [pde-solvers, differentiation-matrix]
type: concept
first_seen: scientific-computing/49
sources:
  - course: scientific-computing
    lecture: "49"
    timestamps: ["09:42", "11:46"]
---
# PDE to ODE Reduction

Once space is discretized, a partial differential equation becomes a system of n ordinary differential equations, du/dt = (k/dx squared) A u, that can be integrated with a standard ODE solver.

## Key Points from Sources

- **scientific-computing Lecture 49**

## Related Concepts

- [[Chebyshev Differentiation Matrix]] (part of) — The matrix A defines the right-hand side of the ODE system.
- [[Time Stepping Stencil]] (composes) — The resulting ODE system is what gets marched forward in time.
