---
aliases: []
tags: [normalization, transformers, stability]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Pre-LN vs Post-LN

Pre-LN keeps a clean residual path and the stream variance grows like $l$. Post-LN normalizes the stream, scaling the identity path by about $1/\sqrt{1+\mathrm{Var}F}$ per block, which attenuates early signals and concentrates gradients at the end, hence the need for warmup. Peri-LN (norms before and after, as in OLMo and Gemma) controls output growth and the backward pass.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Layer Normalization]] (uses) — Differ only in placement
- [[Curse of Depth]] (related to) — Placement decides which layers are redundant
