---
aliases: ["Calculus Chain Rule", "Composite Function Differentiation"]
tags: [theory, mathematics]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Chain Rule

A calculus rule for differentiating composite functions: if z = f(y) and y = g(x), then dz/dx = (dz/dy) * (dy/dx). In the context of neural networks with intermediate variable q: df/dx = (df/dq) * (dq/dx), where df/dq is the upstream gradient and dq/dx is the local gradient. The foundation of backpropagation.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Backpropagation]] (enables) — Backpropagation is a direct application of the chain rule through a computational graph
