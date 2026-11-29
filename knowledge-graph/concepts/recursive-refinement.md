---
aliases: ["integral refinement", "recycling quadrature"]
tags: [recursive-refinement, numerical-integration]
type: concept
first_seen: scientific-computing/16
sources:
  - course: scientific-computing
    lecture: "16"
    timestamps: ["12:41", "13:00"]
---
# Recursive Refinement

A technique that improves an existing integral by expressing the fine (width H) quadrature as half of the coarse (width 2H) quadrature plus H times the missing intermediate points, recycling prior work instead of recomputing.

## Key Points from Sources

- **scientific-computing Lecture 16**

## Related Concepts

- [[Composite Rule]] (related to) — It builds on an already-computed composite quadrature.
- [[Quadrature Rule]] (related to) — Refines accuracy by adding contributions to the existing quadrature sum.
