---
aliases: ["shallow water waves", "vorticity-stream-function model"]
tags: [shallow-water-equations, pdes]
type: concept
first_seen: scientific-computing/57
sources:
  - course: scientific-computing
    lecture: "57"
    timestamps: ["02:51", "13:00"]
---
# 2D Shallow Water Equations

A coupled 2D model in which vorticity is marched forward in time with a small diffusion term while the stream function satisfies a Poisson equation, producing hurricane-like dynamics from an elliptic Gaussian initial condition.

## Key Points from Sources

- **scientific-computing Lecture 57**

## Related Concepts

- [[Poisson Solve]] (composes) — The stream function is obtained by solving a Poisson equation each step.
- [[Spectral Method Implementation]] (example of) — Serves as the worked example for the spectral implementation.
