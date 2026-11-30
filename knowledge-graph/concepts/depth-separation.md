---
aliases: ["Depth vs Width Separation", "Telgarsky Depth Separation"]
tags: [theory, depth, width]
type: concept
first_seen: cs312/14
sources:
  - course: cs312
    lecture: "14"
    timestamps: []
---
# Depth Separation

Telgarsky's theorem shows that a ReLU network of depth 2k^3+8 and width 3 cannot be matched in L1 by a network of depth at most k and width below 2^k, with a gap of at least 1/64. Shallow nets need exponentially many units. Related results give exponential region counts with depth and a 2-layer vs 3-layer radial separation.

## Key Points from Sources

- **cs312 Lecture 14**

## Related Concepts

- [[Sawtooth Construction]] (uses) — Proof builds high-frequency folds
- [[Linear Regions of ReLU Networks]] (related to) — Montufar et al. region counts
- [[Expressivity]] (part of) — Refined theory of expressivity
