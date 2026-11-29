---
aliases: ["trapezoidal quadrature", "quadrature reweighting", "Simpson's rule POD"]
tags: [numerical-integration, trapezoid-rule, simpsons-rule, quadrature]
type: concept
first_seen: scientific-computing/104
sources:
  - course: scientific-computing
    lecture: "104"
    timestamps: ["11:34", "13:47", "15:08", "15:31"]
---
# Trapezoid Rule Equivalence

The observation that evaluating the time integral in R with the trapezoid rule makes the continuous formulation exactly equivalent to snapshot POD, and that higher-order quadrature such as Simpson's rule instead builds X = [u₁, 4u₂, 2u₃, 4u₄, …, u_M], giving better POD modes purely by rearranging and reweighting the data.

## Key Points from Sources

- **scientific-computing Lecture 104**

## Related Concepts

- [[Snapshot POD]] (enables) — trapezoidal quadrature is precisely what produces the snapshot covariance matrix
- [[Reduced Order Model]] (extends) — higher-order quadrature improves ROM modes at essentially no extra cost
