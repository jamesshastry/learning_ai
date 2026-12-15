---
aliases: ["MCTS"]
tags: [search, planning, games, tree-search, reinforcement-learning]
type: concept
first_seen: cmu-agents-f26/21
sources:
  - course: cmu-agents-f26
    lecture: "21"
    timestamps: ["06:14", "08:41"]
  - course: cs234
    lecture: "14"
    timestamps: ["19:00", "22:54", "23:37"]
  - course: cs234
    lecture: "15"
    timestamps: ["08:46", "09:16", "09:26"]
  - course: cs234
    lecture: "16"
    timestamps: ["08:44", "09:01", "10:08"]
  - course: cs329a
    lecture: "05"
    timestamps: ["02:57", "05:18", "07:57"]
---
# Monte Carlo Tree Search

Build a search tree rooted at the current state, sampling actions and next states over K simulated episodes and updating node values, then take the real action with the highest root value. Sampling approximates the expectation over next states by an average, which beats exhaustive expansion for long-horizon problems with large state spaces. It does not by itself handle large action spaces, which UCT or a policy prior addresses.

## Key Points from Sources

- **cmu-agents-f26 Lecture 21**
- **cs234 Lecture 14**
- **cs234 Lecture 15**
- **cs234 Lecture 16**
- **cs329a Lecture 05**

## Related Concepts

- [[Expert Iteration]] (enables) — AlphaGo Zero trained its policy on decisions that search found.
- [[Expectimax Tree]] (uses) — Samples a subset of the tree instead of enumerating it
- [[Upper Confidence Trees]] (uses) — UCT selects which actions to expand
- [[AlphaZero]] (component of) — Guided MCTS is used both in training and at play time
- [[Model-Based Reinforcement Learning]] (part of) — Requires a model of dynamics and rewards
- [[Upper Confidence Trees]] (prerequisite for) — Bandit-based action selection
- [[AlphaZero]] (enables) — AlphaZero uses MCTS with self-play
- [[Model-Based Planning]] (related to) — Needs a model to sample next states
- [[Exploration vs Exploitation]] (related to) — The core trade-off MCTS manages
