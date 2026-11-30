---
aliases: ["goal-reaching policy", "goal-conditioned RL", "goal_conditioned_policy"]
tags: [goal-conditioned, multi-task-learning, policy, hierarchical-rl]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# Goal-Conditioned Policy

A policy conditioned on a desired goal state or goal observation: pi(a | s, g). Supports continuous task variation. Can be trained with behavior cloning (GCBC) or reinforcement learning (GCRL). Enables easy data relabeling via HER.


## Key Points from Sources

- **cs4756 Lecture 23**
- **cs4756 Lecture 26**

## Related Concepts

- [[Task-Conditioned Policy]] (type of)
- [[Goal-Conditioned Behavior Cloning]] (trained by)
- [[Goal-Conditioned Reinforcement Learning]] (trained by)
- [[Hindsight Experience Replay]] (augmented by)
- [[goal_conditioned_planning]] (related to)
- [[hierarchical_decision_making]] (related to)
