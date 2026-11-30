---
aliases: []
tags: [reinforcement-learning, exploration, benchmark, deep-rl]
type: concept
first_seen: cs224r/14
sources:
  - course: cs224r
    lecture: "14"
    timestamps: ["00:59", "01:47"]
  - course: cs234
    lecture: "13"
    timestamps: ["01:04:10"]
---
# Montezuma's Revenge

An Atari game used as the standard example of hard exploration. Rewards (getting a key, opening a door) are sparse, avoiding the skull or falling off a ledge gives no signal, and finishing the game correlates only weakly with rewarding events, so RL agents fail where humans succeed by understanding sprite semantics.

## Key Points from Sources

- **cs224r Lecture 14**
- **cs234 Lecture 13**

## Related Concepts

- [[Sparse Reward]] (example of) — Canonical sparse, temporally extended reward problem
- [[Count-Based Exploration]] (related to) — Solved far better with pseudo-count bonuses
- [[Epsilon-Greedy Exploration]] (contrasts with) — Not strategic enough
