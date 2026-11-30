---
aliases: ["d-separation"]
tags: [probability, graphical-models, probabilistic-models, inference]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["07:21", "01:07:31", "01:08:39", "01:10:03"]
  - course: cs221
    lecture: "14"
    timestamps: ["05:00", "05:35", "12:02"]
---
# Conditional Independence

A and B are conditionally independent given C if and only if every path from A to B is blocked by nodes in C. A path is blocked by a chain or fork through a conditioned node, or by a v-structure whose collider and descendants are not conditioned on. Independence lets inference split into separate pieces.

## Key Points from Sources

- **cs221 Lecture 13**
- **cs221 Lecture 14**

## Related Concepts

- [[Independence]] (contrasts with) — Conditioning can create or destroy independence
- [[Graph-Based Independence Test]] (enables) — The graph procedure decides it
- [[Explaining Away]] (related to) — Collider case
- [[Explaining Away]] (example of) — V-structure case where conditioning creates dependence
- [[Bayesian Network]] (part of) — Reads independence off the graph structure
