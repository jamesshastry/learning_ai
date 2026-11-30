---
aliases: ["SkipInit", "Fixup", "ReZero"]
tags: [initialization, resnet]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Residual Branch Scaling

Making each residual branch small or learnable-scaled at initialization (a learnable $\alpha=0$, $\alpha=1/\sqrt L$, or Fixup zero-init). SkipInit with $\alpha=0$ trains at depth 1000 with about 94% accuracy even without batch norm, while $\alpha=1$ fails beyond 16 layers.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Batch Normalization]] (contrasts with) — Gets the same effect without normalization
- [[Residual Connection]] (uses) — Keeps the block near identity at init
