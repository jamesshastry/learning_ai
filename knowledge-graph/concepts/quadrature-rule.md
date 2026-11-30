---
aliases: ["quadrature", "weighted sum rule", "quad command", "quad"]
tags: [quadrature, numerical-integration, quad]
type: concept
first_seen: scientific-computing/16
sources:
  - course: scientific-computing
    lecture: "16"
    timestamps: ["02:40", "02:55"]
  - course: scientific-computing
    lecture: "17"
    timestamps: ["06:57"]
---
# Quadrature Rule

A generic recipe for numerical integration that approximates an integral as a weighted sum of function values, sum of w_k times f(x_k), where the weights w_k control accuracy and error.

## Key Points from Sources

- **scientific-computing Lecture 16**
- **scientific-computing Lecture 17**

## Related Concepts

- [[Trapezoidal Rule]] (example of) — The trapezoidal rule is a specific choice of quadrature weights.
- [[Simpson's Rule]] (example of) — Simpson's rule is a higher-order quadrature choice.
- [[dblquad]] (related to) — quad integrates in one dimension; dblquad extends the idea to two.
