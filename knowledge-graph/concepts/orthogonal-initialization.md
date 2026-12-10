---
aliases: ["orthogonal init"]
tags: [initialization, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["04:37", "01:04:44", "01:07:00", "01:07:25"]
---
# Orthogonal Initialization

Setting each weight matrix to a random orthogonal matrix, so each layer is a rotation at init and neither shrinks nor grows signals. Work by Saxe, Ganguli and McClelland showed it keeps the linear Jacobian at 1. With tanh and very small preactivations (so tanh is nearly linear) it trains a 10,000-layer ConvNet without skips, though that net is only as good as a 1,000-layer one.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Weight Initialization]] (part of) — A specific choice of init distribution
- [[Dynamical Isometry]] (enables) — Main tool for keeping singular values near 1
