---
aliases: ["scipy odeint", "ODE integrator", "ODE solver", "odeint", "Runge-Kutta"]
tags: [python, numerical-methods, ode-integration]
type: concept
first_seen: scientific-computing/38
sources:
  - course: scientific-computing
    lecture: "38"
    timestamps: ["09:13", "09:58"]
  - course: scientific-computing
    lecture: "43"
    timestamps: ["02:17", "06:37"]
---
# Numerical Time Stepper

A Taylor-series-based integrator that advances a differential equation from t to t plus delta t given the equation's right-hand side.

## Key Points from Sources

- **scientific-computing Lecture 38**
- **scientific-computing Lecture 43**

## Related Concepts

- [[First-Order System Conversion]] (related to) — Requires the equation expressed as a first-order system.
- [[Shooting Method]] (related to) — Performs the across-domain march inside each shooting iteration.
- [[Neural Network Time-Stepper]] (contrasts with) — Requires the governing equations, whereas the neural stepper does not.
