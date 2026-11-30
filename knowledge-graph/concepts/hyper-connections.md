---
aliases: ["mHC", "Manifold-Constrained Hyper-Connections"]
tags: [architecture, residual, stability]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: []
---
# Hyper-Connections

Multiple residual streams with learned or data-dependent mixing weights, initialized so $A=I$ and $B=1$ (equivalent to Pre-LN). They train faster but gain products can drift, so mHC constrains the mixing matrix to be doubly stochastic (the Birkhoff polytope) for stable propagation. mHC is used in DeepSeek-V4.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Stream]] (contrasts with) — Replaces the single stream with several
- [[Signal Propagation Theory]] (uses) — Doubly stochastic constraint chosen to keep signal gain stable
