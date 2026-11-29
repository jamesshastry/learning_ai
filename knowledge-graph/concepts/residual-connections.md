---
aliases: ["Skip Connections", "skip connection", "residual connections"]
tags: [architecture, optimization]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["50:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["01:22:26", "01:23:26"]
---
# Residual Connections

Instead of a sublayer computing f(x), it outputs f(x) + x, so the layer modifies its input rather than replacing it. Lets features pass directly through deep networks and helps backpropagation.

## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cme295 Lecture 01**

## Related Concepts

- [[Transformer Architecture]] (part of) — Residual connections wrap every sub-layer in the transformer
- [[Layer Normalization]] (related to) — Layer normalization is applied after each residual connection
