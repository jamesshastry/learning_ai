---
aliases: ["trapezoid rule", "trapz", "cumtrapz", "trapezoidal integration"]
tags: [trapezoidal-rule, quadrature, numerical-integration]
type: concept
first_seen: scientific-computing/16
sources:
  - course: scientific-computing
    lecture: "16"
    timestamps: ["03:53", "04:27"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["05:36", "06:23"]
---
# Trapezoidal Rule

A numerical integration method that approximates the area under sampled data using trapezoids; trapz returns a single integral value and cumtrapz returns the cumulative running integral as a vector.

## Key Points from Sources

- **scientific-computing Lecture 16**
- **scientific-computing Lecture 17**

## Related Concepts

- [[Quadrature Rule]] (example of) — A simple two-point instance of the generic quadrature formula.
- [[Simpson's Rule]] (contrasts with) — Simpson's rule fits a parabola for higher accuracy than the trapezoid's straight top.
- [[Composite Rule]] (prerequisite for) — The composite trapezoidal rule is built by summing per-cell trapezoids.
- [[Quadrature Rule]] (contrasts with) — Trapz integrates sampled data points, whereas quad integrates a function directly.
