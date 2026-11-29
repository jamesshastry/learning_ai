---
aliases: ["grid scaling", "matrix size growth", "system size scaling", "curse of dimensionality"]
tags: [scaling, discretization, pde-solvers, spatial-discretization]
type: concept
first_seen: scientific-computing/45
sources:
  - course: scientific-computing
    lecture: "45"
    timestamps: ["01:57", "02:28"]
  - course: scientific-computing
    lecture: "49"
    timestamps: ["12:09", "12:53"]
---
# Computational Cost Scaling

The growth of the ODE system size with grid refinement; in multiple dimensions the number of equations grows like the square (nx times ny) of the points per direction, making a 100x100 grid a 10,000x10,000 system.

## Key Points from Sources

- **scientific-computing Lecture 45**
- **scientific-computing Lecture 49**

## Related Concepts

- [[Computational Cost]] (related to) — Larger systems make the order n-cubed direct-solve cost explode.
- [[Spatial Discretization]] (related to) — Finer discretization increases the number of ODEs to solve.
- [[PDE to ODE Reduction]] (related to) — Determines the size of the resulting ODE system.
