---
aliases: []
tags: [rewards, curriculum, self-play]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["27:05", "27:26", "28:02"]
---
# Learnability Reward

The proposer's reward in Absolute Zero. It is 0 if the solver never succeeds on a task, and otherwise 1 minus the average solver success rate. This pushes the proposer toward tasks that are neither trivial nor impossible, and toward harder tasks as the solver improves.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Absolute Zero]] (component of) — The task-difficulty reward in the propose stage
- [[Task Buffer Curriculum]] (enables) — Drives an evolving curriculum of rising difficulty
