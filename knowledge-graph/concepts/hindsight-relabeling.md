---
aliases: ["hindsight relabelling", "task relabeling"]
tags: [multi-task, data-reuse, hierarchy, reinforcement-learning, goal-conditioned]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["01:00:20", "01:04:12", "01:05:24", "01:09:42"]
  - course: cs224r
    lecture: "15"
    timestamps: ["01:07:00", "01:07:33"]
---
# Hindsight Relabeling

Reuse experience collected for task i by relabeling it with another task j's identifier and reward r_j(s_t), then storing it in the replay buffer. It is applicable when the reward for j is computable, dynamics are consistent across tasks and the learner is off-policy. Tasks can be chosen randomly or where the trajectory gets high reward.

## Key Points from Sources

- **cs224r Lecture 12**
- **cs224r Lecture 15**

## Related Concepts

- [[Hindsight Experience Replay]] (prerequisite for) — HER is the goal-conditioned instance
- [[On-Policy vs Off-Policy]] (related to) — Relabeled data is off-policy for the new task
- [[Hindsight Experience Replay]] (related to) — The underlying relabeling idea
- [[hierarchical_reinforcement_learning]] (component of) — Used at the high level
