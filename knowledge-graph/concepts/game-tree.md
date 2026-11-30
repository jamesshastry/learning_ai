---
aliases: []
tags: [games, modeling, search]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["03:02", "05:08", "07:09"]
---
# Game Tree

The central representation of a game. The root is the start state, edges are actions, each node belongs to a player (agent, opponent or chance), and leaves carry utilities. Every root-to-leaf path is a rollout, and the code exposes start_state, is_end, player, successors and utility.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Game Evaluation]] (prerequisite for) — Evaluation and all recurrences run over the tree
- [[Sparse Reward]] (related to) — Utility arrives only at the end of the game
