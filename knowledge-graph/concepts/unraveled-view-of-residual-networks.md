---
aliases: ["unraveled view"]
tags: [architecture, gradient-flow]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["01:12", "01:39", "02:51"]
---
# Unraveled View of Residual Networks

Expanding a residual network into the many paths through its blocks. Whatever an early layer writes to the stream affects every later layer, so early layers have more influence on the output and get larger gradients. Later layers compete for influence by writing larger values, which makes the stream norm grow with depth.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Connection]] (related to) — Interpretation of residual stacks
- [[Residual Stream Norm Growth]] (related to) — Explains why later layers grow the stream
