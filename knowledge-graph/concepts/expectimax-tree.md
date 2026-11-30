---
aliases: ["Forward Search Tree"]
tags: [planning, tree-search]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["14:08", "16:16", "17:40"]
---
# Expectimax Tree

A forward-search tree rooted at the current state that unrolls Bellman backups, taking a probability-weighted average at state nodes and a max at action nodes until a terminal state or horizon H. It solves only the sub-MDP from now but has size on the order of (|S||A|)^H, which is intractable for long horizons.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[Bellman Optimality Equation]] (related to) — The tree is the optimality backup unrolled until the leaves
- [[Monte Carlo Tree Search]] (prerequisite for) — MCTS replaces the exact expectation at state nodes by sampling
- [[Minimax Equilibrium]] (contrasts with) — Two-player games use min and max rather than an expectation at state nodes
