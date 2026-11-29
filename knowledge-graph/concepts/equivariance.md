---
aliases: ["translation equivariance"]
tags: [equivariance, convolution, spatial-structure, weight-sharing]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
---
# Equivariance

A property of a function f where, when the input undergoes a transformation T, the output transforms in a corresponding way: f(T(x)) = T(f(x)). For image representations, translation equivariance means that if the input image is shifted, the output feature map shifts by the same amount. Convolution is translation-equivariant by construction due to weight sharing — the same filter is applied at every spatial location. Equivariance preserves spatial structure and is essential for tasks like object detection and grasp detection where location matters.

## Key Points from Sources

- **cs4756 Lecture 16**

## Related Concepts

- [[Invariance and Equivariance]] (contrasts with) — Equivariance preserves transformation information; invariance discards it
- [[Convolution]] (enables) — The weight-sharing in convolution is what makes it translation-equivariant
