---
aliases: ["multivariate Newton", "Newton step for systems"]
tags: [newton-raphson, nonlinear-systems]
type: concept
first_seen: scientific-computing/14
sources:
  - course: scientific-computing
    lecture: "14"
    timestamps: ["05:00", "07:31"]
---
# Multivariate Newton's Method

An iterative method for nonlinear systems that guesses a solution and updates it by Delta x found from solving the linear system J·Delta x = F at each step until the norm of F is below a tolerance.

## Key Points from Sources

- **scientific-computing Lecture 14**

## Related Concepts

- [[Jacobian]] (composes) — Each step uses the Jacobian to determine the downhill direction.
- [[Gradient Descent]] (related to) — The update procedure is a gradient-descent-style walk downhill.
