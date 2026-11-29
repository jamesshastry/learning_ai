---
aliases: ["nonlinear inner products", "nonlinearity cost"]
tags: [reduced-order-modeling, galerkin-projection, interpolation]
type: concept
first_seen: scientific-computing/102
sources:
  - course: scientific-computing
    lecture: "102"
    timestamps: ["11:09", "11:29", "11:46"]
---
# Nonlinear Term Bottleneck

The expense of evaluating projected nonlinear terms, which requires mapping from a-space back to u-space at each update and projecting down again. Without interpolation-based remedies (Chapter 12), this negates the ROM's savings.

## Key Points from Sources

- **scientific-computing Lecture 102**

## Related Concepts

- [[Reduced Order Model]] (component of) — Solving it is one of the two required pieces of a real ROM.
