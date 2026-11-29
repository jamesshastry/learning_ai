---
aliases: ["adams bashforth", "explicit multistep"]
tags: [adams-bashforth, multistep-methods]
type: concept
first_seen: scientific-computing/35
sources:
  - course: scientific-computing
    lecture: "35"
    timestamps: ["06:12"]
---
# Adams-Bashforth

An explicit multistep Adams scheme that approximates f by a polynomial through the current and past time points; the two-point (current and one-past) version is a second-order, two-step scheme.

## Key Points from Sources

- **scientific-computing Lecture 35**

## Related Concepts

- [[Adams Methods]] (part of) — The explicit branch of the Adams family, using past points only.
- [[Predictor-Corrector Method]] (composes) — Serves as the predictor step, forecasting the future value.
