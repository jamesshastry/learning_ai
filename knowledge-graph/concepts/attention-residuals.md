---
aliases: ["AttnRes"]
tags: [architecture, residual, attention, residual-stream]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:18:08", "01:18:55"]
  - course: cs312
    lecture: "13"
    timestamps: ["19:58", "20:36", "21:12", "21:53"]
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Attention Residuals

Attention in the depth direction: each layer takes a softmax-weighted average of earlier layers' outputs, with a learned per-layer query. Init is uniform over earlier layers, not identity, and it can skip layers, yet it works well. Only flashed at the end of this lecture and covered at the start of the next one.

## Key Points from Sources

- **cs312 Lecture 11**
- **cs312 Lecture 13**
- **cs312 Lecture 18**

## Related Concepts

- [[Residual Connection]] (contrasts with) — Not identity-initialized
- [[Residual Connection]] (related to) — Replaces the fixed sum with a learned mix over layers
- [[Data-Constrained Training]] (related to) — Its gains transfer to the data-efficient regime
