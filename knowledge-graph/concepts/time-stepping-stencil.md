---
aliases: ["time stepping map", "timestepping", "time stepping scheme", "numerical integrator", "stencil", "time-stepping scheme"]
tags: [time-stepping, numerical-methods, ode-solvers, time-steppers, finite-difference]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["07:03", "11:58", "12:52"]
  - course: scientific-computing
    lecture: "37"
    timestamps: ["00:13", "00:28"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["17:57", "18:11"]
---
# Time Stepping Stencil

A time-stepping scheme is a numerical method that advances a differential equation one small step delta t into the future, expressing the future solution as the current value plus a small correction.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 37**
- **scientific-computing Lecture 44**

## Related Concepts

- [[Accuracy and Stability]] (related to) — Schemes are judged primarily on accuracy and stability, then speed.
- [[Taylor Series Expansion]] (composes) — Schemes are derived by matching Taylor expansions of the update formula.
- [[Runge-Kutta Scheme]] (example of) — Runge-Kutta, Adams-Bashforth, and Adams-Moulton are all time steppers.
- [[Partial Differential Equation]] (related to) — Marches the time-dependent part of a PDE forward after converting it to ODEs.
- [[Discretized Laplacian]] (related to) — Uses the same neighbor structure as the discretized derivative operators.
