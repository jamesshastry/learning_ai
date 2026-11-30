---
aliases: ["child ordering"]
tags: [games, heuristics]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["1:04:00", "1:04:46", "1:05:14"]
---
# Move Ordering

The order in which successors are visited changes how much alpha-beta can prune. Max nodes should try children likely to be large first, and min nodes children likely to be small first, often ordered by an evaluation function. Ordering affects only speed, not correctness.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Alpha-Beta Pruning]] (component of) — Good ordering shrinks bounds quickly
- [[Evaluation Function]] (uses) — A heuristic can supply the ordering
