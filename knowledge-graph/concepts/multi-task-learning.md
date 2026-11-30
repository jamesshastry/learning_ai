---
aliases: ["multitask learning", "MTL", "multi-task robot learning"]
tags: [language-models, generalization, multi-task, reinforcement-learning, transfer, algorithm, frontiers, multi-task-learning, supervised-learning]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["26:39", "31:06", "36:57"]
  - course: cs224r
    lecture: "12"
    timestamps: ["29:39", "31:32"]
  - course: cs224r
    lecture: "13"
    timestamps: ["00:13", "06:51", "42:11"]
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

- **cs221 Lecture 17**
- **cs224r Lecture 12**
- **cs224r Lecture 13**
- **cs4756 Lecture 01**
- **cs4756 Lecture 22**

## Related Concepts

- [[Next-Token Prediction]] (uses) — the single shared objective
- [[In-Context Learning]] (enables) — the model can adapt to tasks in the prompt
- [[Multi-Task Reinforcement Learning]] (contrasts with) — RL version adds reward relabeling and replay considerations
- [[Meta-Reinforcement Learning]] (contrasts with) — Zero-shot descriptor versus few-shot adaptation from experience
- [[Goal-Conditioned Reinforcement Learning]] (related to) — Goal conditioning is a common implementation strategy for multi-task policies
- [[Open-World Generalization Levels]] (related to) — Multi-task learning targets behavior-level generalization
- [[Transfer Learning]] (contrasts with) — Transfer learning is sequential; multi-task learning is simultaneous. Transfer learning can solve multi-task learning but not vice versa.
- [[Continual Learning]] (contrasts with) — Continual learning arrives at data incrementally; multi-task learning processes all data at once.
