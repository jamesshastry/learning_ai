---
aliases: ["MTL", "multi-task robot learning"]
tags: [algorithm, frontiers, generalization, multi-task-learning, supervised-learning]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# Multi-Task Learning

Training a single model to perform multiple tasks simultaneously, enabling positive transfer between tasks and producing a more general policy. In robotics, tasks may share perception features or low-level motor primitives. Directly addresses behavior-level generalization. A frontier topic in the course, closely related to goal-conditioned learning.

## Key Points from Sources

- **cs4756 Lecture 01**
- **cs4756 Lecture 22**

## Related Concepts

- [[Goal-Conditioned Reinforcement Learning]] (related to) — Goal conditioning is a common implementation strategy for multi-task policies
- [[Open-World Generalization Levels]] (related to) — Multi-task learning targets behavior-level generalization
- [[Transfer Learning]] (contrasts with) — Transfer learning is sequential; multi-task learning is simultaneous. Transfer learning can solve multi-task learning but not vice versa.
- [[Continual Learning]] (contrasts with) — Continual learning arrives at data incrementally; multi-task learning processes all data at once.
