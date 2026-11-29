---
aliases: ["HiTS", "multiscale hierarchical scheme"]
tags: [multiscale, hierarchical-architecture, deep-learning, time-stepping]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["08:44", "09:10", "10:12", "11:14", "31:00"]
---
# Hierarchical Multiscale Time Stepper

An architecture that trains several neural flow-map networks with different step sizes (e.g. 4Δt, 2Δt, Δt) and couples them: coarse networks march far forward in few steps to limit error accumulation, while fine networks supply accurate local predictions instead of interpolation between coarse steps.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Neural Network Time-Stepper]] (composes) — built from multiple single-scale flow-map networks
- [[Exploding and Vanishing Gradient Problem]] (contrasts with) — small per-network p keeps backpropagation depth shallow
- [[Parallel-in-Time Stepping]] (enables) — coarse states partition the time axis into independent subintervals
