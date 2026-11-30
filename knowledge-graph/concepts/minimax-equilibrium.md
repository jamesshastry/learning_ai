---
aliases: ["Nash equilibrium", "game-theoretic equilibrium"]
tags: [games, game-theory, multi-agent, strategy]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["38:33", "48:57", "57:48"]
  - course: cs294-agentic-f25
    lecture: "06"
    timestamps: ["03:54", "04:46"]
---
# Minimax Equilibrium

The optimal-play solution of a two-player zero-sum game, where each player alternately maximizes its own value. In AlphaZero the search tree alternates between maximizing for each player using the same network, and the hope is that self-play converges toward it.

## Key Points from Sources

- **cs234 Lecture 14**
- **cs294-agentic-f25 Lecture 06**

## Related Concepts

- [[Two-Player Zero-Sum Game]] (related to) — The setting where the solution applies
- [[Self-Play]] (related to) — Self-play is hoped to converge toward minimax play
- [[Exploitability]] (measured by) — Exploitability = 0 means the strategy is a minimax equilibrium
- [[Self-Play]] (converges to) — Sound self-play converges to minimax equilibrium in 2p0s games
