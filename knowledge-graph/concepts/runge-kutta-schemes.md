---
aliases: ["runge-kutta", "RK schemes", "Runge-Kutta", "fourth-order Runge-Kutta", "ODE45", "Runge-Kutta Scheme"]
tags: [time-stepping, derivative-approximation, runge-kutta, ode-solvers]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["02:11"]
  - course: scientific-computing
    lecture: "37"
    timestamps: ["07:08", "07:30", "15:47"]
---
# Runge-Kutta Schemes

A family of time-stepping algorithms; a bulletproof fourth-order Runge-Kutta with a built-in adaptive stepper (such as MATLAB's ODE45) is the recommended default for solving differential equations.

## Key Points from Sources

- **scientific-computing Lecture 35**
- **scientific-computing Lecture 37**

## Related Concepts

- [[Euler Method]] (related to) — Both approximate the derivative to advance the solution in time.
- [[Adaptive Time Stepping]] (composes) — Good Runge-Kutta implementations have an adaptive stepper built in.
- [[Time Stepping Stencil]] (example of) — A specific class of time-stepping schemes.
