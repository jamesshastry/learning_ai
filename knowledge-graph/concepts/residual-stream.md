---
aliases: []
tags: [architecture, transformers]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Residual Stream

The running sum of block outputs that every layer reads from and writes to. Its variance grows with depth ($2^l$ unnormalized, $1+l$ with batch norm on the branch). Blocks learn small corrections on top of it.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Connection]] (component of) — Built by the identity path
- [[Hyper-Connections]] (contrasts with) — Hyper-connections use several mixed streams instead of one
