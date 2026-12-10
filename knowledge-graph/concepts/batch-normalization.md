---
aliases: ["BatchNorm", "batch norm"]
tags: [normalization, resnet]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["41:04", "42:07", "43:17", "43:54"]
---
# Batch Normalization

Normalization over the batch. On the residual branch it makes each block add a unit-size amount, so the stream grows like $1+l$ instead of $2^l$. This sets the ratio of branch to stream, so each block's relative share shrinks with depth and the net leans toward the identity. For this argument it is interchangeable with LayerNorm.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Branch Scaling]] (related to) — Norm-free methods get the same shrinking effect
- [[Layer Normalization]] (related to) — Same variance logic in language models
