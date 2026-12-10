---
aliases: []
tags: [normalization, transformers, stability]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["48:19", "48:56", "49:59", "50:34", "52:09", "52:37"]
---
# Pre-LN vs Post-LN

Post-LN (the original Transformer) puts a LayerNorm on the residual path, so early signals are divided again and again and the last layers dominate gradients at init, which is why it needed warmup. Pre-LN moves the norm into the branch, keeps a clean path, and is used by almost everyone, but its stream RMS still grows ("grow, divide, grow, divide") and it favors the first layers. Many recent models put norms both before and after each block.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Pre-Norm]] (related to) — Pre-LN is the pre-norm transformer layout
- [[Layer Normalization]] (related to) — The two layouts differ only in norm placement
- [[Curse of Depth]] (related to) — Placement decides which layers are redundant
