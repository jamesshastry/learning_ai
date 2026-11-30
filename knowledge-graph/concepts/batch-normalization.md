---
aliases: ["BatchNorm", "batch norm"]
tags: [normalization, resnet]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Batch Normalization

Normalization over the batch. On the residual branch it keeps contributions $O(1)$ while the stream variance grows as $1+l$, so each block's relative contribution decays and the network is biased toward identity. This is why it permits much deeper ResNets.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Branch Scaling]] (related to) — Norm-free alternatives achieve the same shrinking
- [[Layer Normalization]] (related to) — Same variance-shrinking logic in LMs
