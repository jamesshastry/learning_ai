---
aliases: ["direct method", "direct solve technique"]
tags: [direct-solve, boundary-value-problems]
type: concept
first_seen: scientific-computing/40
sources:
  - course: scientific-computing
    lecture: "40"
    timestamps: ["00:41", "10:20"]
---
# Direct Solve

A global strategy that discretizes the entire boundary value problem across the domain and solves it all at once as a single linear system, rather than marching across it.

## Key Points from Sources

- **scientific-computing Lecture 40**

## Related Concepts

- [[Finite Difference Approximation]] (prerequisite for) — Direct solve relies on finite differences to discretize the derivatives.
- [[Linear System (Ax = b)]] (composes) — The discretized BVP is assembled into an Ax = b system.
- [[Shooting Method]] (contrasts with) — Solves the whole domain at once instead of marching from one boundary.
