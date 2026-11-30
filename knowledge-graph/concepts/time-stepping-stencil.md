---
aliases: ["delta-t advance", "frame loop", "time stepping map", "timestepping", "time stepping scheme", "numerical integrator", "stencil", "time-stepping scheme", "time stepping", "marching forward in time", "Time Stepper", "Method of Lines"]
tags: [simulation, animations, time-stepping, numerical-methods, ode-solvers, time-steppers, finite-difference, method-of-lines, pde-solvers]
type: concept
first_seen: scientific-computing/33
sources:
  - course: scientific-computing
    lecture: "33"
    timestamps: ["02:36", "03:02"]
  - course: scientific-computing
    lecture: "34"
    timestamps: ["07:03", "11:58", "12:52"]
  - course: scientific-computing
    lecture: "37"
    timestamps: ["00:13", "00:28"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["17:57", "18:11"]
  - course: scientific-computing
    lecture: "49"
    timestamps: ["00:19", "14:33"]
---
# Time Stepping Stencil

A solution technique for partial differential equations in which the solution is built up one time "line" at a time, starting at t=0 and advancing by delta t into the future repeatedly to march the solution forward.

## Key Points from Sources

- **scientific-computing Lecture 33**
- **scientific-computing Lecture 34**
- **scientific-computing Lecture 37**
- **scientific-computing Lecture 44**
- **scientific-computing Lecture 49**

## Related Concepts

- [[Frame]] (prerequisite for) — Each time step produces the data plotted in the next frame.
- [[Animation]] (related to) — The sequence of time steps yields the temporal dynamics shown in the movie.
- [[Accuracy and Stability]] (related to) — Schemes are judged primarily on accuracy and stability, then speed.
- [[Taylor Series Expansion]] (composes) — Schemes are derived by matching Taylor expansions of the update formula.
- [[Runge-Kutta Schemes]] (example of) — Runge-Kutta, Adams-Bashforth, and Adams-Moulton are all time steppers.
- [[Partial Differential Equation]] (related to) — Marches the time-dependent part of a PDE forward after converting it to ODEs.
- [[Discretized Laplacian]] (related to) — Uses the same neighbor structure as the discretized derivative operators.
- [[Spatial Discretization]] (prerequisite for) — Space must be discretized before the solution can be marched forward in time.
- [[Numerical Stability]] (related to) — Each time step must be chosen so the marching scheme remains stable.
