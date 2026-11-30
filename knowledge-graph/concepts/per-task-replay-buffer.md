---
aliases: ["task-specific replay buffer"]
tags: [multi-task, replay-buffer]
type: concept
first_seen: cs224r/12
sources:
  - course: cs224r
    lecture: "12"
    timestamps: ["58:10", "58:53"]
---
# Per-Task Replay Buffer

A separate replay buffer for each task, which balances the sampling of each batch. It prevents data collected for one task from updating the policy for other tasks unless the data is relabeled and added to the other buffers.

## Key Points from Sources

- **cs224r Lecture 12**

## Related Concepts

- [[Replay Buffer]] (part of) — A partitioning of the replay buffer
- [[Hindsight Relabeling]] (contrasts with) — Relabeling moves experience across the buffers
