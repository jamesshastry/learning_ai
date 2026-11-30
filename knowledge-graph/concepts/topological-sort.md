---
aliases: ["topological ordering"]
tags: [algorithm, graphs]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["51:18", "55:03"]
---
# Topological Sort

An ordering of graph nodes in which every node comes after all of its dependencies. Backpropagation uses it to run the forward pass and the reverse of it for the backward pass. It is needed because the structure is generally a graph and the same input can appear in several places, so gradients must be accumulated correctly.

## Key Points from Sources

- **cs221 Lecture 02**

## Related Concepts

- [[Backpropagation]] (component of) — First step of the algorithm
- [[Computation Graph]] (uses) — Applied to the node dependency structure
