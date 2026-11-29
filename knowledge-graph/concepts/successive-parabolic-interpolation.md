---
aliases: ["parabolic interpolation", "fminbnd"]
tags: [derivative-free, parabolic-interpolation]
type: concept
first_seen: scientific-computing/23
sources:
  - course: scientific-computing
    lecture: "23"
    timestamps: ["12:29", "17:38"]
---
# Successive Parabolic Interpolation

A derivative-free method that fits a parabola through three points, differentiates it to locate its minimum, and uses that point as the new middle point, iterating until convergence; implemented in SciPy as fminbnd.

## Key Points from Sources

- **scientific-computing Lecture 23**

## Related Concepts

- [[Lagrange Polynomial Coefficients]] (prerequisite for) — The parabola through three points is fit using the Lagrange polynomial formula.
- [[Golden Search]] (related to) — Both are iterative interval-squeezing, derivative-free minimizers.
