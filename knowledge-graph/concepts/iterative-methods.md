---
aliases: ["iteration schemes", "iterative solvers", "GMRES", "BiCGSTAB"]
tags: [iterative-methods, ax-equals-b, iterative-solvers, gmres]
type: concept
first_seen: scientific-computing/10
sources:
  - course: scientific-computing
    lecture: "10"
    timestamps: ["00:08"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["14:13", "14:38"]
---
# Iterative Methods

A class of methods for solving Ax = b that repeatedly apply a loop, feeding current values back in to progressively refine the answer, rather than solving directly; exploited because computers excel at looping.

## Key Points from Sources

- **scientific-computing Lecture 10**
- **scientific-computing Lecture 47**

## Related Concepts

- [[Solving Ax = b]] (related to) — Provides a third way to solve Ax = b beyond Gaussian elimination and LU.
- [[Gaussian Elimination and LU Decomposition]] (contrasts with) — Iterative methods can beat the O(n^2) cost of LU for large-scale systems.
- [[Ax = b From Discretized PDEs]] (related to) — Used to solve the linear system efficiently.
- [[LU Decomposition]] (contrasts with) — They aim to beat the order N squared baseline set by LU decomposition.
- [[Initial Guess]] (related to) — Accept an initial guess x0 along with tolerance, iterations, and preconditioners.
