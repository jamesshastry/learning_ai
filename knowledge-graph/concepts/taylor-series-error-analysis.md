---
aliases: ["order of accuracy", "discretization error", "Taylor expansion error", "second-order", "fourth-order", "step size DX", "Truncation Error"]
tags: [truncation-error, accuracy, taylor-series-error, numerical-integration, step-size]
type: concept
first_seen: scientific-computing/15
sources:
  - course: scientific-computing
    lecture: "15"
    timestamps: ["07:00", "10:33"]
  - course: scientific-computing
    lecture: "16"
    timestamps: ["04:14", "05:46"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["01:47", "04:44"]
---
# Taylor Series Error Analysis

The error from discarding higher-order Taylor series terms in a finite difference formula; it scales with a power of Δt (e.g., Δt² or Δt⁴), so more neighbors give a higher order and smaller error as Δt shrinks.

## Key Points from Sources

- **scientific-computing Lecture 15**
- **scientific-computing Lecture 16**
- **scientific-computing Lecture 17**

## Related Concepts

- [[Taylor Series Expansion]] (related to) — It is precisely the remainder term dropped from the Taylor expansion.
- [[Round-off Error]] (contrasts with) — Truncation shrinks with Δt while roundoff grows, together giving an optimal Δt.
- [[Trapezoidal Rule]] (related to) — Shows the trapezoid rule's error is H-squared accurate.
- [[Simpson's Rule]] (related to) — Shows Simpson's rule's error is H-to-the-fourth accurate.
- [[Finite Difference Method]] (related to) — Choosing DX and formula order controls differentiation error.
