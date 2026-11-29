---
aliases: ["Convergence and Divergence", "fixed point", "convergence tolerance", "stopping criterion"]
tags: [convergence, iteration, fixed-point, optimization]
type: concept
first_seen: scientific-computing/04
sources:
  - course: scientific-computing
    lecture: "04"
    timestamps: ["04:24", "05:28"]
  - course: scientific-computing
    lecture: "10"
    timestamps: ["03:11"]
  - course: scientific-computing
    lecture: "11"
    timestamps: ["14:21", "16:37"]
---
# Convergence

The behavior of an iteration scheme as it either approaches a fixed point (convergence) or moves away from it (divergence); each can occur in a monotone or oscillatory manner, with divergence detectable by values growing very large.

## Key Points from Sources

- **scientific-computing Lecture 04**
- **scientific-computing Lecture 10**
- **scientific-computing Lecture 11**

## Related Concepts

- [[Fixed Point]] (related to) — Convergence is measured relative to a fixed point; unstable fixed points cause divergence.
- [[Iterative Methods]] (part of) — Convergence behavior characterizes the outcome of an iteration scheme.
- [[Jacobi Iteration]] (related to) — The iteration is run until the values converge to the fixed point.
- [[Divergence]] (contrasts with) — An iteration can instead diverge, with solutions blowing up to infinity.
- [[Learning Rate]] (related to) — The choice of step size governs how quickly convergence is reached.
- [[Gradient Descent]] (related to) — Iteration continues until the convergence criterion is satisfied.
