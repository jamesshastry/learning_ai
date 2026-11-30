---
aliases: ["pinning residual stream norms"]
tags: [stability, training, residual-stream]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Residual Norm Pinning

Fixing residual-stream norms partway through training. Done after some training it costs a loss gap of only 0.0043, since the shape is stable and expressivity is retained, but pinning to initialization values stops training entirely (loss equal to no residuals).

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Stream Norm Growth]] (related to) — Pinning freezes the growing norms
