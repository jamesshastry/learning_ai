---
aliases: []
tags: [applications, search]
type: concept
first_seen: cs234/16
sources:
  - course: cs234
    lecture: "16"
    timestamps: ["19:26", "34:46", "40:15"]
---
# AlphaTensor

A DeepMind system that uses RL to discover algorithms for matrix multiplication. The state is the operations so far, the reward is the number of computations, and the search is restricted to correct algorithms so only length is optimized. It uses a shared policy and value network with MCTS, but search is done only during training, not when the algorithm is later applied.

## Key Points from Sources

- **cs234 Lecture 16**

## Related Concepts

- [[AlphaZero]] (uses) — Similar network and search
- [[Reward Function]] (related to) — Reward is the number of operations
