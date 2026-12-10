---
aliases: []
tags: [architecture, transformers]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["18:09", "41:24", "49:05"]
---
# Residual Stream

The running sum of block outputs that every layer reads from and adds to. Its size grows with depth: about $2^l$ with no norm, about $1+l$ with batch norm on the branch, and close to $e$ with a $1/\sqrt{L}$ branch scale. Blocks learn small corrections on top of it, with a few large contributors and a long tail of small ones.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Connection]] (part of) — Built by the identity path
- [[Hyper-Connections]] (contrasts with) — Hyper-connections use several mixed streams instead of one
