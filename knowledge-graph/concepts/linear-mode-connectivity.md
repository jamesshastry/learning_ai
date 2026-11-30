---
aliases: ["LMC"]
tags: [loss-landscape, mode-connectivity]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: []
---
# Linear Mode Connectivity

Whether the loss stays low along the straight line between two trained solutions. In the forked-run grid, branches from a long shared prefix are linearly connected, while at higher LR and longer branches they sit in different basins and the interpolation crosses an error barrier.

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Averaging]] (enables) — Averaging helps only when the endpoints share a basin
- [[Learning Rate]] (related to) — Higher LR gives higher error barriers (Altintas et al.)
