---
aliases: ["Calculus Chain Rule", "Composite Function Differentiation"]
tags: [calculus, backpropagation, theory, mathematics]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["42:15", "54:00"]
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Chain Rule

A calculus rule for differentiating composite functions: if z = f(y) and y = g(x), then dz/dx = (dz/dy) * (dy/dx). In the context of neural networks with intermediate variable q: df/dx = (df/dq) * (dq/dx), where df/dq is the upstream gradient and dq/dx is the local gradient. The foundation of backpropagation.

## Key Points from Sources

- **cs221 Lecture 02**
- **cs4756 Lecture 04**

## Related Concepts

- [[Backpropagation]] (prerequisite for) — Backward methods apply the chain rule locally at each node
- [[Computation Graph]] (related to) — Graph structure makes the chain rule visual
- [[Backpropagation]] (enables) — Backpropagation is a direct application of the chain rule through a computational graph
