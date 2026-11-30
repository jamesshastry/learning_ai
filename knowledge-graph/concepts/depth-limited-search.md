---
aliases: ["depth-limited minimax"]
tags: [games, approximation, search]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["1:09:05", "1:09:49"]
---
# Depth-Limited Search

Minimax with a depth budget d. At depth zero it returns the evaluation function instead of recursing, and depth decreases after each full agent-and-opponent round. It is approximate with no optimality guarantee, though deeper search lowers sensitivity to a poor evaluation function.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Evaluation Function]] (uses) — Applied at the cutoff
- [[Minimax]] (component of) — Truncated version of minimax
