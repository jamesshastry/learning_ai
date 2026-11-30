---
aliases: ["HER"]
tags: [goal-conditioned, exploration, data-augmentation, hindsight, reinforcement-learning]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["01:10:00"]
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Hindsight Experience Replay

Data augmentation for goal-conditioned learning. Key idea: a failed episode for goal g is a successful episode for an achieved goal g_tilde. Given transition (s_t, a_t, s_{t+1}, g), HER creates relabeled transition (s_t, a_t, s_{t+1}, g_tilde) where g_tilde = s_{t'} for some t' > t in the same episode. For GCBC: turns any trajectory into a success. For GCRL: mitigates sparse reward by guaranteeing goal achievement when g_tilde = s_{t+1}.


## Key Points from Sources

- **cs224r Lecture 12**
- **cs4756 Lecture 23**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (uses) — Applies to goal-reaching tasks
- [[Sparse Reward]] (related to) — Alleviates the sparse-reward exploration problem
- [[Goal-Conditioned Behavior Cloning]] (augments)
- [[Goal-Conditioned Reinforcement Learning]] (augments)
- [[Goal-Conditioned Exploration]] (related)
