---
aliases: ["higher derivatives", "hyper-diffusion"]
tags: [high-order-derivatives, numerical-stiffness]
type: concept
first_seen: scientific-computing/52
sources:
  - course: scientific-computing
    lecture: "52"
    timestamps: ["02:34", "05:24", "05:47"]
---
# High-Order Spatial Derivatives

Spatial derivatives of order two or higher whose discretization places a larger power of delta x under the CFL number; a second derivative gives delta x squared, a fourth (hyper-diffusion) delta x to the fourth, a sixth delta x to the sixth.

## Key Points from Sources

- **scientific-computing Lecture 52**

## Related Concepts

- [[Numerical Stiffness]] (related to) — The higher the derivative, the more severe the stiffness and refinement cost.
- [[Diffusion Equation]] (example of) — The diffusion and hyper-diffusion equations illustrate this scaling.
