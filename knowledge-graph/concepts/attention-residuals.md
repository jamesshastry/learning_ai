---
aliases: ["AttnRes"]
tags: [architecture, residual, attention]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Attention Residuals

Each layer takes a softmax-weighted average of earlier layers' outputs, with a learned per-layer query and residual outputs as keys and values. Init is uniform over earlier layers, not identity, and softmax can skip layers, yet it works well in practice.

## Key Points from Sources

- **cs312 Lecture 11**
- **cs312 Lecture 18**

## Related Concepts

- [[Residual Connection]] (contrasts with) — Not identity-initialized
- [[Data-Constrained Training]] (related to) — Its gains transfer to the data-efficient regime
