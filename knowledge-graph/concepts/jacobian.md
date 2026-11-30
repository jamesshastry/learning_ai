---
aliases: ["end-to-end Jacobian", "Jacobian matrix", "gradient of F"]
tags: [theory, gradients, jacobian, gradient]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
  - course: scientific-computing
    lecture: "14"
    timestamps: ["04:30", "05:40"]
---
# Jacobian

The matrix of derivatives of the last layer with respect to an earlier layer. Its spectrum shows how the network shrinks or explodes gradients across layers. The lecture tracks it alongside input correlation to describe geometry.

## Key Points from Sources

- **cs312 Lecture 11**
- **scientific-computing Lecture 14**

## Related Concepts

- [[Dynamical Isometry]] (prerequisite for) — Isometry is defined on its spectrum
- [[Gradient Descent]] (part of) — Computing the Jacobian is how the algorithm finds the downhill direction.
- [[Multivariate Newton's Method]] (part of) — The step is obtained by solving a linear system involving the Jacobian.
