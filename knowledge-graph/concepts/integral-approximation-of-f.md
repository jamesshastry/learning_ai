---
aliases: ["polynomial approximation of the integral"]
tags: [multistep-methods, polynomial-approximation]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["03:18", "05:46"]
---
# Integral Approximation of f

The core Adams idea of replacing the function f inside the integral over one time slice with a polynomial of increasing degree; the polynomial's degree and choice of time points determine the scheme's order and whether it is explicit or implicit.

## Key Points from Sources

- **scientific-computing Lecture 35**

## Related Concepts

- [[Adams Methods]] (part of) — The approximation technique underlying every Adams scheme.
- [[Euler Method]] (prerequisite for) — A constant polynomial gives Euler; richer polynomials give higher-order schemes.
