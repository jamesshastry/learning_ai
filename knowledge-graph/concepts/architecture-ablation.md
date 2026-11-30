---
aliases: []
tags: [architecture, experiment-design]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["54:23", "55:25", "01:07:56"]
---
# Architecture Ablation

Retraining the default model with one component removed at a time (pre-norm, residuals, MLP, attention, positional embeddings) to rank importance. The baseline is best, attention matters far more than the MLP, removing residuals prevents training, and removing RoPE is fine.

## Key Points from Sources

- **cs312 Lecture 01**

## Related Concepts

- [[Residual Connection]] (related to) — The most critical component found
- [[Pre-Norm]] (related to) — Needs a lower learning rate rather than being unusable
