---
aliases: ["Dual-Head Network"]
tags: [deep-rl, architecture]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["51:04", "1:05:38", "1:09:54"]
---
# Policy-Value Network

A single neural network that takes the current board state (with a short history) and outputs both a distribution over actions and a scalar value estimate. Sharing the representation between heads gave a large Elo gain over separate policy and value networks, though nothing forces the heads to agree.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[AlphaZero]] (component of) — The learned heuristic guiding the search
- [[Value Function]] (uses) — The value head replaces rollouts at leaves
- [[Policy]] (uses) — The policy head gives the prior over actions
