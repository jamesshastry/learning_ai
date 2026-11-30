---
aliases: ["multitask RL"]
tags: [reinforcement-learning, multi-task]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["27:33", "42:39", "57:38"]
---
# Multi-Task Reinforcement Learning

Learn one generalist policy and value function across many tasks by conditioning on the task. Standard RL algorithms apply, but exploiting known task structure, for example by relabeling data across tasks, can do better. Per-task replay buffers help balance sampling.

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Task Conditioning]] (uses) — Policy and Q-function take the task identifier
- [[Hindsight Relabeling]] (uses) — Shares data across tasks
