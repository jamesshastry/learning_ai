---
aliases: ["complex method", "higher-order element"]
tags: [complex-elements, interpolation]
type: concept
first_seen: scientific-computing/62
sources:
  - course: scientific-computing
    lecture: "62"
    timestamps: ["13:33", "16:00", "24:23"]
---
# Complex Element

A finite element using higher-order polynomials (e.g. quadratics or cubics) on each patch, giving more fitting flexibility but requiring more points and coefficients (e.g. a 6x6 solve on a triangle) and more computational time.

## Key Points from Sources

- **scientific-computing Lecture 62**

## Related Concepts

- [[Simplex Element]] (contrasts with) — Trades higher accuracy for greater computational cost versus the simplex.
- [[Multiplex Element]] (related to) — Both extend the simplex; multiplex changes geometry, complex raises polynomial order.
