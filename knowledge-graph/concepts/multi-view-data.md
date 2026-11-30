---
aliases: ["multi-view hypothesis"]
tags: [theory, ensembling, generalization]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Multi-View Data

Allen-Zhu and Li (2023) model data as having several features, any one of which classifies it correctly, while the best performance uses all of them. Parameter scaling tends to learn only one view. Ensemble members trained with more epochs and less regularization over-fit in different ways, which supports this view.

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Model Ensembling]] (enables) — Explains the lower asymptote
- [[Self-Distillation]] (related to) — Self-distillation viewed as implicit ensembling
