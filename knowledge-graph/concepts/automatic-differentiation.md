---
aliases: ["autodiff", "reverse mode automatic differentiation"]
tags: [autodiff, optimization]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["34:26", "35:07", "35:38"]
---
# Automatic Differentiation

Computing exact gradients by building an explicit computation graph and recursively traversing it, so the chain rule never has to be applied by hand. In this context it is reverse mode autodiff. The lecture attributes it to Werbos's thesis and to its popularization by Rumelhart and Hinton in the 1980s, and notes it is what PyTorch and JAX provide.

## Key Points from Sources

- **cs221 Lecture 02**

## Related Concepts

- [[Backpropagation]] (related to) — Backprop is the algorithm used for neural networks in this setting
- [[Computation Graph]] (uses) — Needs an explicit graph of primitive operations
