---
aliases: []
tags: [games, optimization, search]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["52:12", "57:48", "1:02:17"]
---
# Alpha-Beta Pruning

An exact speedup for minimax. Each max node keeps a lower bound alpha and each min node an upper bound beta, and a node is pruned if its bounds do not overlap with those of every ancestor. The amount of pruning depends on child ordering, and the worst case remains exponential.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Branch and Bound]] (example of) — Applies branch and bound to game trees
- [[Move Ordering]] (uses) — Ordering determines how much is pruned
- [[Minimax]] (component of) — Computes the same value with fewer nodes
