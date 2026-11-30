---
aliases: []
tags: [games, recurrence]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["46:31", "48:33", "49:01"]
---
# Expectiminimax

The minimax recurrence extended with chance nodes. It takes a max at agent nodes, a min at opponent nodes and a probability-weighted average at chance nodes, for example a coin flip. It shows how new game rules just become new recurrences.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Minimax]] (composes) — Adds expectation nodes to min and max
- [[Expectimax]] (composes) — Reuses the averaging over a fixed policy
