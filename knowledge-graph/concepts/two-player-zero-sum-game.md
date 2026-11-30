---
aliases: ["zero-sum game", "Two-Player Zero-Sum Game"]
tags: [games, modeling, game-theory]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["04:16", "04:31"]
  - course: cs234
    lecture: "14"
    timestamps: ["38:19", "38:29", "40:34"]
---
# Two-Player Zero-Sum Game

A game in which one player's win is the other's loss, such as Go. Successor nodes then carry min or max over the opponent's moves rather than an expectation, and the tree alternates between the players maximizing their own value. Sequential Go has a single terminal reward and a known deterministic rule set.

## Key Points from Sources

- **cs221 Lecture 10**
- **cs234 Lecture 14**

## Related Concepts

- [[Game Tree]] (uses) — Such games are represented as game trees
- [[Minimax]] (enables) — Zero-sum structure makes the min-max recurrence natural
- [[Minimax Equilibrium]] (related to) — Optimal play in a zero-sum game is a minimax policy
- [[Expectimax Tree]] (contrasts with) — Expectation at chance nodes versus adversarial min nodes
