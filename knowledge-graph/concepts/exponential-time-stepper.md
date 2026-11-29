---
aliases: ["exponential integrator", "exponential Runge-Kutta"]
tags: [exponential-integrators, numerical-stiffness]
type: concept
first_seen: scientific-computing/37
sources:
  - course: scientific-computing
    lecture: "37"
    timestamps: ["07:52", "11:36", "13:57"]
---
# Exponential Time Stepper

An advanced scheme that analytically factors out the exponential behavior of a differential equation's linear term to remove numerical stiffness, enabling much larger, stable time steps.

## Key Points from Sources

- **scientific-computing Lecture 37**

## Related Concepts

- [[Integrating Factor Method]] (composes) — The exponential stepper is built from the integrating-factor derivation.
- [[Numerical Stiffness]] (contrasts with) — It specifically removes the stiffness the linear term would create.
