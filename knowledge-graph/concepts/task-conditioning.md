---
aliases: ["conditioning on the task"]
tags: [multi-task, conditioning]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["29:13", "38:21", "57:38"]
---
# Task Conditioning

Treat the task identifier as part of the state, s = (s_bar, z_i), so the policy becomes pi(a|s_bar, z_i) and the Q-function Q(s_bar, a, z_i). The aggregated multi-task problem is then a single MDP that standard RL or imitation algorithms can solve.

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Multi-Task Reinforcement Learning]] (enables) — Reduces multi-task RL to a standard MDP
- [[Goal-Conditioned Reinforcement Learning]] (prerequisite for) — Goal-conditioning is conditioning on a goal state
