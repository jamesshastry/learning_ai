---
aliases: ["computational graph"]
tags: [autodiff, backpropagation, data-structure, deep-learning]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["32:45", "36:08", "40:25"]
  - course: cs221
    lecture: "04"
    timestamps: ["01:19", "04:35", "07:31", "09:00", "10:48"]
---
# Computation Graph

A graph that represents a function as primitive operations over named values. Leaf (input) nodes hold fixed values and every other node is a primitive operation over its dependencies. A node stores a name, its dependencies, a value from the forward pass and a gradient from the backward pass, and the root holds the final result.

## Key Points from Sources

- **cs221 Lecture 02**
- **cs221 Lecture 04**

## Related Concepts

- [[Backpropagation]] (enables) — Backprop traverses the graph forward then backward
- [[Automatic Differentiation]] (component of) — Reverse-mode autodiff builds this graph explicitly
- [[PyTorch]] (component of) — Tensors are the nodes
