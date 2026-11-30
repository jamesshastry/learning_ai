---
aliases: ["einops einsum", "Einstein summation"]
tags: [tensors, linear-algebra, library]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["02:27", "08:00", "15:03"]
---
# Einsum

A single function that names the axes of each input tensor and, for every assignment of the input axes, multiplies the corresponding elements and accumulates them into the output element indexed by the output axes. Output axes are a subset of the input axes, and omitted axes are summed out. Dot products, outer products, transposes, row and column sums and matrix products are all special cases.

## Key Points from Sources

- **cs221 Lecture 02**

## Related Concepts

- [[Tensor]] (uses) — Operates on named axes of tensors
- [[Computation Graph]] (related to) — Could be used inside graph nodes, with an einsum counterpart in the backward pass
