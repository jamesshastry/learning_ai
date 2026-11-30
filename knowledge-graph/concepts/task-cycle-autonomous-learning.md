---
aliases: ["reset-free RL via multi-task learning", "autonomous RL with task cycles"]
tags: [reinforcement-learning, multi-task, robotics]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["42:22", "44:04", "47:00"]
---
# Task-Cycle Autonomous Learning

Instead of one forward and one backward task, a task-conditioned policy practices whichever task is feasible from the current state, for example picking up a dropped cup, in a graph or cycle of tasks. Each step proposes a task z, rolls out for H steps and updates with a per-task reward, with no or rare resets. Task selection is an open research problem.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Task Proposer]] (uses) — Chooses which task to practice
- [[Multi-Task Learning]] (uses) — Trains one multi-task policy
- [[Forward-Backward Reinforcement Learning]] (contrasts with) — Generalizes the two-task forward-backward loop
