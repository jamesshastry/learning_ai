---
aliases: ["stiffness", "stiff problem", "numerical stiffness issues"]
tags: [numerical-stiffness, ode-solvers, cfl-condition, time-stepping]
type: concept
first_seen: scientific-computing/37
sources:
  - course: scientific-computing
    lecture: "37"
    timestamps: ["07:52", "10:43", "13:26"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["01:35", "06:48", "08:36"]
  - course: scientific-computing
    lecture: "58"
    timestamps: ["00:35", "02:59"]
---
# Numerical Stiffness

A condition where a model forces extremely small time steps, typically because higher-order derivatives or rapid transitions cause high wave numbers raised to a large power to amplify the solver's tiny numerical roundoff.

## Key Points from Sources

- **scientific-computing Lecture 37**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 58**

## Related Concepts

- [[Exponential Time Stepper]] (related to) — Exponential steppers are designed to eliminate stiffness from linear terms.
- [[CFL Condition]] (related to) — Stiffness shows up directly through the delta x exponent in the CFL number.
- [[High-Order Spatial Derivatives]] (related to) — Higher derivatives are a primary source of stiffness.
- [[Stiff Solver]] (prerequisite for) — Stiff problems require solvers built specifically for them.
- [[Wave Numbers]] (related to) — Arises when large wave numbers are raised to the power of the highest derivative.
