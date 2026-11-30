---
aliases: ["Fixed Point of an Iteration"]
tags: [theory, fixed-point, iteration]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["56:09", "1:04:38"]
  - course: scientific-computing
    lecture: "04"
    timestamps: ["03:16", "03:81"]
---
# Fixed Point

A value function unchanged by an operator, for example V^pi = B^pi V^pi for policy evaluation or V* = B V*. Repeatedly applying a contraction converges to its unique fixed point regardless of initialization.

## Key Points from Sources

- **cs234 Lecture 02**
- **scientific-computing Lecture 04**

## Related Concepts

- [[Bellman Contraction]] (related to) — Contraction guarantees uniqueness of the fixed point
- [[Policy Evaluation]] (related to) — Evaluation computes the fixed point of B^pi
- [[Convergence]] (related to) — A fixed point can be stable (attracting) or unstable (repelling).
- [[Root Finding]] (related to) — Fixed points relate directly to finding roots of functions.
