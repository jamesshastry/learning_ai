---
aliases: ["expectimax search"]
tags: [games, recurrence]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["20:47", "21:23", "25:12"]
---
# Expectimax

A recurrence for the optimal agent policy against a fixed, known opponent policy. It takes a max at agent nodes and a probability-weighted average at opponent nodes. Because of the max, it cannot be estimated by naive Monte Carlo sampling.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Value Iteration]] (related to) — Analogous to value iteration in MDPs
- [[Minimax]] (contrasts with) — Assumes a known opponent policy instead of a worst-case one
