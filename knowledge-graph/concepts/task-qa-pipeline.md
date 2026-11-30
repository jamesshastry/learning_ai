---
aliases: ["task quality assurance"]
tags: [task-qa, agent-evaluation]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["48:00", "48:36", "50:34"]
---
# Task QA Pipeline

Layered checks run on every task before release: static analysis, an agent judge for instruction-verifier alignment, the Oracle agent, frontier agents, red-team cheating agents, and an agent judge reading trajectories. Running real agents often reveals that the reason a task is hard differs from what its author assumed.

## Key Points from Sources

- **cs329z Lecture 10**

## Related Concepts

- [[Oracle Agent]] (uses)
- [[Reward Hacking]] (related to) — Cheat agents red-team tasks
