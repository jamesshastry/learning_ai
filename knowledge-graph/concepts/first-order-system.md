---
aliases: ["system of first order equations", "state variables", "first order system", "state-space form", "system of first order ODEs", "First-Order System Conversion", "First-Order System Reformulation"]
tags: [first-order-system, differential-equations, numerical-methods]
type: concept
first_seen: scientific-computing/34
sources:
  - course: scientific-computing
    lecture: "34"
    timestamps: ["22:28", "23:01", "23:25"]
  - course: scientific-computing
    lecture: "38"
    timestamps: ["08:30"]
  - course: scientific-computing
    lecture: "39"
    timestamps: ["02:16", "02:42"]
  - course: scientific-computing
    lecture: "41"
    timestamps: ["01:16", "01:27"]
---
# First-Order System

A first-order system rewrites a higher-order differential equation by defining new variables for the function and its lower derivatives, so the equation becomes a set of coupled first-order equations suitable for a time-stepping solver.

## Key Points from Sources

- **scientific-computing Lecture 34**
- **scientific-computing Lecture 38**
- **scientific-computing Lecture 39**
- **scientific-computing Lecture 41**

## Related Concepts

- [[Fourth-Order Runge-Kutta]] (prerequisite for) — Solvers like Runge-Kutta require the equation as a first-order system.
- [[Differential Equation]] (related to) — It is an equivalent reformulation of any higher-order differential equation.
- [[Numerical Time Stepper]] (prerequisite for) — The first-order system form is what odeint integrates.
- [[Boundary Value Problem]] (related to) — Used to express the BVP right-hand side for numerical marching.
- [[Boundary Value Problem]] (prerequisite for) — Converting to first-order form is a necessary step to solve the BVP numerically.
- [[Shooting Method]] (related to) — The same first-order reformulation is required for shooting.
