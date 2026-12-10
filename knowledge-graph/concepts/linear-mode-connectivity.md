---
aliases: ["LMC"]
tags: [loss-landscape, mode-connectivity]
type: concept
first_seen: cs312/10
sources:
  - course: cs312
    lecture: "10"
    timestamps: ["00:31", "01:39", "01:52"]
---
# Linear Mode Connectivity

Whether the loss stays low along the straight line between two trained solutions. In the forked-run grid, branches from a long shared prefix are linearly connected. Raising the LR from .003 to .01 makes the barrier between modes higher, so the cell closest to the barrier (short prefix, long branch) loses connectivity and the weight average lands on the barrier. Papers report the same LR effect (Altintas et al.).

## Key Points from Sources

- **cs312 Lecture 10**

## Related Concepts

- [[Weight Averaging]] (enables) — Averaging helps only when the endpoints share a basin
- [[Learning Rate]] (related to) — Higher LR gives a higher barrier
