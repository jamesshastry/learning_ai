---
aliases: ["Spurious Local Minima", "local minima", "global minimum"]
tags: [critical-points, optimization, local-minima]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
  - course: scientific-computing
    lecture: "23"
    timestamps: ["01:37", "03:56"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["02:33", "13:49"]
---
# Local Minimum

A critical point with all-positive Hessian curvature. Bray and Dean tie the error above the global minimum to the fraction of negative eigenvalues, so true local minima have loss near the global minimum and become exponentially unlikely with dimension. Some problems provably have none, such as nonconvex matrix completion, though counterexamples exist.

## Key Points from Sources

- **cs312 Lecture 08**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Saddle Point]] (contrasts with) — Saddles dominate
- [[Hessian Spectrum]] (uses) — Wigner semicircle shifted by error
- [[Optimization]] (related to) — Derivative-free iterative methods typically converge here from an initial guess.
- [[Gradient Descent]] (related to) — Gradient descent typically converges to a local minimum determined by the starting guess.
- [[Initial Guess]] (related to) — A poor initial guess can trap the algorithm in a distant, useless local minimum.
