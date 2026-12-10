---
aliases: []
tags: [initialization, resnet]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["42:28", "44:31", "45:41", "45:57", "53:39"]
---
# Residual Branch Scaling

Making each residual branch small, or scaled by a learnable scalar, at init. Options include $\alpha=1/\sqrt{L}$ (depth-muP style), SkipInit (learnable $\alpha=0$), Fixup (zero-init branches plus scalars) and ReZero. With no norm and $\alpha=1$ the net blows up after 16 layers, and dividing by $\sqrt2$ is stable forward but not backward, so a clean shortcut alone is not enough.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Batch Normalization]] (contrasts with) — Gets the same effect without normalization
- [[Residual Connection]] (related to) — Keeps the block near identity at init
- [[Maximal Update Parametrization]] (related to) — The 1/sqrt(L) scale comes from depth-muP
