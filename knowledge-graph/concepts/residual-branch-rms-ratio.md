---
aliases: []
tags: [mup, residual-stream, diagnostics]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["00:45", "02:24", "02:46"]
---
# Residual Branch RMS Ratio

The ratio of residual-stream RMS between two settings (for example independent vs shared blocks). Prescriptions that only multiply the branch by a power of the block count cancel in this ratio, so standard muP and depth-muP show similar ratios. CompleteP does not, because the embedding becomes a large constant offset.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[CompleteP]] (related to) — The exception whose ratio is much smaller
- [[Depth-Wise Maximal Update Parametrization]] (related to) — Shows a ratio similar to standard muP
