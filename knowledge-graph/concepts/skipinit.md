---
aliases: []
tags: [initialization, resnet, normalization-free]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["46:17", "47:17", "47:48", "53:28"]
---
# SkipInit

Replace batch norm with a learnable scalar $\alpha$ on each residual branch, initialized to 0, so the network starts as exactly the identity. The model could learn a large $\alpha$ and blow up, but it does not. It slowly brings the branches into use and trains at 1,000 layers about as well as batch norm. The speaker uses it to state a general rule: initialize hard architectures at identity.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Branch Scaling]] (part of) — One way to scale the branch at init
- [[Batch Normalization]] (contrasts with) — Removes the need for batch norm
