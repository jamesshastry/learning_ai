---
aliases: ["Q1", "Q2", "model-reality mismatch", "chaos", "initial-condition uncertainty"]
tags: [model-error, initial-conditions, dynamical-systems, uncertainty, chaos, sensitivity-to-initial-conditions]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["02:11", "02:43", "03:05", "03:18"]
  - course: scientific-computing
    lecture: "113"
    timestamps: ["02:10", "02:57", "03:11"]
---
# Model Error and Initial-Condition Error

Q1 is the mismatch between the governing equations f and true physics — neglected physics or unmodeled stochastic terms — and is never directly accessible. Q2 is the inability to measure the initial state y0 exactly. Both make the model side of the forecast imperfect.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 113**

## Related Concepts

- [[Variational Quadratic Form]] (component of) — Q1 is integrated over the trajectory and Q2 enters as a point term
- [[Data Assimilation]] (enables) — chaotic divergence is exactly the failure mode assimilation is deployed against
