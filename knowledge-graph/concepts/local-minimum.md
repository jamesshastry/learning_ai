---
aliases: ["Spurious Local Minima", "local minima", "global minimum"]
tags: [critical-points, optimization, local-minima]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["06:48", "55:50", "01:04:19", "01:05:21"]
  - course: scientific-computing
    lecture: "23"
    timestamps: ["01:37", "03:56"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["02:33", "13:49"]
---
# Local Minimum

A critical point where all Hessian eigenvalues are positive. By Bray and Dean, local minima are rare in high dimensions and have loss close to the global minimum, so little is lost by landing in one. Some problems provably have none (matrix completion, a one-layer linear MLP), though natural models with local minima also exist.

## Key Points from Sources

- **cs312 Lecture 08**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Saddle Point]] (contrasts with) — Saddles dominate in high dimensions
- [[Critical Point Index]] (related to) — Index 0 implies low error
- [[Optimization]] (related to) — Derivative-free iterative methods typically converge here from an initial guess.
- [[Gradient Descent]] (related to) — Gradient descent typically converges to a local minimum determined by the starting guess.
- [[Initial Guess]] (related to) — A poor initial guess can trap the algorithm in a distant, useless local minimum.
