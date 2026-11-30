---
aliases: ["hierarchical RL", "HRL"]
tags: [hierarchy, reinforcement-learning, long-horizon, hierarchical-rl]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["04:19", "08:14", "12:36"]
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# hierarchical_reinforcement_learning

A setup in which a high-level policy predicts intermediate goals and a low-level policy acts to achieve them, so a hard long-horizon task is broken into easier subtasks. The low level runs at a higher frequency than the high level. More than two levels are possible. Benefits are intermediate supervision, shared knowledge across subtasks, structured exploration and lower compute.

## Key Points from Sources

- **cs224r Lecture 15**
- **cs4756 Lecture 26**

## Related Concepts

- [[High-Level Policy]] (composes) — Upper level of the hierarchy
- [[Low-Level Policy]] (composes) — Lower level of the hierarchy
- [[Goal-Conditioned Reinforcement Learning]] (uses) — The low-level policy is goal-conditioned
- [[hierarchical_decision_making]] (related to)
- [[options_framework]] (related to)
- [[hiro]] (related to)
