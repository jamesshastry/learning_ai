---
aliases: ["adaptive stepper", "adaptive time stepper", "adaptive stepping", "adaptive steppers"]
tags: [adaptive-time-stepping, ode-solvers, time-stepping, adaptive-stepping]
type: concept
first_seen: scientific-computing/37
sources:
  - course: scientific-computing
    lecture: "37"
    timestamps: ["01:20", "02:17", "05:53"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["07:44", "07:56"]
---
# Adaptive Time Stepping

A technique that automatically selects the largest safe time step by comparing solutions computed at different delta t values against a tolerance, shrinking the step where the solution changes rapidly and growing it where it is smooth.

## Key Points from Sources

- **scientific-computing Lecture 37**
- **scientific-computing Lecture 52**

## Related Concepts

- [[Time Stepping Stencil]] (part of) — An adaptive stepper wraps a base time stepper to choose its step size.
- [[Numerical Stiffness]] (related to) — Stiff regions force the adaptive stepper to repeatedly halve delta t.
