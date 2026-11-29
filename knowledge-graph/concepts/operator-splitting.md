---
aliases: ["operator splitting method", "split-step method"]
tags: [operator-splitting, numerical-methods]
type: concept
first_seen: scientific-computing/53
sources:
  - course: scientific-computing
    lecture: "53"
    timestamps: ["00:08", "02:42", "03:03"]
---
# Operator Splitting

A numerical technique for solving a PDE with multiple physics terms by advancing each term separately over a time step Δt, using the scheme best suited to that piece of physics, then composing the sub-steps.

## Key Points from Sources

- **scientific-computing Lecture 53**

## Related Concepts

- [[CFL Stability of Schemes]] (prerequisite for) — Splitting exploits the fact that different schemes are stable for different physics.
- [[Strang Splitting]] (related to) — Strang splitting is an improved, higher-order variant of operator splitting.
