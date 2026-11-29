---
aliases: ["integrating factor", "mu", "integrating factor method"]
tags: [integrating-factor, exponential-integrators, ode-theory]
type: concept
first_seen: scientific-computing/37
sources:
  - course: scientific-computing
    lecture: "37"
    timestamps: ["08:14", "08:58", "11:04"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["04:02", "04:30"]
---
# Integrating Factor Method

An analytic solution technique that multiplies a differential equation by e^(-ct) so the left side becomes a perfect differential, allowing the linear part to be integrated exactly over each time step.

## Key Points from Sources

- **scientific-computing Lecture 37**
- **scientific-computing Lecture 58**

## Related Concepts

- [[Exponential Time Stepper]] (prerequisite for) — Provides the derivation that the exponential stepper is based on.
- [[Pseudo-Spectral Method with Filtering]] (prerequisite for) — The pseudo-spectral filtering method is built on this ODE technique.
