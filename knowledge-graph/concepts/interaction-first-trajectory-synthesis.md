---
aliases: ["hindsight task labeling"]
tags: [synthetic-data, exploration]
type: concept
first_seen: cs329z/11
sources:
  - course: cs329z
    lecture: "11"
    timestamps: ["55:43", "01:00:05", "01:02:28"]
---
# Interaction-First Trajectory Synthesis

Letting a model explore an environment freely, then labeling the recorded run in hindsight with a task. OS-Genesis infers low-level then high-level instructions from exploration logs, and NNetNav conditions on a persona and prunes runs that cannot be labeled.

## Key Points from Sources

- **cs329z Lecture 11**

## Related Concepts

- [[Tutorial-Based Trajectory Synthesis]] (contrasts with) — Starts from environment rather than instruction
- [[Synthetic Data]] (example of) — Task derived backwards from interaction
