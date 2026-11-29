---
aliases: ["in-distribution vs out-of-distribution", "when to build your own harness"]
tags: [agent-harness, build-vs-buy, distribution, heuristics]
type: concept
first_seen: own-your-intelligence-2026/02
sources:
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["06:55", "21:54"]
---
# Distribution Rule for Harness Choice

The heuristic that the more in-distribution your task is relative to what the models were trained on, the better an off-the-shelf harness performs; the further out of distribution, the more you need a tuned or custom harness. A spectrum, not a binary.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Nested Distribution]] (refined by) — the rule applies recursively to sub-tasks, not just whole tasks
- [[Start General, Then Narrow]] (implies) — begin off-the-shelf and customize as you discover where you are out of distribution
