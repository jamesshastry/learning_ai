---
aliases: ["curriculum learning for GCRL", "goal curriculum"]
tags: [goal-conditioned, exploration, curriculum-learning]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Goal-Conditioned Exploration

Exploration strategy for GCRL where a learned goal proposal module q_phi(g) proposes goals at the epistemic boundary between solvable and unsolvable — feasible yet challenging. Procedure: (1) sample g ~ q_phi(g), (2) roll out policy for episode tau, (3) extract achieved goal g_tilde, (4) relabel transitions with g_tilde. The epistemic boundary shifts outward as the policy improves. (Zhang et al., NeurIPS 2020)


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (used in)
- [[Hindsight Experience Replay]] (related)
