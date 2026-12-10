---
aliases: ["end-to-end Jacobian", "Jacobian matrix", "gradient of F"]
tags: [theory, gradients, jacobian, gradient]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["32:05", "01:02:14", "01:04:08", "01:11:44"]
  - course: scientific-computing
    lecture: "14"
    timestamps: ["04:30", "05:40"]
---
# Jacobian

The linear map you get by linearizing the whole network at init (a first-order Taylor expansion from inputs to outputs). It tells how gradients propagate. If it is low rank it collapses some gradient directions. If it is near the identity, signals pass through unchanged. It is too complex to derive in theory but its spectrum can be computed numerically.

## Key Points from Sources

- **cs312 Lecture 11**
- **scientific-computing Lecture 14**

## Related Concepts

- [[Dynamical Isometry]] (prerequisite for) — Isometry is a condition on its spectrum
- [[Gradient Descent]] (part of) — Computing the Jacobian is how the algorithm finds the downhill direction.
- [[Multivariate Newton's Method]] (part of) — The step is obtained by solving a linear system involving the Jacobian.
