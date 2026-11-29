---
aliases: ["multi-task policy", "context-conditioned policy"]
tags: [multi-task-learning, policy]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Task-Conditioned Policy

A policy that maps state and task specification to action: a_t ~ pi(a_t | s_t, c). Contrasts with a single-task policy pi(a_t | s_t). The task specification c can be a task index, goal, language instruction, or latent variable.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Policy]] (broader)
- [[Task Index Conditioning]] (instantiated by)
- [[Goal-Conditioned Reinforcement Learning]] (instantiated by)
- [[Language-Conditioned Policy]] (instantiated by)
- [[Latent-Conditioned Policy]] (instantiated by)
