---
aliases: ["delta-t advance", "frame loop", "time stepping", "marching forward in time"]
tags: [simulation, animations, method-of-lines, pde-solvers]
type: concept
first_seen: scientific-computing/33
sources:
  - course: scientific-computing
    lecture: "33"
    timestamps: ["02:36", "03:02"]
  - course: scientific-computing
    lecture: "49"
    timestamps: ["00:19", "14:33"]
---
# Method of Lines

A solution technique for partial differential equations in which the solution is built up one time "line" at a time, starting at t=0 and advancing by delta t into the future repeatedly to march the solution forward.

## Key Points from Sources

- **scientific-computing Lecture 33**
- **scientific-computing Lecture 49**

## Related Concepts

- [[Frame]] (prerequisite for) — Each time step produces the data plotted in the next frame.
- [[Animation]] (related to) — The sequence of time steps yields the temporal dynamics shown in the movie.
- [[Spatial Discretization]] (prerequisite for) — Space must be discretized before the solution can be marched forward in time.
- [[Stability of Stepping Schemes]] (related to) — Each time step must be chosen so the marching scheme remains stable.
