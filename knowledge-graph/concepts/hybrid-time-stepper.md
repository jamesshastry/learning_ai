---
aliases: ["neural-numerical hybrid stepper"]
tags: [runge-kutta, hybrid-methods, acceleration, real-time-simulation]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["22:25", "23:13", "23:53", "27:02"]
---
# Hybrid Time Stepper

A scheme where a large-scale neural network trained offline on simulation data is used online to cheaply jump to a few far-future states, breaking a costly high-dimensional simulation into independent subintervals that a classical solver such as Runge-Kutta 45 integrates in parallel.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Hierarchical Multiscale Time Stepper]] (extends) — applies the multiscale coupling idea to classical numerical solvers
- [[Error Accumulation]] (contrasts with) — trades a small accuracy loss against large efficiency gains
