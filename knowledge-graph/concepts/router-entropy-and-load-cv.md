---
aliases: []
tags: [moe, routing, diagnostics]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Router Entropy and Load CV

Two diagnostics for routers. Expert-load CV measures imbalance, and a plain learned router is jagged across layers with no pattern (mean 1.21, max 1.73). Normalized router entropy measures confidence, and it falls in later layers (0.81 at layer 4 to 0.13 at layer 8) because later layers have better embeddings.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Load Balancing Loss]] (related to) — CV is the quantity balancing losses reduce
