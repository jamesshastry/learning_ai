---
aliases: ["moralization test"]
tags: [graphical-models, algorithm]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["01:11:16", "01:12:10", "01:12:29"]
---
# Graph-Based Independence Test

To decide whether A and B are independent given C, shade the variables in C, recursively remove unshaded leaves, connect the parents of each remaining node ("marry" them), and check for a path from A to B that avoids shaded nodes. No such path means independence. Conditioning acts like blocking a path.

## Key Points from Sources

- **cs221 Lecture 13**

## Related Concepts

- [[Conditional Independence]] (uses) — Decides the property from graph structure
- [[Bayesian Network]] (component of) — Applied to the network graph
