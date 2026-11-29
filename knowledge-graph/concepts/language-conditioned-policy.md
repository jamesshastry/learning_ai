---
aliases: ["instruction-following policy"]
tags: [language-conditioned, multi-task-learning, policy]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Language-Conditioned Policy

A policy conditioned on a natural language instruction l: pi(a | s, l). Offers open-ended expressiveness. Trained with LCBC (maximize log-likelihood) or LCRL (maximize cumulative reward). Relabeling is much harder than for goal-conditioned policies; reward is also harder to define for RL.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Task-Conditioned Policy]] (type of)
- [[Language-Conditioned Behavior Cloning]] (trained by)
- [[Language-Conditioned Reinforcement Learning]] (trained by)
