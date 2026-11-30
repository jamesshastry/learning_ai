---
aliases: ["unraveled view"]
tags: [architecture, gradient-flow]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Unraveled View of Residual Networks

A residual network can be expanded into an ensemble of paths of different lengths through the blocks. Deeper blocks contribute exponentially less to the output, so they need larger magnitude to matter, and earlier layers naturally receive larger gradients.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Connection]] (related to) — Interpretation of residual stacks
- [[Residual Stream Norm Growth]] (related to) — Intuition for why later layers grow larger
