---
aliases: ["distribution over tasks", "meta-training task distribution"]
tags: [meta-learning, reinforcement-learning]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["14:55", "17:57", "20:03"]
---
# Task Distribution

The distribution over MDPs from which meta-training tasks and the held-out meta-test task are drawn. Meta-RL needs several training tasks, and the new task must lie within (or modestly beyond) this distribution for adaptation to work. Tasks can differ in states, actions, dynamics, initial-state distribution and reward.

## Key Points from Sources

- **cs224r Lecture 13**

## Related Concepts

- [[Meta-Reinforcement Learning]] (prerequisite for) — Adaptation relies on test tasks resembling training tasks
- [[Multi-Task Learning]] (related to) — Both train on several tasks, but meta-RL optimizes for adaptation
