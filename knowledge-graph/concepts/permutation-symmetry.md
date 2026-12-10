---
aliases: ["Git Re-Basin"]
tags: [loss-landscape, pre-training]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["19:56", "20:49", "21:43"]
---
# Permutation Symmetry

Permuting the hidden neurons of an MLP (rows of incoming and columns of outgoing weights) keeps the same function with different weights. Git Re-Basin and Model Fusion via optimal transport claim independent runs share a basin up to such permutations. Weight or activation matching lets averaging work to some extent, but it still loses to ensembling, so the story explains only part of the gap.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Mode Connectivity]] (related to) — Proposed reason separate runs look disconnected
- [[Model Ensembling]] (contrasts with) — Ensembling still beats permuted averaging
